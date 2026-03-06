import React, { useState, useMemo, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
  useMapEvents,
  useMap
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import "../../assets/company/BusRoute.css";

/* ================= CONSTANTS ================= */

const INDIA_BOUNDS = [
  [6.5546, 68.1114],
  [35.6745, 97.3956]
];

const AVG_SPEED = 60; // km/hr

/* ================= ICONS ================= */

const boardingIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/green-dot.png",
  iconSize: [32, 32]
});

const droppingIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/red-dot.png",
  iconSize: [32, 32]
});

const busIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/61/61288.png",
  iconSize: [32, 32]
});

/* ================= HELPERS ================= */

const haversine = (a, b) => {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;

  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
};

const reverseGeocode = async (lat, lng) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
      { headers: { "User-Agent": "BusRouteApp/1.0" } }
    );
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    const data = await res.json();
    return data.display_name || "Unknown address";
  } catch (error) {
    console.error("Reverse geocoding error:", error);
    throw new Error("Failed to fetch address for this location");
  }
};

// Helper to calculate geographic bounds between two cities
const calculateBounds = (sourceCoords, destCoords) => {
  const minLat = Math.min(sourceCoords.lat, destCoords.lat) - 1;
  const maxLat = Math.max(sourceCoords.lat, destCoords.lat) + 1;
  const minLng = Math.min(sourceCoords.lng, destCoords.lng) - 1;
  const maxLng = Math.max(sourceCoords.lng, destCoords.lng) + 1;
  
  return {
    minLat,
    maxLat,
    minLng,
    maxLng
  };
};

// Helper to check if a point is between source and destination
const isPointBetweenCities = (point, sourceCoords, destCoords) => {
  const bounds = calculateBounds(sourceCoords, destCoords);
  
  return (
    point.lat >= bounds.minLat &&
    point.lat <= bounds.maxLat &&
    point.lng >= bounds.minLng &&
    point.lng <= bounds.maxLng
  );
};

/* ================= MAP CLICK ================= */

const MapClickHandler = ({ points, onAdd, onError, sourceCoords, destCoords }) => {
  useMapEvents({
    async click(e) {
      try {
        // Check if source and destination are set
        if (!sourceCoords || !destCoords) {
          onError("Please set source and destination cities first");
          return;
        }

        // Check if point is between cities
        if (!isPointBetweenCities(e.latlng, sourceCoords, destCoords)) {
          onError("Please select a point between source and destination cities");
          return;
        }

        const address = await reverseGeocode(e.latlng.lat, e.latlng.lng);

        let offset = 0;
        if (points.length > 0) {
          const prev = points[points.length - 1];
          const dist = haversine(prev.location, e.latlng);
          offset = prev.timeOffsetMinutes + Math.round((dist / AVG_SPEED) * 60);
        }

        onAdd({
          name: address.split(",")[0],
          address,
          location: e.latlng,
          timeOffsetMinutes: offset
        });
      } catch (error) {
        onError(error.message);
      }
    }
  });
  return null;
};

/* ================= MAP ZOOM ON MARKER CLICK ================= */

const ZoomToMarker = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 14, { duration: 1.5 });
    }
  }, [position, map]);
  return null;
};

/* ================= MAP FIT BOUNDS ================= */

