import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../../assets/company/BusRouteTable.css";


export const BusRouteTable = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [perPage] = useState(5);

  useEffect(() => {
    fetch("http://localhost:3000/buses/companytrips", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setTrips(data.data || []);
        setLoading(false);
      })
      .catch(() => {
        Swal.fire("Error", "Unable to fetch trips", "error");
        setLoading(false);
      });
  }, [token]);

  /* ---------- Navigate to View Page ---------- */
  const viewTrip = (tripId) => {
    navigate(`/company/trip/${tripId}`);
  };

  /* ---------- Navigate to Add Trip Price Page ---------- */
  const addTripPrice = (tripId) => {
    navigate(`/company/addPrice/${tripId}`);
  };

  const filteredTrips = trips.filter(trip =>
    trip.busId?.busNumber?.toLowerCase().includes(search.toLowerCase()) ||
    new Date(trip.journeyDate).toLocaleDateString().includes(search)
  );

  const lastIndex = page * perPage;
  const firstIndex = lastIndex - perPage;
  const currentTrips = filteredTrips.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(filteredTrips.length / perPage);

  if (loading) return <p className="loading">Loading trips...</p>;

  return (
    <div className="busroute-page theme-blue">
      <h2 className="busroute-title">Company Bus Trips</h2>

      <input
        className="search-input"
        placeholder="Search Bus Number / Date"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <table className="busroute-table">
        <thead>
          <tr>
            <th>Bus Number</th>
            <th>Bus Type</th>
            <th>Journey Date</th>
            <th>Departure Time</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {currentTrips.map(trip => (
            <tr key={trip._id}>
              <td>{trip.busId?.busNumber}</td>
              <td>{trip.busId?.busType}</td>
              <td>{new Date(trip.journeyDate).toLocaleDateString()}</td>
              <td>{trip.departureTime}</td>
              <td>
                <button
                  className="view-btn"
                  onClick={() => viewTrip(trip._id)}
                >
                  View
                </button>

                {/* New Add Trip Price Button */}
                <button
                  className="add-price-btn"
                  onClick={() => addTripPrice(trip._id)}
                  style={{ marginLeft: "8px" }}
                >
                  Add Trip Price
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
          
      {/* Pagination */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
        <span>{page} / {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  );
};
