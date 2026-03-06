import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../../assets/company/ViewproperTrip.css";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
  ScaleControl
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-polylinedecorator";

import {
  FaBusAlt,
  FaRoute,
  FaUserTie,
  FaUsers,
  FaDollarSign,
  FaClock,
  FaCalendarAlt
} from "react-icons/fa";

/* ===============================
   FIT BOUNDS HELPER
================================ */
const FitBounds = ({ points }) => {
  const map = useMap();
  useEffect(() => {
    if (!points.length) return;
    const bounds = L.latLngBounds(points);
    map.fitBounds(bounds, { padding: [40, 40] });
  }, [points, map]);
  return null;
};

/* ===============================
   ROUTE ARROWS HELPER
================================ */
const RouteArrows = ({ positions }) => {
  const map = useMap();
  useEffect(() => {
    if (!positions.length) return;

    const decorator = L.polylineDecorator(positions, {
      patterns: [
        {
          offset: 25,
          repeat: 50,
          symbol: L.Symbol.arrowHead({
            pixelSize: 12,
            pathOptions: { color: "#2563eb", fillOpacity: 1, weight: 2 }
          })
        }
      ]
    });

    decorator.addTo(map);
    return () => map.removeLayer(decorator);
  }, [positions, map]);
  return null;
};

/* ===============================
   CUSTOM MARKER ICONS
================================ */
const startIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/blue-dot.png",
  iconSize: [32, 32]
});
const boardingIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/green-dot.png",
  iconSize: [32, 32]
});
const droppingIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/red-dot.png",
  iconSize: [32, 32]
});

