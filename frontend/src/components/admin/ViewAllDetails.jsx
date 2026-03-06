import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaBus,
  FaUserTie,
  FaUsers,
  FaChair,
  FaSearch
} from "react-icons/fa";
import "../../assets/admin/ViewAllDetails.css";

const ViewAllDetails = () => {
  const token = localStorage.getItem("token");

  const [activeTab, setActiveTab] = useState("BUSES");
  const [loading, setLoading] = useState(false);

  const [buses, setBuses] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [staff, setStaff] = useState([]);
  const [seatLayouts, setSeatLayouts] = useState([]);

  const [busFilter, setBusFilter] = useState("");

  const fetchData = async (type) => {
    try {
      setLoading(true);

      let url = "";
      if (type === "BUSES") url = "/views/admin/buses";
      if (type === "DRIVERS") url = "/views/admin/drivers";
      if (type === "STAFF") url = "/views/admin/staff";
      if (type === "SEATS") url = "/views/admin/seat-layouts";

      const res = await axios.get(`http://localhost:3000${url}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = res.data.data || [];

      if (type === "BUSES") setBuses(data);
      if (type === "DRIVERS") setDrivers(data);
      if (type === "STAFF") setStaff(data);
      if (type === "SEATS") setSeatLayouts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(activeTab);
  }, [activeTab]);

  /* 🔄 LOADER */
  const Loader = () => (
    <div className="loader-wrap">
      <div className="spinner"></div>
      <p>Loading data...</p>
    </div>
  );

  return (
    <div className="admin-master">
      <h2>Admin Management Panel</h2>

      {/* 🔘 TOGGLE BUTTONS */}
      <div className="top-tabs">
        <button className={activeTab === "BUSES" ? "active" : ""} onClick={() => setActiveTab("BUSES")}>
          <FaBus /> Buses
        </button>

        <button className={activeTab === "DRIVERS" ? "active" : ""} onClick={() => setActiveTab("DRIVERS")}>
          <FaUserTie /> Drivers
        </button>

        <button className={activeTab === "STAFF" ? "active" : ""} onClick={() => setActiveTab("STAFF")}>
          <FaUsers /> Staff
        </button>

        <button className={activeTab === "SEATS" ? "active" : ""} onClick={() => setActiveTab("SEATS")}>
          <FaChair /> Seat Layouts
        </button>
      </div>

      <div className="content-card">
        {loading && <Loader />}

        {/* 🚌 BUSES */}
        {!loading && activeTab === "BUSES" && (
          <>
            <h3>Bus List</h3>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Number</th>
                  <th>Type</th>
                  <th>Seats</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {buses.map((b, i) => (
                  <tr key={b._id}>
                    <td>{i + 1}</td>
                    <td>{b.busName}</td>
                    <td>{b.busNumber}</td>
                    <td>{b.busType}</td>
                    <td>{b.totalSeats}</td>
                    <td>{b.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* 👨‍✈️ DRIVERS */}
        {!loading && activeTab === "DRIVERS" && (
          <>
            <h3>Driver List</h3>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>License</th>
                  <th>Expiry</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {drivers.map((d, i) => (
                  <tr key={d._id}>
                    <td>{i + 1}</td>
                    <td>{d.fullName}</td>
                    <td>{d.mobile}</td>
                    <td>{d.licenseNumber}</td>
                    <td>{new Date(d.licenseExpiryDate).toLocaleDateString()}</td>
                    <td>{d.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* 👥 STAFF */}
        {!loading && activeTab === "STAFF" && (
          <>
            <h3>Staff List</h3>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Mobile</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {staff.map((s, i) => (
                  <tr key={s._id}>
                    <td>{i + 1}</td>
                    <td>{s.fullName}</td>
                    <td>{s.role}</td>
                    <td>{s.mobile}</td>
                    <td>{s.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* 💺 SEAT LAYOUT VISUAL */}
      {/* 💺 SEAT LAYOUT */}
{!loading && activeTab === "SEATS" && (
  <>
    <h3>Seat Layouts</h3>

    {/* 🔍 FILTER */}
    <div className="filter-bar">
      <FaSearch />
      <input
        placeholder="Filter by Bus Number"
        value={busFilter}
        onChange={(e) => setBusFilter(e.target.value)}
      />
    </div>

    {seatLayouts
      .filter((l) =>
        l.busId?.busNumber?.toLowerCase().includes(busFilter.toLowerCase())
      )
      .map((layout) => {
        /* ✅ SAFELY GROUP SEATS BY ROW */
        const groupedRows = {};

        (layout.seats || []).forEach((seat, index) => {
          const row = seat.row ?? Math.floor(index / 4) + 1; // fallback
          if (!groupedRows[row]) groupedRows[row] = [];
          groupedRows[row].push(seat);
        });

        return (
          <div key={layout._id} className="seat-layout-card">
            <h4>
              🚌 {layout.busId?.busNumber || "N/A"} | {layout.layoutType}
            </h4>

            {Object.keys(groupedRows).length === 0 && (
              <p className="no-seat">No seats configured</p>
            )}

            {Object.keys(groupedRows).map((row) => (
              <div
                key={row}
                className={`seat-row ${
                  layout.emergencyExitRows?.includes(Number(row))
                    ? "emergency-row"
                    : ""
                }`}
              >
                {groupedRows[row].map((seat, i) => (
                  <React.Fragment key={seat._id || seat.seatNumber || i}>
                    <div
                      className={`seat ${
                        seat.isBlocked ? "blocked" : "available"
                      }`}
                    >
                      {seat.seatNumber || "S"}
                    </div>

                    {/* 🧭 AISLE GAP AFTER 2 SEATS */}
                    {i === 1 && <div className="aisle" />}
                  </React.Fragment>
                ))}

                {layout.emergencyExitRows?.includes(Number(row)) && (
                  <span className="exit">🚪 EXIT</span>
                )}
              </div>
            ))}
          </div>
        );
      })}
  </>
)}

      </div>
    </div>
  );
};

export default ViewAllDetails;