const FitBounds = ({ sourceCoords, destCoords }) => {
  const map = useMap();
  
  useEffect(() => {
    if (sourceCoords && destCoords) {
      const bounds = L.latLngBounds([
        [sourceCoords.lat, sourceCoords.lng],
        [destCoords.lat, destCoords.lng]
      ]);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [sourceCoords, destCoords, map]);
  
  return null;
};

/* ================= PREVIEW MODAL ================= */

const PreviewModal = ({ isOpen, onClose, data, onConfirmSave }) => {
  if (!isOpen) return null;

  const { sourceCity, destinationCity, boardingPoints, droppingPoints, segments, totalDistance, totalMinutes } = data;

  const formatTime = (m) => `${Math.floor(m / 60)}h ${m % 60}m`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🚌 Route Preview</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="preview-section">
            <h3>Route Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Source:</span>
                <span className="value">{sourceCity}</span>
              </div>
              <div className="info-item">
                <span className="label">Destination:</span>
                <span className="value">{destinationCity}</span>
              </div>
              <div className="info-item">
                <span className="label">Total Distance:</span>
                <span className="value">{totalDistance.toFixed(2)} km</span>
              </div>
              <div className="info-item">
                <span className="label">Total Duration:</span>
                <span className="value">{formatTime(totalMinutes)}</span>
              </div>
              <div className="info-item">
                <span className="label">Boarding Points:</span>
                <span className="value">{boardingPoints.length}</span>
              </div>
              <div className="info-item">
                <span className="label">Dropping Points:</span>
                <span className="value">{droppingPoints.length}</span>
              </div>
            </div>
          </div>

          <div className="preview-section">
            <h3>Boarding Points</h3>
            <div className="points-list">
              {boardingPoints.map((point, idx) => (
                <div key={idx} className="point-item boarding">
                  <span className="point-number">{idx + 1}</span>
                  <div className="point-details">
                    <div className="point-name">{point.name}</div>
                    <div className="point-address">{point.address}</div>
                    <div className="point-time">⏱ {point.timeOffsetMinutes} min from start</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="preview-section">
            <h3>Dropping Points</h3>
            <div className="points-list">
              {droppingPoints.map((point, idx) => (
                <div key={idx} className="point-item dropping">
                  <span className="point-number">{boardingPoints.length + idx + 1}</span>
                  <div className="point-details">
                    <div className="point-name">{point.name}</div>
                    <div className="point-address">{point.address}</div>
                    <div className="point-time">⏱ {point.timeOffsetMinutes} min from start</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="preview-section">
            <h3>Route Segments</h3>
            <div className="segments-list">
              {segments.map((seg, idx) => (
                <div key={idx} className="segment-item" style={{ borderLeftColor: seg.color }}>
                  <div className="segment-route">
                    <span>{seg.from}</span>
                    <span className="arrow">→</span>
                    <span>{seg.to}</span>
                  </div>
                  <div className="segment-stats">
                    <span>📏 {seg.distance} km</span>
                    <span>⏱ {seg.minutes} min</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={onConfirmSave}>
            Confirm & Save
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= MAIN ================= */

export const BusRoute = () => {
  const { busId } = useParams();

  const [sourceCity, setSourceCity] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [sourceCityCoords, setSourceCityCoords] = useState(null);
  const [destCityCoords, setDestCityCoords] = useState(null);
  const [isCitiesSet, setIsCitiesSet] = useState(false);

  const [boardingPoints, setBoardingPoints] = useState([]);
  const [droppingPoints, setDroppingPoints] = useState([]);
  const [activeType, setActiveType] = useState("boarding");

  const [selectedMarker, setSelectedMarker] = useState(null);

  const [busPosition, setBusPosition] = useState(null);
  const animationRef = useRef(null);

  const [animationOn, setAnimationOn] = useState(true);

  const [typedAddress, setTypedAddress] = useState("");
  const [addressHistory, setAddressHistory] = useState([]);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Advanced features state
  const [editingPointIndex, setEditingPointIndex] = useState(null);
  const [editName, setEditName] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (
      activeType === "dropping" &&
      boardingPoints.length &&
      droppingPoints.length === 0
    ) {
      setDroppingPoints([{ ...boardingPoints[boardingPoints.length - 1] }]);
    }
  }, [activeType, boardingPoints, droppingPoints.length]);

  const activePoints =
    activeType === "boarding" ? boardingPoints : droppingPoints;

  const setActivePoints =
    activeType === "boarding" ? setBoardingPoints : setDroppingPoints;

  const allPoints = [...boardingPoints, ...droppingPoints];

  /* ================= SEGMENTS ================= */

  const segments = useMemo(() => {
    const segs = [];

    for (let i = 1; i < allPoints.length; i++) {
      const dist = haversine(allPoints[i - 1].location, allPoints[i].location);
      const time = Math.round((dist / AVG_SPEED) * 60);

      let color = "blue";
      if (i < boardingPoints.length) color = "green";
      else if (i === boardingPoints.length) color = "orange";
      else color = "red";

      segs.push({
        from: allPoints[i - 1].name,
        to: allPoints[i].name,
        distance: Number(dist.toFixed(2)),
        minutes: time,
        color,
        start: allPoints[i - 1].location,
        end: allPoints[i].location
      });
    }

    return segs;
  }, [allPoints, boardingPoints.length]);

  const totalDistance = segments.reduce((a, b) => a + b.distance, 0);
  const totalMinutes = segments.reduce((a, b) => a + b.minutes, 0);

  const formatTime = (m) => `${Math.floor(m / 60)}h ${m % 60}m`;

  /* ================= ERROR HANDLING ================= */

  const showError = (message) => {
    setError(message);
    setTimeout(() => setError(null), 5000);
  };

  /* ================= ANIMATION ================= */

  useEffect(() => {
    if (segments.length === 0 || !animationOn) return;

    let segmentIndex = 0;
    let t = 0;

    const step = () => {
      t += 0.005;
      if (t > 1) {
        segmentIndex++;
        if (segmentIndex >= segments.length) segmentIndex = 0;
        t = 0;
      }

      const start = segments[segmentIndex].start;
      const end = segments[segmentIndex].end;

      const lat = start.lat + (end.lat - start.lat) * t;
      const lng = start.lng + (end.lng - start.lng) * t;

      setBusPosition({ lat, lng });
      animationRef.current = requestAnimationFrame(step);
    };

    animationRef.current = requestAnimationFrame(step);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [segments, animationOn]);

  /* ================= GEOCODING ================= */

  const geocodeAddress = async (address, bounded = false) => {
    try {
      setLoading(true);
      
      let url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        address
      )}&countrycodes=in&limit=5`;

      // If bounded search (for stops between cities)
      if (bounded && sourceCityCoords && destCityCoords) {
        const bounds = calculateBounds(sourceCityCoords, destCityCoords);
        url += `&viewbox=${bounds.minLng},${bounds.minLat},${bounds.maxLng},${bounds.maxLat}&bounded=1`;
      }

      const res = await fetch(url, { 
        headers: { "User-Agent": "BusRouteApp/1.0" } 
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      
      if (data.length === 0) {
        if (bounded) {
          throw new Error("No addresses found between source and destination cities. Try a different search.");
        }
        throw new Error("Address not found. Please try a different search term.");
      }

      return data.map(item => ({
        lat: parseFloat(item.lat),
        lng: parseFloat(item.lon),
        display_name: item.display_name,
      }));
    } catch (error) {
      console.error("Geocoding error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /* ================= CITY SETUP ================= */

  const handleSetCities = async () => {
    if (!sourceCity.trim() || !destinationCity.trim()) {
      showError("Please enter both source and destination cities");
      return;
    }

    try {
      setLoading(true);

      // Geocode source city
      const sourceResults = await geocodeAddress(sourceCity, false);
      if (sourceResults.length === 0) {
        throw new Error("Source city not found");
      }

      // Geocode destination city
      const destResults = await geocodeAddress(destinationCity, false);
      if (destResults.length === 0) {
        throw new Error("Destination city not found");
      }

      setSourceCityCoords(sourceResults[0]);
      setDestCityCoords(destResults[0]);
      setIsCitiesSet(true);

      showError("✅ Cities set successfully! You can now add stops.");
      setTimeout(() => setError(null), 3000);
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetCities = () => {
    if (allPoints.length > 0) {
      if (!window.confirm("Resetting cities will clear all points. Continue?")) {
        return;
      }
    }

    setSourceCity("");
    setDestinationCity("");
    setSourceCityCoords(null);
    setDestCityCoords(null);
    setIsCitiesSet(false);
    setBoardingPoints([]);
    setDroppingPoints([]);
    setAddressHistory([]);
    setActiveType("boarding");
  };

  /* ================= ADDRESS SEARCH WITH SUGGESTIONS ================= */

  const handleAddressSearch = async (value) => {
    setTypedAddress(value);
    
    if (!isCitiesSet) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    
    if (value.length < 3) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    try {
      const results = await geocodeAddress(value, true);
      
      // Additional filtering to ensure points are between cities
      const filteredResults = results.filter(result => 
        isPointBetweenCities(result, sourceCityCoords, destCityCoords)
      );
      
      setSearchSuggestions(filteredResults);
      setShowSuggestions(filteredResults.length > 0);
      
      if (filteredResults.length === 0 && results.length > 0) {
        showError("Addresses found but not between your source and destination cities");
      }
    } catch (error) {
      console.error("Search error:", error);
      setSearchSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionSelect = (location) => {
    addPointFromLocation(location);
    setTypedAddress("");
    setSearchSuggestions([]);
    setShowSuggestions(false);
  };

  const addPointFromLocation = (location) => {
    const offset =
      activePoints.length > 0
        ? activePoints[activePoints.length - 1].timeOffsetMinutes +
          Math.round((haversine(activePoints[activePoints.length - 1].location, location) / AVG_SPEED) * 60)
        : 0;

    const newPoint = {
      name: location.display_name.split(",")[0],
      address: location.display_name,
      location,
      timeOffsetMinutes: offset,
    };

    setAddressHistory([...addressHistory, newPoint]);
    setActivePoints([...activePoints, newPoint]);
  };

  const handleAddressSubmit = async () => {
    if (!isCitiesSet) {
      showError("Please set source and destination cities first");
      return;
    }

    if (!typedAddress.trim()) {
      showError("Please enter an address");
      return;
    }

    try {
      setLoading(true);
      const locations = await geocodeAddress(typedAddress, true);
      
      // Filter to ensure points are between cities
      const filteredLocations = locations.filter(loc => 
        isPointBetweenCities(loc, sourceCityCoords, destCityCoords)
      );
      
      if (filteredLocations.length === 0) {
        showError("No addresses found between source and destination cities");
        return;
      }
      
      if (filteredLocations.length === 1) {
        addPointFromLocation(filteredLocations[0]);
        setTypedAddress("");
      } else {
        setSearchSuggestions(filteredLocations);
        setShowSuggestions(true);
      }
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  /* ================= POINT MANAGEMENT ================= */

  const rollbackLastAddress = () => {
    if (addressHistory.length > 0) {
      const lastPoint = addressHistory[addressHistory.length - 1];
      setActivePoints(activePoints.filter((p) => p !== lastPoint));
      setAddressHistory(addressHistory.slice(0, -1));
    }
  };

  const deletePoint = (index) => {
    if (!window.confirm("Are you sure you want to delete this point?")) return;
    
    const newPoints = activePoints.filter((_, i) => i !== index);
    setActivePoints(newPoints);
    
    const pointToDelete = activePoints[index];
    setAddressHistory(addressHistory.filter(p => p !== pointToDelete));
  };

  const startEditPoint = (index) => {
    setEditingPointIndex(index);
    setEditName(activePoints[index].name);
  };

  const saveEditPoint = () => {
    if (!editName.trim()) {
      showError("Name cannot be empty");
      return;
    }

    const newPoints = [...activePoints];
    newPoints[editingPointIndex].name = editName.trim();
    setActivePoints(newPoints);
    setEditingPointIndex(null);
    setEditName("");
  };

  const cancelEditPoint = () => {
    setEditingPointIndex(null);
    setEditName("");
  };

  const reorderPoint = (index, direction) => {
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === activePoints.length - 1)
    ) {
      return;
    }

    const newPoints = [...activePoints];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    [newPoints[index], newPoints[targetIndex]] = [newPoints[targetIndex], newPoints[index]];
    
    newPoints[0].timeOffsetMinutes = 0;
    for (let i = 1; i < newPoints.length; i++) {
      const dist = haversine(newPoints[i - 1].location, newPoints[i].location);
      newPoints[i].timeOffsetMinutes = 
        newPoints[i - 1].timeOffsetMinutes + Math.round((dist / AVG_SPEED) * 60);
    }
    
    setActivePoints(newPoints);
  };

  /* ================= SAVE & PREVIEW ================= */

  const handlePreview = () => {
    if (!isCitiesSet) {
      showError("Please set source and destination cities first");
      return;
    }

    if (boardingPoints.length < 2) {
      showError("Please add at least 2 boarding points");
      return;
    }

    if (droppingPoints.length < 2) {
      showError("Please add at least 2 dropping points");
      return;
    }

    setShowPreview(true);
  };

  const saveRoute = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:3000/buses/addroute/${busId}`,
        {
          sourceCity,
          destinationCity,
          boardingPoints,
          droppingPoints
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("✅ Route saved successfully!");
      setShowPreview(false);
    } catch (error) {
      console.error("Save error:", error);
      showError("Failed to save route. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clearAllPoints = () => {
    if (!window.confirm("Are you sure you want to clear all points?")) return;
    
    setBoardingPoints([]);
    setDroppingPoints([]);
    setAddressHistory([]);
    setActiveType("boarding");
  };

  const exportRoute = () => {
    const routeData = {
      sourceCity,
      destinationCity,
      boardingPoints,
      droppingPoints,
      totalDistance: totalDistance.toFixed(2),
      totalMinutes,
      segments
    };

    const dataStr = JSON.stringify(routeData, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `route_${sourceCity}_to_${destinationCity}_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="route-container">
      <h2>🚌 Bus Route Setup</h2>

      {error && (
        <div className={`error-banner ${error.includes('✅') ? 'success-banner' : ''}`}>
          <span>{error}</span>
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {loading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      )}

      {/* City Setup Section */}
      <div className="city-setup-section">
        <h3>📍 Step 1: Set Source & Destination Cities</h3>
        <div className="city-input-container">
          <div className="city-input-group">
            <label htmlFor="sourceCity">Source City *</label>
            <input
              id="sourceCity"
              placeholder="e.g., Mumbai, Ahmedabad, Delhi"
              value={sourceCity}
              onChange={(e) => setSourceCity(e.target.value)}
              disabled={isCitiesSet}
              className={isCitiesSet ? "input-locked" : ""}
            />
          </div>
          <div className="city-input-group">
            <label htmlFor="destinationCity">Destination City *</label>
            <input
              id="destinationCity"
              placeholder="e.g., Pune, Surat, Jaipur"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              disabled={isCitiesSet}
              className={isCitiesSet ? "input-locked" : ""}
            />
          </div>
          <div className="city-button-group">
            {!isCitiesSet ? (
              <button 
                onClick={handleSetCities} 
                className="btn-primary"
                disabled={!sourceCity.trim() || !destinationCity.trim()}
              >
                ✓ Set Cities
              </button>
            ) : (
              <button 
                onClick={handleResetCities} 
                className="btn-warning"
              >
                🔄 Reset Cities
              </button>
            )}
          </div>
        </div>
        {isCitiesSet && (
          <div className="cities-confirmed">
            <span className="status-badge">✅ Cities Set</span>
            <span className="route-path">{sourceCity} → {destinationCity}</span>
          </div>
        )}
      </div>

      {isCitiesSet && (
        <>
          <div className="total-stats">
            <span className="stat-item">
              📝 <b>{totalDistance.toFixed(2)} km</b>
            </span>
            <span className="stat-item">
              ⏰ <b>{formatTime(totalMinutes)}</b>
            </span>
            <span className="stat-item">
              🚏 <b>{allPoints.length} stops</b>
            </span>
          </div>

          <div className="control-buttons">
            <button
              onClick={() => setAnimationOn((prev) => !prev)}
              className={animationOn ? "active" : ""}
            >
              {animationOn ? "⏸ Pause" : "▶ Play"}
            </button>
            <button onClick={clearAllPoints} className="btn-danger">
              🗑️ Clear All
            </button>
            <button onClick={exportRoute} disabled={allPoints.length === 0}>
              💾 Export
            </button>
          </div>

          <div className="step-switch">
            <button
              className={activeType === "boarding" ? "active" : ""}
              onClick={() => setActiveType("boarding")}
            >
              🟢 Boarding ({boardingPoints.length})
            </button>
            <button
              disabled={boardingPoints.length < 2}
              className={activeType === "dropping" ? "active" : ""}
              onClick={() => setActiveType("dropping")}
            >
              🔴 Dropping ({droppingPoints.length})
              {boardingPoints.length < 2 && " 🔒"}
            </button>
          </div>

          <div className="address-input">
            <label>🔍 Add Stop (Between {sourceCity} and {destinationCity})</label>
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="Type address between source and destination..."
                value={typedAddress}
                onChange={(e) => handleAddressSearch(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddressSubmit()}
              />
              <button 
                onClick={handleAddressSubmit} 
                disabled={loading || !typedAddress.trim()}
              >
                {loading ? "⏳" : "➕"} Add
              </button>
              <button 
                onClick={rollbackLastAddress} 
                disabled={addressHistory.length === 0}
                className="btn-secondary"
              >
                ↩️ Undo
              </button>
            </div>
            
            {showSuggestions && searchSuggestions.length > 0 && (
              <div className="suggestions-dropdown">
                {searchSuggestions.map((suggestion, idx) => (
                  <div
                    key={idx}
                    className="suggestion-item"
                    onClick={() => handleSuggestionSelect(suggestion)}
                  >
                    📍 {suggestion.display_name}
                  </div>
                ))}
              </div>
            )}
            
            <div className="input-hint">
              💡 Tip: Type at least 3 characters or click on the map to add a stop
            </div>
          </div>

          <MapContainer
            center={[22.97, 78.65]}
            zoom={5}
            maxBounds={INDIA_BOUNDS}
            style={{ height: 450 }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <MapClickHandler
              points={activePoints}
              onAdd={(p) => setActivePoints([...activePoints, p])}
              onError={showError}
              sourceCoords={sourceCityCoords}
              destCoords={destCityCoords}
            />

            {/* Source and Destination markers */}
            {sourceCityCoords && (
              <Marker position={[sourceCityCoords.lat, sourceCityCoords.lng]}>
                <Popup>
                  <b>🟢 Source: {sourceCity}</b>
                </Popup>
              </Marker>
            )}

            {destCityCoords && (
              <Marker position={[destCityCoords.lat, destCityCoords.lng]}>
                <Popup>
                  <b>🔴 Destination: {destinationCity}</b>
                </Popup>
              </Marker>
            )}

            {allPoints.map((p, i) => (
              <Marker
                key={i}
                position={p.location}
                icon={i < boardingPoints.length ? boardingIcon : droppingIcon}
                eventHandlers={{
                  click: () => setSelectedMarker(p.location)
                }}
              >
                <Popup>
                  <b>{p.name}</b>
                  <br />
                  {p.address}
                  <br />
                  ⏱ {p.timeOffsetMinutes} min
                </Popup>
              </Marker>
            ))}

            {segments.map((seg, i) => (
              <Polyline
                key={i}
                positions={[
                  [seg.start.lat, seg.start.lng],
                  [seg.end.lat, seg.end.lng]
                ]}
                pathOptions={{ color: seg.color, weight: 4 }}
              />
            ))}

            {animationOn && busPosition && <Marker position={busPosition} icon={busIcon} />}

            {selectedMarker && <ZoomToMarker position={selectedMarker} />}
            
            {sourceCityCoords && destCityCoords && (
              <FitBounds sourceCoords={sourceCityCoords} destCoords={destCityCoords} />
            )}
          </MapContainer>

          <h3>🕒 Route Timeline</h3>
          <div className="timeline">
            {activePoints.map((p, i) => {
              const isBoarding = activeType === "boarding";
              const segment = segments[activeType === "boarding" ? i : boardingPoints.length + i];
              const globalIndex = activeType === "boarding" ? i : boardingPoints.length + i;
              
              return (
                <div
                  key={i}
                  className={`timeline-item ${isBoarding ? "boarding" : "dropping"}`}
                >
                  {editingPointIndex === i ? (
                    <div className="edit-mode">
                      <input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && saveEditPoint()}
                      />
                      <button onClick={saveEditPoint} className="btn-success">✓</button>
                      <button onClick={cancelEditPoint} className="btn-danger">✕</button>
                    </div>
                  ) : (
                    <>
                      <div className="timeline-header">
                        <span className="stop-number">{globalIndex + 1}</span>
                        <span className="stop-name">{p.name}</span>
                        <div className="point-actions">
                          <button onClick={() => reorderPoint(i, "up")} disabled={i === 0} title="Move up">
                            ↑
                          </button>
                          <button onClick={() => reorderPoint(i, "down")} disabled={i === activePoints.length - 1} title="Move down">
                            ↓
                          </button>
                          <button onClick={() => startEditPoint(i)} title="Edit">
                            ✏️
                          </button>
                          <button onClick={() => deletePoint(i)} className="btn-danger" title="Delete">
                            🗑️
                          </button>
                        </div>
                      </div>
                      <div className="stop-address">{p.address}</div>
                      <div className="stop-time">⏱ {p.timeOffsetMinutes} min from start</div>
                      {segment && (
                        <div
                          className="segment-info"
                          style={{ borderLeft: `3px solid ${segment.color}` }}
                        >
                          <span>Distance: {segment.distance} km</span> |{" "}
                          <span>Time: {segment.minutes} min</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <button 
            className="save-btn" 
            onClick={handlePreview}
            disabled={loading || boardingPoints.length < 2 || droppingPoints.length < 2}
          >
            👁️ Preview & Save Route
          </button>
        </>
      )}

      <PreviewModal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        data={{
          sourceCity,
          destinationCity,
          boardingPoints,
          droppingPoints,
          segments,
          totalDistance,
          totalMinutes
        }}
        onConfirmSave={saveRoute}
      />
    </div>
  );
};