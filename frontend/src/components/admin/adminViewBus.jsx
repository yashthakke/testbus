import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../assets/admin/Adminbusview.css";
import {
  FaWifi,
  FaPlug,
  FaVideo,
  FaTint,
  FaFemale,
  FaMale,
  FaBan,
  FaChevronDown,
  FaChevronUp,
  FaTimes,
  FaSyncAlt
} from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

export const AdminViewBus = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [openBusId, setOpenBusId] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [hoveredSeat, setHoveredSeat] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await axios.get("http://localhost:3000/admin/viewallbuses");

      const {
        buses = [],
        drivers = [],
        staffs = [],
        seatLayouts = []
      } = res.data;

      const combined = buses.map(bus => ({
        ...bus,
        driver: drivers.find(d => d.companyId === bus.companyId) || null,
        staffs: staffs.filter(s => s.companyId === bus.companyId),
        seatLayout: seatLayouts.find(l => l.busId === bus._id) || null
      }));

      setBuses(combined);
    } catch (err) {
      console.error(err);
      setError("Failed to load bus data");
    } finally {
      setLoading(false);
    }
  };

  const filteredBuses = buses.filter(
    bus =>
      bus.busNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.companyId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading)
    return (
      <div className="loading-container">
        <AiOutlineLoading3Quarters className="spinner" />
        <p>Loading all bus data...</p>
      </div>
    );

  if (error) return <p className="error">{error}</p>;
  if (!buses.length) return <p>No buses available</p>;

  return (
    <div className="admin-dashboard">
      <h1>Admin – View All Buses</h1>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search buses..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <button onClick={fetchData} className="refresh-button">
          <FaSyncAlt /> Refresh
        </button>
      </div>

      {filteredBuses.map(bus => (
        <div key={bus._id} className="bus-card">
          {/* ================= HEADER ================= */}
          <button
            className="collapsible"
            onClick={() =>
              setOpenBusId(openBusId === bus._id ? null : bus._id)
            }
          >
            🚌 {bus.busNumber} | {bus.busType} | {bus.status}
            {openBusId === bus._id ? <FaChevronUp /> : <FaChevronDown />}
          </button>

          {openBusId === bus._id && (
            <div className="content">
              {/* ================= BUS DETAILS ================= */}
              <section>
                <h3>Bus Details</h3>
                <p><b>Bus ID:</b> {bus._id}</p>
                <p><b>Company ID:</b> {bus.companyId}</p>
                <p><b>Total Seats:</b> {bus.totalSeats}</p>
                <p><b>Manufacturing Year:</b> {bus.manufacturingYear}</p>
                <p><b>Status:</b> {bus.status}</p>
              </section>

              {/* ================= AMENITIES ================= */}
              <section>
                <h3>Amenities</h3>
                <div className="amenities">
                  <span className={bus.amenities?.wifi ? "yes" : "no"}>
                    <FaWifi /> WiFi
                  </span>
                  <span className={bus.amenities?.chargingPoint ? "yes" : "no"}>
                    <FaPlug /> Charging
                  </span>
                  <span className={bus.amenities?.cctv ? "yes" : "no"}>
                    <FaVideo /> CCTV
                  </span>
                  <span className={bus.amenities?.waterBottle ? "yes" : "no"}>
                    <FaTint /> Water
                  </span>
                </div>
              </section>

              {/* ================= DRIVER ================= */}
              <section>
                <h3>Driver Details</h3>
                {bus.driver ? (
                  <ul>
                    <li><b>Name:</b> {bus.driver.fullName}</li>
                    <li><b>Mobile:</b> {bus.driver.mobile}</li>
                    <li><b>License:</b> {bus.driver.licenseNumber}</li>
                    <li>
                      <b>Expiry:</b>{" "}
                      {new Date(
                        bus.driver.licenseExpiryDate
                      ).toLocaleDateString()}
                    </li>
                    <li>
                      <b>Experience:</b>{" "}
                      {bus.driver.experienceYears ?? "N/A"} years
                    </li>
                    <li><b>Status:</b> {bus.driver.status}</li>
                  </ul>
                ) : (
                  <p>No driver assigned</p>
                )}
              </section>

              {/* ================= STAFF ================= */}
              <section>
                <h3>Staff Details</h3>
                {bus.staffs.length ? (
                  <ul>
                    {bus.staffs.map(staff => (
                      <li key={staff._id}>
                        {staff.fullName} – {staff.role} ({staff.status})
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No staff assigned</p>
                )}
              </section>

              {/* ================= SEAT LAYOUT ================= */}
              <section>
                <h3>Seat Layout</h3>

                {bus.seatLayout ? (
                  <div className="seat-layout">
                    <div className="driver-cabin">Driver</div>

                    {Array.from({ length: bus.seatLayout.totalRows }).map(
                      (_, rowIndex) => {
                        const rowSeats = bus.seatLayout.seats.filter(
                          s => s.row === rowIndex + 1
                        );

                        return (
                          <div key={rowIndex} className="seat-row">
                            {rowSeats.map(seat => (
                              <div
                                key={seat._id}
                                className={`seat
                                  ${seat.isBlocked ? "blocked" : ""}
                                  ${seat.isLadiesSeat ? "female" : ""}
                                  ${
                                    seat.sleeperPosition === "UPPER"
                                      ? "upper"
                                      : "lower"
                                  }
                                `}
                                onClick={() => setSelectedSeat(seat)}
                                onMouseEnter={() => setHoveredSeat(seat)}
                                onMouseLeave={() => setHoveredSeat(null)}
                              >
                                {seat.isBlocked ? (
                                  <FaBan />
                                ) : seat.isLadiesSeat ? (
                                  <FaFemale />
                                ) : (
                                  <FaMale />
                                )}

                                <span>{seat.seatNumber}</span>

                                {/* ===== HOVER TOOLTIP ===== */}
                                {hoveredSeat?._id === seat._id && (
                                  <div className="seat-tooltip">
                                    <p><b>Seat:</b> {seat.seatNumber}</p>
                                    <p><b>Type:</b> {seat.seatType}</p>
                                    <p><b>Row:</b> {seat.row}</p>
                                    <p><b>Column:</b> {seat.column}</p>
                                    <p><b>Deck:</b> {seat.sleeperPosition}</p>
                                    <p>
                                      <b>Ladies:</b>{" "}
                                      {seat.isLadiesSeat ? "Yes" : "No"}
                                    </p>
                                    <p>
                                      <b>Status:</b>{" "}
                                      {seat.isBlocked
                                        ? "Blocked"
                                        : "Available"}
                                    </p>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        );
                      }
                    )}
                  </div>
                ) : (
                  <p>No seat layout available</p>
                )}
              </section>
            </div>
          )}
        </div>
      ))}

      {/* ================= SEAT MODAL ================= */}
      {selectedSeat && (
        <div
          className="seat-modal-overlay"
          onClick={() => setSelectedSeat(null)}
        >
          <div
            className="seat-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedSeat(null)}
            >
              <FaTimes />
            </button>

            <h3>Seat Details</h3>
            <p><b>Seat Number:</b> {selectedSeat.seatNumber}</p>
            <p><b>Type:</b> {selectedSeat.seatType}</p>
            <p><b>Row:</b> {selectedSeat.row}</p>
            <p><b>Column:</b> {selectedSeat.column}</p>
            <p><b>Deck:</b> {selectedSeat.sleeperPosition}</p>
            <p>
              <b>Ladies Seat:</b>{" "}
              {selectedSeat.isLadiesSeat ? "Yes" : "No"}
            </p>
            <p>
              <b>Blocked:</b>{" "}
              {selectedSeat.isBlocked ? "Yes" : "No"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
