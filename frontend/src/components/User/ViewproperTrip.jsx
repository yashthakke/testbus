import "leaflet.markercluster/dist/leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import "leaflet.markercluster/dist/MarkerCluster.css";

/* ===============================
   ANIMATED MOVING MARKER
================================ */
const MovingMarker = ({ positions, duration }) => {
  const map = useMap();
  useEffect(() => {
    if (!positions.length) return;

    const marker = L.marker(positions[0], { icon: startIcon }).addTo(map);
    let index = 0;

    const moveMarker = () => {
      if (index >= positions.length - 1) return;
      const nextPosition = positions[++index];
      marker.setLatLng(nextPosition);
      setTimeout(moveMarker, duration / positions.length);
    };

    moveMarker();
    return () => map.removeLayer(marker);
  }, [positions, duration, map]);
  return null;
};

/* ===============================
   CLUSTERED MARKERS
================================ */
const ClusteredMarkers = ({ points, icon, popupContent }) => {
  const map = useMap();
  useEffect(() => {
    if (!points.length) return;

    const markers = L.markerClusterGroup();
    points.forEach((point, i) => {
      const marker = L.marker([point.lat, point.lng], { icon });
      if (popupContent) marker.bindPopup(popupContent(point, i));
      markers.addLayer(marker);
    });

    map.addLayer(markers);
    return () => map.removeLayer(markers);
  }, [points, icon, popupContent, map]);
  return null;
};

/* ===============================
   DISTANCE MARKERS
================================ */
const DistanceMarkers = ({ positions, interval }) => {
  const map = useMap();
  useEffect(() => {
    if (!positions.length) return;

    let distance = 0;
    const markers = [];
    for (let i = 1; i < positions.length; i++) {
      const from = L.latLng(positions[i - 1]);
      const to = L.latLng(positions[i]);
      distance += from.distanceTo(to) / 1000; // Convert to km

      if (distance >= interval) {
        markers.push(L.marker(to, { icon: boardingIcon }).bindPopup(`${Math.round(distance)} km`));
        distance = 0;
      }
    }

    markers.forEach((marker) => marker.addTo(map));
    return () => markers.forEach((marker) => map.removeLayer(marker));
  }, [positions, interval, map]);
  return null;
};

/* ===============================
   UPDATED ROUTE INFORMATION COMPONENT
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

            {/* Color-coded Polyline Segments */}
            <Polyline positions={route.boardingPoints.map((bp) => [bp.location.lat, bp.location.lng])} pathOptions={{ color: "green", weight: 4 }} />
            <Polyline positions={route.droppingPoints.map((dp) => [dp.location.lat, dp.location.lng])} pathOptions={{ color: "red", weight: 4 }} />

            {/* Animated Moving Marker */}
            <MovingMarker positions={route.points || []} duration={10000} />

            {/* Clustered Markers */}
            <ClusteredMarkers
              points={[...route.boardingPoints, ...route.droppingPoints].map((p) => p.location)}
              icon={boardingIcon}
              popupContent={(point, i) => `Stop ${i + 1}: ${point.name}`}
            />

            {/* Distance Markers */}
            <DistanceMarkers positions={route.points || []} interval={10} />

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