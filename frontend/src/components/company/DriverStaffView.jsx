import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FaUserTie, FaUsers } from "react-icons/fa";
import "../../assets/company/driverStaff.css";

const DriverStaffView = () => {
  const token = localStorage.getItem("token");
  const [activeTab, setActiveTab] = useState("driver");
  const [drivers, setDrivers] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchDrivers = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3000/buses/viewdriver", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setDrivers(data.data || []);
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3000/buses/viewstaff", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setStaff(data.data || []);
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    activeTab === "driver" ? fetchDrivers() : fetchStaff();
  }, [activeTab]);

  return (
    <div className="personnel-page">
      <h2>Driver & Staff Management</h2>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div
          className={`summary-card ${activeTab === "driver" ? "active" : ""}`}
          onClick={() => setActiveTab("driver")}
        >
          <FaUserTie />
          <div>
            <h4>Drivers</h4>
            <p>{drivers.length}</p>
          </div>
        </div>

        <div
          className={`summary-card ${activeTab === "staff" ? "active" : ""}`}
          onClick={() => setActiveTab("staff")}
        >
          <FaUsers />
          <div>
            <h4>Staff</h4>
            <p>{staff.length}</p>
          </div>
        </div>
      </div>

      {/* Content Card */}
      <div className="content-card">
        {loading && <p className="loading">Loading data...</p>}

        {!loading && activeTab === "driver" && (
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
                  <th>Experience</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {drivers.length === 0 ? (
                  <tr>
                    <td colSpan="7">No drivers found</td>
                  </tr>
                ) : (
                  drivers.map((d, i) => (
                    <tr key={d._id}>
                      <td>{i + 1}</td>
                      <td>{d.fullName}</td>
                      <td>{d.mobile}</td>
                      <td>{d.licenseNumber}</td>
                      <td>{new Date(d.licenseExpiryDate).toLocaleDateString()}</td>
                      <td>{d.experienceYears || 0} yrs</td>
                      <td>
                        <span className={`badge ${d.status.toLowerCase()}`}>
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </>
        )}

        {!loading && activeTab === "staff" && (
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
                {staff.length === 0 ? (
                  <tr>
                    <td colSpan="5">No staff found</td>
                  </tr>
                ) : (
                  staff.map((s, i) => (
                    <tr key={s._id}>
                      <td>{i + 1}</td>
                      <td>{s.fullName}</td>
                      <td>{s.role}</td>
                      <td>{s.mobile}</td>
                      <td>
                        <span className={`badge ${s.status.toLowerCase()}`}>
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
};

export default DriverStaffView;