/* ===============================
   ADVANCED FARE CALCULATOR
================================ */
const FareCalculator = ({ tripId, token }) => {
  const [seatType, setSeatType] = useState("SEATER");
  const [timeSlot, setTimeSlot] = useState("day");
  const [dayType, setDayType] = useState("weekday");
  const [fare, setFare] = useState(null);
  const [loadingCalc, setLoadingCalc] = useState(false);

  const calculateFare = async () => {
    setLoadingCalc(true);
    try {
      const res = await fetch(
        `http://localhost:3000/trips/viewPrice/${tripId}/calculate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ seatType, timeSlot, dayType })
        }
      );
      const data = await res.json();
      if (!res.ok) {
        Swal.fire("Error", data.message || "Failed to calculate fare", "error");
        setFare(null);
      } else {
        // Extra adjustments for demand, festival, last-minute
        const demandMultiplier = 1.1;
        const festivalMultiplier = 1.15;
        const lastMinuteMultiplier = 1.2;
        const adjustedFare =
          data.data.totalFare * demandMultiplier * festivalMultiplier * lastMinuteMultiplier;

        setFare({
          ...data.data,
          demandMultiplier,
          festivalMultiplier,
          lastMinuteMultiplier,
          adjustedFare: parseFloat(adjustedFare.toFixed(2)),
          extraEarnings: parseFloat((adjustedFare - data.data.totalFare).toFixed(2))
        });
      }
    } catch (err) {
      Swal.fire("Error", "Server error while calculating fare", "error");
      setFare(null);
    } finally {
      setLoadingCalc(false);
    }
  };

  return (
    <div className="fare-calc-form">
      <div className="fare-calc-inputs">
        <label>
          <b>Seat Type:</b>
          <select value={seatType} onChange={(e) => setSeatType(e.target.value)}>
            <option value="SEATER">Seater</option>
            <option value="SLEEPER">Sleeper</option>
          </select>
        </label>

        <label>
          <b>Time Slot:</b>
          <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
            <option value="day">Day</option>
            <option value="night">Night</option>
          </select>
        </label>

        <label>
          <b>Day Type:</b>
          <select value={dayType} onChange={(e) => setDayType(e.target.value)}>
            <option value="weekday">Weekday</option>
            <option value="weekend">Weekend</option>
          </select>
        </label>
      </div>

      <button className="calculate-btn" onClick={calculateFare} disabled={loadingCalc}>
        {loadingCalc ? "Calculating..." : "Calculate Fare"}
      </button>

      {fare && (
        <div className="fare-result-table">
          <h4>Fare Calculation Breakdown</h4>
          <table className="fare-breakdown-table">
            <thead>
              <tr>
                <th>Component</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Base Fare</td>
                <td>₹{fare.baseFare.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Seat Type Multiplier ({seatType})</td>
                <td>×{fare.seatMultiplier}</td>
              </tr>
              <tr>
                <td>Time Slot Adjustment ({timeSlot})</td>
                <td>×{fare.timeMultiplier}</td>
              </tr>
              <tr>
                <td>Day Type Adjustment ({dayType})</td>
                <td>×{fare.dayMultiplier}</td>
              </tr>
              <tr>
                <td>Discount Applied</td>
                <td>-₹{fare.discountAmount.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Tax Amount</td>
                <td>+₹{fare.taxAmount.toFixed(2)}</td>
              </tr>
              <tr className="subtotal-row">
                <td><b>Subtotal (Before Adjustments)</b></td>
                <td><b>₹{fare.totalFare.toFixed(2)}</b></td>
              </tr>
              <tr>
                <td>Demand Multiplier</td>
                <td>×{fare.demandMultiplier}</td>
              </tr>
              <tr>
                <td>Festival Multiplier</td>
                <td>×{fare.festivalMultiplier}</td>
              </tr>
              <tr>
                <td>Last-Minute Multiplier</td>
                <td>×{fare.lastMinuteMultiplier}</td>
              </tr>
              <tr>
                <td>Extra Earnings</td>
                <td className="extra-earnings">+₹{fare.extraEarnings}</td>
              </tr>
              <tr className="final-row">
                <td><b>Final Adjusted Fare</b></td>
                <td className="adjusted-fare"><b>₹{fare.adjustedFare}</b></td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

/* ===============================
   FARE TABLE COMPONENT
================================ */
const FareTable = ({ seatInventory }) => {
  const totalExtraIncome = seatInventory.reduce((sum, seat) => sum + (seat.extraEarnings || 0), 0);

  return (
    <div className="fare-table-container">
      <h3>Fare Breakdown</h3>
      <table className="fare-table">
        <thead>
          <tr>
            <th>Seat Number</th>
            <th>Status</th>
            <th>Base Fare</th>
            <th>Seat Adjustment</th>
            <th>Time Adjustment</th>
            <th>Day Adjustment</th>
            <th>Adjusted Fare</th>
            <th>Difference</th>
            <th>Extra Earnings</th>
          </tr>
        </thead>
        <tbody>
          {seatInventory.map((seat) => (
            <tr key={seat._id} className={seat.status.toLowerCase()}>
              <td>{seat.seatNumber}</td>
              <td>{seat.status}</td>
              <td>₹{seat.baseFare || "N/A"}</td>
              <td>{seat.seatMultiplier ? `+₹${(seat.baseFare * (seat.seatMultiplier - 1)).toFixed(2)}` : "-"}</td>
              <td>{seat.timeMultiplier ? `+₹${(seat.baseFare * (seat.timeMultiplier - 1)).toFixed(2)}` : "-"}</td>
              <td>{seat.dayMultiplier ? `+₹${(seat.baseFare * (seat.dayMultiplier - 1)).toFixed(2)}` : "-"}</td>
              <td>₹{seat.adjustedFare || seat.finalPrice || "N/A"}</td>
              <td>₹{seat.adjustedFare ? (seat.adjustedFare - seat.baseFare).toFixed(2) : "N/A"}</td>
              <td>₹{seat.extraEarnings || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total Extra Income Card */}
      <div className="extra-income-card">
        <h4>Total Extra Income</h4>
        <p>₹{totalExtraIncome.toFixed(2)}</p>
      </div>
    </div>
  );
};

/* ===============================
   ROUTE INFORMATION COMPONENT
================================ */
const RouteInformation = ({ route }) => (
  <div className="route-info-container">
    <h3>Route Information</h3>
    {route ? (
      <>
        <p><b>Source:</b> {route.sourceCity}</p>
        <p><b>Destination:</b> {route.destinationCity}</p>
        <p><b>Total Distance:</b> {route.distance || "N/A"} km</p>
        <p><b>Estimated Time:</b> {route.estimatedTime || "N/A"} hours</p>
        <p><b>Popular Stops:</b> {route.popularStops?.join(", ") || "N/A"}</p>
        <div className="map-container">
          <MapContainer style={{ height: "360px", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <FitBounds points={route.points || []} />
            <Polyline positions={route.points || []} pathOptions={{ color: "#2563eb", weight: 4, dashArray: "10,10" }} />
            <RouteArrows positions={route.points || []} />
            <Marker position={route.points?.[0]} icon={startIcon}>
              <Popup>Start: {route.sourceCity}</Popup>
            </Marker>
            {route.boardingPoints?.map((bp, i) => (
              <Marker key={i} position={[bp.location.lat, bp.location.lng]} icon={boardingIcon}>
                <Popup>Boarding: {bp.name}</Popup>
              </Marker>
            ))}
            {route.droppingPoints?.map((dp, i) => (
              <Marker key={i} position={[dp.location.lat, dp.location.lng]} icon={droppingIcon}>
                <Popup>Dropping: {dp.name}</Popup>
              </Marker>
            ))}
            <ScaleControl position="bottomleft" />
          </MapContainer>
        </div>
      </>
    ) : (
      <p>No route information available.</p>
    )}
  </div>
);

/* ===============================
   MAIN COMPONENT
================================ */
const ViewProperTrip = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [seatInventory, setSeatInventory] = useState([]);
  const [loadingSeats, setLoadingSeats] = useState(true);
  const [currentSeatPage, setCurrentSeatPage] = useState(0);
  const SEATS_PER_PAGE = 12;

  const [tripData, setTripData] = useState(null);
  const [pricingData, setPricingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingPrice, setLoadingPrice] = useState(true);
  const [showSeatWarning, setShowSeatWarning] = useState(true);

  /* ===============================
     FETCH SEAT INVENTORY
  ================================= */
  useEffect(() => {
    const fetchSeatInventory = async () => {
      try {
        const res = await fetch(`http://localhost:3000/trips/seats/${tripId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) setSeatInventory(data.data || []);
        else setSeatInventory([]);
      } catch (err) {
        setSeatInventory([]);
      } finally {
        setLoadingSeats(false);
      }
    };
    fetchSeatInventory();
  }, [tripId, token]);

  /* ===============================
     FETCH TRIP DETAILS
  ================================= */
  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await fetch(
          `http://localhost:3000/buses/tripdetails/${tripId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await res.json();
        if (!res.ok) {
          Swal.fire("Error", data.message, "error");
          return;
        }
        setTripData(data.data);
      } catch (err) {
        Swal.fire("Error", "Failed to load trip", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [tripId, token]);

  /* ===============================
     FETCH PRICING DETAILS
  ================================= */
  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const res = await fetch(
          `http://localhost:3000/trips/viewPrice/${tripId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await res.json();
        if (!res.ok) setPricingData(null);
        else setPricingData(data.data);
      } catch (err) {
        setPricingData(null);
      } finally {
        setLoadingPrice(false);
      }
    };
    fetchPricing();
  }, [tripId, token]);

  if (loading) return <p className="loading">Loading trip...</p>;
  if (!tripData) return <p className="loading">Trip not found</p>;

  const { trip, route } = tripData;
  const bus = trip.busId;
  const driver = trip.driverId;
  const staff = trip.staffIds || [];
  const seats = trip.seatLayout || [];
  const startIndex = currentSeatPage * SEATS_PER_PAGE;
  const endIndex = startIndex + SEATS_PER_PAGE;
  const visibleSeats = seatInventory.slice(startIndex, endIndex);
  const totalPages = Math.ceil(seatInventory.length / SEATS_PER_PAGE);

  const handleSeatClick = (seat) => {
    if (seat.status !== "AVAILABLE") return;

    Swal.fire({
      title: `Seat ${seat.seatNumber}`,
      html: `
        <div style="text-align: left;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #ddd;">
              <td style="padding: 8px;"><b>Status:</b></td>
              <td style="padding: 8px;">${seat.status}</td>
            </tr>
            <tr style="border-bottom: 1px solid #ddd;">
              <td style="padding: 8px;"><b>Base Fare:</b></td>
              <td style="padding: 8px;">₹${seat.finalPrice}</td>
            </tr>
            <tr style="border-bottom: 1px solid #ddd;">
              <td style="padding: 8px;"><b>Adjusted Fare:</b></td>
              <td style="padding: 8px;">₹${seat.adjustedFare || seat.finalPrice}</td>
            </tr>
            <tr>
              <td style="padding: 8px;"><b>Extra Earnings:</b></td>
              <td style="padding: 8px; color: green;">₹${seat.extraEarnings || 0}</td>
            </tr>
          </table>
        </div>
      `,
      icon: "info"
    });
  };

  const statusBadge = (status) => (
    <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>
  );

  const goToTripSeatInventory = (tripId) => navigate(`/company/tripSeatInventory/${tripId}`);

  const routePoints = route
    ? [
        ...route.boardingPoints.map((p) => [p.location.lat, p.location.lng]),
        ...route.droppingPoints.map((p) => [p.location.lat, p.location.lng])
      ]
    : [];

  return (
    <div className="trip-detail-page">
      <h2>Trip Details</h2>

      {showSeatWarning && seats.layoutType === undefined && (
        <div className="warning-banner">
          <span>⚠️ Seat layout not configured for this bus</span>
          <button onClick={() => setShowSeatWarning(false)}>✕</button>
        </div>
      )}

      <div className="grid-container">

        {/* BUS INFO */}
        <div className="card">
          <h3><FaBusAlt className="card-icon bus"/> Bus Information {statusBadge(bus.status)}</h3>
          <p><b>Bus Number:</b> {bus.busNumber}</p>
          <p><b>Type:</b> {bus.busType}</p>
          <p><b>Total Seats:</b> {bus.totalSeats}</p>
          <p><b>Layout Type:</b> {seats.layoutType || "N/A"}</p>
          <p><b>Model:</b> {bus.model || "N/A"}</p>
          <p><b>Manufacturing Year:</b> {bus.manufacturingYear || "N/A"}</p>
          {bus.amenities && (
            <ul className="amenities-list">
              <li>WiFi: {bus.amenities.wifi ? "✅" : "❌"}</li>
              <li>Charging Point: {bus.amenities.chargingPoint ? "✅" : "❌"}</li>
              <li>CCTV: {bus.amenities.cctv ? "✅" : "❌"}</li>
              <li>Water Bottle: {bus.amenities.waterBottle ? "✅" : "❌"}</li>
            </ul>
          )}
        </div>

        {/* DRIVER INFO */}
        <div className="card">
          <h3><FaUserTie className="card-icon driver"/> Driver Information {statusBadge(driver.status)}</h3>
          <p><b>Name:</b> {driver.fullName}</p>
          <p><b>Mobile:</b> {driver.mobile || "N/A"}</p>
          <p><b>License:</b> {driver.licenseNumber || "N/A"}</p>
        </div>

        {/* STAFF INFO */}
        <div className="card">
          <h3><FaUsers className="card-icon staff"/> Staff Assigned</h3>
          {staff.length ? (
            <ul>
              {staff.map((s) => (
                <li key={s._id}>{s.fullName} ({s.role}) {statusBadge(s.status)}</li>
              ))}
            </ul>
          ) : <p>No staff assigned</p>}
        </div>

        {/* PRICING INFO */}
        <div className="card pricing-card">
          <h3><FaDollarSign className="card-icon price"/> Trip Pricing</h3>
          {loadingPrice ? <p>Loading pricing...</p> : pricingData ? (
            <>
              <p><b>Base Fare:</b> ₹{pricingData.baseFare}</p>
              <p><b>Tax:</b> {pricingData.taxPercentage}%</p>
              <p><b>Discount:</b> {pricingData.discountPercentage}%</p>
              <p><b>Seat Type Multiplier:</b></p>
              <ul>
                <li>Seater: {pricingData.seatTypeMultiplier?.SEATER}</li>
                <li>Sleeper: {pricingData.seatTypeMultiplier?.SLEEPER}</li>
              </ul>
              <p><b>Time-Based Adjustment:</b></p>
              <ul>
                <li>Day: {pricingData.timeBasedAdjustment?.day}</li>
                <li>Night: {pricingData.timeBasedAdjustment?.night}</li>
              </ul>
              <p><b>Day-Based Adjustment:</b></p>
              <ul>
                <li>Weekday: {pricingData.dayBasedAdjustment?.weekday}</li>
                <li>Weekend: {pricingData.dayBasedAdjustment?.weekend}</li>
              </ul>
            </>
          ) : <p>No pricing set for this trip.</p>}
        </div>

        {/* FARE CALCULATOR */}
        <div className="card fare-calc-card">
          <h3><FaDollarSign className="card-icon fare"/> Calculate Fare</h3>
          {pricingData ? <FareCalculator tripId={tripId} token={token} /> :
            <p className="info-text">Please add pricing first to calculate fare.</p>}
        </div>

        {/* SEAT INVENTORY */}
        <div className="card seat-card">
          <h3>Seat Inventory</h3>
          {loadingSeats ? (
            <p>Loading seats...</p>
          ) : seatInventory.length === 0 ? (
            <p>No seats available</p>
          ) : (
            <>
              <div className="seat-grid">
                {visibleSeats.map((seat) => (
                  <div
                    key={seat._id}
                    className={`seat-box ${seat.status.toLowerCase()} ${seat.isLadiesSeat ? "ladies" : ""}`}
                    onClick={() => handleSeatClick(seat)}
                  >
                    <b>{seat.seatNumber}</b>
                    <p>₹{seat.finalPrice}</p>
                    <small>{seat.status}</small>
                  </div>
                ))}
              </div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="seat-pagination">
                  <button
                    disabled={currentSeatPage === 0}
                    onClick={() => setCurrentSeatPage((p) => p - 1)}
                  >
                    ◀ Prev
                  </button>
                  <span>
                    Page {currentSeatPage + 1} of {totalPages}
                  </span>
                  <button
                    disabled={currentSeatPage + 1 >= totalPages}
                    onClick={() => setCurrentSeatPage((p) => p + 1)}
                  >
                    Next ▶
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* ROUTE INFO */}
        {route && (
          <div className="card route-card">
            <h3><FaRoute className="card-icon route"/> Route Information</h3>
            <p><b>Source:</b> {route.sourceCity}</p>
            <p><b>Destination:</b> {route.destinationCity}</p>
            <div className="map-container">
              <MapContainer style={{height:"360px", width:"100%"}}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
                <FitBounds points={routePoints}/>
                <Polyline positions={routePoints} pathOptions={{color:"#2563eb", weight:4, dashArray:"10,10"}}/>
                <RouteArrows positions={routePoints}/>
                <Marker position={routePoints[0]} icon={startIcon}><Popup>Start: {route.sourceCity}</Popup></Marker>
                {route.boardingPoints.map((bp,i) => (
                  <Marker key={i} position={[bp.location.lat, bp.location.lng]} icon={boardingIcon}>
                    <Popup>Boarding: {bp.name}</Popup>
                  </Marker>
                ))}
                {route.droppingPoints.map((dp,i)=>(
                  <Marker key={i} position={[dp.location.lat, dp.location.lng]} icon={droppingIcon}>
                    <Popup>Dropping: {dp.name}</Popup>
                  </Marker>
                ))}
                <ScaleControl position="bottomleft"/>
              </MapContainer>
            </div>
          </div>
        )}

      </div>

      {/* FARE DETAILS TABLE - Full Width Below Grid */}
      {!loadingSeats && seatInventory.length > 0 && (
        <div className="fare-details-section">
          <FareTable seatInventory={seatInventory} />
        </div>
      )}

      <button className="seat-inventory-btn" onClick={() => goToTripSeatInventory(trip._id)}>
        View Full Seat Inventory
      </button>
    </div>
  );
};

export default ViewProperTrip;