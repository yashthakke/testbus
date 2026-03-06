import React, { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
  useMap
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../../assets/company/BusRouteview.css";

/* ================= CONFIG ================= */
const AVG_SPEED = 60;
const FRAME_STEP = 0.002;

/* ================= ICONS ================= */
const boardingIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/green-dot.png",
  iconSize: [26, 26]
});

const droppingIcon = new L.Icon({
  iconUrl: "https://maps.gstatic.com/mapfiles/ms2/micons/red-dot.png",
  iconSize: [26, 26]
});

const busIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/61/61231.png",
  iconSize: [34, 34]
});

const blinkingIcon = new L.DivIcon({
  html: `<div class="blink-marker"></div>`,
  className: "",
  iconSize: [16, 16]
});

/* ================= HELPERS ================= */
const haversine = (a, b) => {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * Math.PI / 180) *
      Math.cos(b.lat * Math.PI / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
};

const formatTime = d =>
  d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

/* ================= FIT MAP ================= */
const FitBounds = ({ points }) => {
  const map = useMap();
  useEffect(() => {
    if (points.length) {
      map.fitBounds(
        L.latLngBounds(points.map(p => [p.location.lat, p.location.lng])),
        { padding: [70, 70] }
      );
    }
  }, [points, map]);
  return null;
};

/* ================= AUTO FOLLOW ================= */
const AutoFollowBus = ({ busPos, follow, setFollow }) => {
  const map = useMap();

  useEffect(() => {
    const stop = () => setFollow(false);
    map.on("dragstart zoomstart", stop);
    return () => map.off("dragstart zoomstart", stop);
  }, [map, setFollow]);

  useEffect(() => {
    if (busPos && follow) {
      map.panTo(busPos, { animate: true, duration: 0.8 });
    }
  }, [busPos, follow, map]);

  return null;
};

/* ================= MAIN ================= */
export const BusRoutesView = () => {
  const [routes, setRoutes] = useState([]);
  const [route, setRoute] = useState(null);
  const [busPos, setBusPos] = useState(null);
  const [followBus, setFollowBus] = useState(true);
  const [activeStop, setActiveStop] = useState(null);

  const segRef = useRef(0);
  const tRef = useRef(0);

  /* ===== TRIP START ===== */
  const tripStart = useMemo(() => {
    const d = new Date();
    d.setHours(6, 0, 0, 0);
    return d;
  }, []);

  /* ===== FETCH ===== */
  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.get("http://localhost:3000/buses/allroute", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setRoutes(res.data.data));
  }, []);

  /* ===== POINTS ===== */
  const points = useMemo(() => {
    if (!route) return [];
    return [...route.boardingPoints, ...route.droppingPoints];
  }, [route]);

  /* ===== TIMELINE WITH DISTANCE ===== */
  const timeline = useMemo(() => {
    let mins = 0;
    let cumulative = 0;

    return points.map((p, i) => {
      let dist = 0;
      let travelMins = 0;

      if (i > 0) {
        dist = haversine(points[i - 1].location, p.location);
        travelMins = Math.round((dist / AVG_SPEED) * 60);
        mins += travelMins;
        cumulative += dist;
      }

      const eta = new Date(tripStart);
      eta.setMinutes(eta.getMinutes() + mins);

      return {
        ...p,
        eta,
        distanceFromPrev: dist,
        travelTimeFromPrev: travelMins,
        cumulativeDistance: cumulative
      };
    });
  }, [points, tripStart]);

  /* ===== BUS ANIMATION ===== */
  useEffect(() => {
    if (timeline.length < 2) return;

    let raf;
    const animate = () => {
      const i = segRef.current;
      if (i >= timeline.length - 1) return;

      tRef.current += FRAME_STEP;
      if (tRef.current >= 1) {
        tRef.current = 0;
        segRef.current++;
        setActiveStop(segRef.current); // 📍 arrival detected
      }

      const a = timeline[i].location;
      const b = timeline[i + 1].location;

      setBusPos({
        lat: a.lat + (b.lat - a.lat) * tRef.current,
        lng: a.lng + (b.lng - a.lng) * tRef.current
      });

      raf = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(raf);
  }, [timeline]);

  return (
    <div className="route-shell">
      <header className="topbar">
        <h2>🚌 Route Visualizer</h2>
      </header>

      <div className="layout">
        {/* LEFT */}
        <aside className="routes">
          {routes.map(r => (
            <div
              key={r._id}
              className="route-card"
              onClick={() => {
                setRoute(r);
                segRef.current = 0;
                tRef.current = 0;
                setBusPos(null);
                setActiveStop(null);
                setFollowBus(true);
              }}
            >
              <b>{r.sourceCity} → {r.destinationCity}</b>
              <div>{r.busId.busNumber} • {r.busId.busType}</div>
            </div>
          ))}
        </aside>

        {/* MAP */}
        {route && (
          <MapContainer className="map" zoom={6} center={[22.9, 78.6]}>
            <TileLayer url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png" />

            <FitBounds points={points} />

            {/* Dashed full route */}
            <Polyline
              positions={points.map(p => [p.location.lat, p.location.lng])}
              pathOptions={{ color: "#2563eb", weight: 4, dashArray: "8 10" }}
            />

            {/* Progress */}
            {busPos && (
              <Polyline
                positions={[
                  ...timeline
                    .slice(0, segRef.current)
                    .map(p => [p.location.lat, p.location.lng]),
                  [busPos.lat, busPos.lng]
                ]}
                pathOptions={{ color: "#16a34a", weight: 5 }}
              />
            )}

            {/* Stops */}
            {timeline.map((p, i) => {
              const isBoarding = i < route.boardingPoints.length;
              const isActive = i === activeStop;

              return (
                <Marker
                  key={i}
                  position={p.location}
                  icon={
                    isActive
                      ? blinkingIcon
                      : isBoarding
                      ? boardingIcon
                      : droppingIcon
                  }
                >
                  <Popup>
                    <b>{p.name}</b><br />
                    {p.address}<br />
                    ETA: <b>{formatTime(p.eta)}</b>
                  </Popup>
                </Marker>
              );
            })}

            {/* Bus */}
            {busPos && <Marker position={busPos} icon={busIcon} />}

            {/* Auto follow */}
            {busPos && (
              <AutoFollowBus
                busPos={busPos}
                follow={followBus}
                setFollow={setFollowBus}
              />
            )}

            <div className="map-controls">
              <button
                className={`follow-btn ${followBus ? "active" : ""}`}
                onClick={() => setFollowBus(true)}
              >
                🧭 Follow Bus
              </button>
            </div>
          </MapContainer>
        )}

        {/* RIGHT */}
        {route && (
          <aside className="timeline">
            <h3>🕒 Timeline</h3>

            {timeline.map((p, i) => {
              const isBoarding = i < route.boardingPoints.length;

              return (
                <div key={i} className="stop">
                  <div className="stop-header">
                    <b>{p.name}</b>
                    <span
                      className={`time-badge ${
                        isBoarding ? "boarding" : "dropping"
                      }`}
                    >
                      {formatTime(p.eta)}
                    </span>
                  </div>

                  <div className="stop-address">{p.address}</div>

                  {i > 0 && (
                    <div className="stop-meta">
                      ⏱ {p.travelTimeFromPrev} min •
                      📏 {p.distanceFromPrev.toFixed(1)} km •
                      📊 {p.cumulativeDistance.toFixed(1)} km
                    </div>
                  )}
                </div>
              );
            })}
          </aside>
        )}
      </div>
    </div>
  );
};
