import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../assets/company/Compbusview.css";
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
  FaRoute,
  FaBus,
  FaCalendarAlt,
  FaCheckCircle,
  FaExclamationCircle,
  FaInfoCircle,
  FaSearch,
  FaFilter,
} from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

export const CompanyViewBusDetails = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openBusId, setOpenBusId] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [hoveredSeat, setHoveredSeat] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:3000/buses/viewbusdetails",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const { buses = [], drivers = [], staffs = [], seatLayouts = [] } =
          res.data;

        const combined = buses.map((bus) => ({
          ...bus,
          driver: drivers.find((d) => d.busId === bus._id) || null,
          staffs: staffs.filter((s) => s.busId === bus._id),
          seatLayout: seatLayouts.find((l) => l.busId === bus._id) || null,
        }));

        setBuses(combined);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load bus data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddRoute = (busId) => {
    navigate(`addroute/${busId}`);
  };

  // Filter and search logic
  const filteredBuses = buses.filter((bus) => {
    const matchesSearch =
      bus.busNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.busType?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterStatus === "all" || bus.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  // Get status badge style
  const getStatusStyle = (status) => {
    const styles = {
      ACTIVE: { color: "#10b981", bg: "rgba(16, 185, 129, 0.15)" },
      INACTIVE: { color: "#ef4444", bg: "rgba(239, 68, 68, 0.15)" },
      MAINTENANCE: { color: "#f59e0b", bg: "rgba(245, 158, 11, 0.15)" },
    };
    return styles[status] || styles.ACTIVE;
  };

  // Count amenities
  const countAmenities = (amenities) => {
    if (!amenities) return 0;
    return Object.values(amenities).filter(Boolean).length;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <AiOutlineLoading3Quarters className="spinner" />
          <h3>Loading Fleet Data</h3>
          <p>Fetching your bus information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-content">
          <FaExclamationCircle className="error-icon" />
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
          <button
            className="retry-btn"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!buses.length) {
    return (
      <div className="empty-state-container">
        <div className="empty-state-content">
          <FaBus className="empty-icon" />
          <h2>No Buses Found</h2>
          <p>You haven't added any buses to your fleet yet.</p>
          <button className="primary-btn" onClick={() => navigate("/busadd")}>
            <FaBus /> Add Your First Bus
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bus-view-dashboard">
      {/* Header Section */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Fleet Management</h1>
            <p>
              Manage and monitor your entire bus fleet in one place
            </p>
          </div>
          <div className="header-stats">
            <div className="stat-badge">
              <FaBus />
              <span>{buses.length} Buses</span>
            </div>
            <div className="stat-badge active">
              <FaCheckCircle />
              <span>
                {buses.filter((b) => b.status === "ACTIVE").length} Active
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Search and Filter Section */}
      <div className="controls-section">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by bus number or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <FaFilter className="filter-icon" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="MAINTENANCE">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Bus Cards */}
      {filteredBuses.length === 0 ? (
        <div className="no-results">
          <FaInfoCircle />
          <p>No buses match your search criteria</p>
        </div>
      ) : (
        <div className="bus-grid">
          {filteredBuses.map((bus) => {
            const statusStyle = getStatusStyle(bus.status);
            const amenityCount = countAmenities(bus.amenities);

            return (
              <div key={bus._id} className="bus-card">
                {/* Card Header */}
                <div className="bus-card-header">
                  <div className="header-left">
                    <div className="bus-icon">
                      <FaBus />
                    </div>
                    <div className="bus-info">
                      <h3>{bus.busNumber}</h3>
                      <p>{bus.busType}</p>
                    </div>
                  </div>
                  <div className="header-right">
                    <span
                      className="status-badge"
                      style={{
                        color: statusStyle.color,
                        background: statusStyle.bg,
                      }}
                    >
                      {bus.status}
                    </span>
                    <button
                      className="expand-btn"
                      onClick={() =>
                        setOpenBusId(openBusId === bus._id ? null : bus._id)
                      }
                    >
                      {openBusId === bus._id ? (
                        <FaChevronUp />
                      ) : (
                        <FaChevronDown />
                      )}
                    </button>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="bus-quick-info">
                  <div className="info-item">
                    <FaBus className="info-icon" />
                    <span>{bus.totalSeats} Seats</span>
                  </div>
                  <div className="info-item">
                    <FaCalendarAlt className="info-icon" />
                    <span>{bus.manufacturingYear}</span>
                  </div>
                  <div className="info-item">
                    <FaCheckCircle className="info-icon" />
                    <span>{amenityCount} Amenities</span>
                  </div>
                </div>

                {/* Add Route Button */}
                <button
                  className="add-route-btn"
                  onClick={() => handleAddRoute(bus._id)}
                >
                  <FaRoute /> Add Route
                </button>

                {/* Expanded Content */}
                {openBusId === bus._id && (
                  <div className="bus-expanded-content">
                    {/* Bus Details Section */}
                    <section className="details-section">
                      <h4>Bus Information</h4>
                      <div className="details-grid">
                        <div className="detail-item">
                          <span className="detail-label">Bus ID:</span>
                          <span className="detail-value">{bus._id}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Company ID:</span>
                          <span className="detail-value">{bus.companyId}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Total Seats:</span>
                          <span className="detail-value">{bus.totalSeats}</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">Manufacturing Year:</span>
                          <span className="detail-value">
                            {bus.manufacturingYear}
                          </span>
                        </div>
                      </div>
                    </section>

                    {/* Amenities Section */}
                    <section className="amenities-section">
                      <h4>Amenities</h4>
                      {bus.amenities && Object.keys(bus.amenities).length > 0 ? (
                        <div className="amenities-grid">
                          <div
                            className={`amenity-item ${
                              bus.amenities.wifi ? "active" : "inactive"
                            }`}
                          >
                            <FaWifi />
                            <span>WiFi</span>
                          </div>
                          <div
                            className={`amenity-item ${
                              bus.amenities.chargingPoint
                                ? "active"
                                : "inactive"
                            }`}
                          >
                            <FaPlug />
                            <span>Charging</span>
                          </div>
                          <div
                            className={`amenity-item ${
                              bus.amenities.cctv ? "active" : "inactive"
                            }`}
                          >
                            <FaVideo />
                            <span>CCTV</span>
                          </div>
                          <div
                            className={`amenity-item ${
                              bus.amenities.waterBottle ? "active" : "inactive"
                            }`}
                          >
                            <FaTint />
                            <span>Water</span>
                          </div>
                        </div>
                      ) : (
                        <div className="no-data">
                          <FaInfoCircle />
                          <p>No amenities information available</p>
                        </div>
                      )}
                    </section>

                    {/* Seat Layout Section */}
                    <section className="seat-layout-section">
                      <h4>Seat Layout</h4>
                      {bus.seatLayout && bus.seatLayout.seats?.length > 0 ? (
                        <>
                          <div className="seat-legend">
                            <div className="legend-item">
                              <div className="legend-box available"></div>
                              <span>Available</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-box female"></div>
                              <span>Ladies Seat</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-box blocked"></div>
                              <span>Blocked</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-box upper"></div>
                              <span>Upper Deck</span>
                            </div>
                          </div>

                          <div className="seat-layout">
                            <div className="bus-front-indicator">
                              <div className="steering-wheel">🚗</div>
                              <span>Front</span>
                            </div>

                            {Array.from({
                              length: bus.seatLayout.totalRows,
                            }).map((_, rowIndex) => {
                              const rowSeats = bus.seatLayout.seats.filter(
                                (s) => s.row === rowIndex + 1
                              );

                              return (
                                <div key={rowIndex} className="seat-row">
                                  <span className="row-label">
                                    Row {rowIndex + 1}
                                  </span>
                                  <div className="seats-container">
                                    {rowSeats.map((seat) => (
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
                                        onMouseEnter={() =>
                                          setHoveredSeat(seat)
                                        }
                                        onMouseLeave={() =>
                                          setHoveredSeat(null)
                                        }
                                      >
                                        <div className="seat-icon">
                                          {seat.isBlocked ? (
                                            <FaBan />
                                          ) : seat.isLadiesSeat ? (
                                            <FaFemale />
                                          ) : (
                                            <FaMale />
                                          )}
                                        </div>
                                        <span className="seat-number">
                                          {seat.seatNumber}
                                        </span>

                                        {hoveredSeat?._id === seat._id && (
                                          <div className="seat-tooltip">
                                            <div className="tooltip-header">
                                              <strong>Seat {seat.seatNumber}</strong>
                                            </div>
                                            <div className="tooltip-content">
                                              <p>
                                                <span>Type:</span>
                                                <strong>{seat.seatType}</strong>
                                              </p>
                                              <p>
                                                <span>Position:</span>
                                                <strong>
                                                  Row {seat.row}, Col{" "}
                                                  {seat.column}
                                                </strong>
                                              </p>
                                              <p>
                                                <span>Deck:</span>
                                                <strong>
                                                  {seat.sleeperPosition}
                                                </strong>
                                              </p>
                                              <p>
                                                <span>Ladies Seat:</span>
                                                <strong>
                                                  {seat.isLadiesSeat
                                                    ? "Yes"
                                                    : "No"}
                                                </strong>
                                              </p>
                                              <p>
                                                <span>Status:</span>
                                                <strong
                                                  className={
                                                    seat.isBlocked
                                                      ? "blocked-text"
                                                      : "available-text"
                                                  }
                                                >
                                                  {seat.isBlocked
                                                    ? "Blocked"
                                                    : "Available"}
                                                </strong>
                                              </p>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </>
                      ) : (
                        <div className="no-data">
                          <FaInfoCircle />
                          <p>No seat layout configured for this bus</p>
                          <small>
                            Please configure the seat layout to view seating
                            arrangement
                          </small>
                        </div>
                      )}
                    </section>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Seat Detail Modal */}
      {selectedSeat && (
        <div
          className="seat-modal-overlay"
          onClick={() => setSelectedSeat(null)}
        >
          <div className="seat-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => setSelectedSeat(null)}
            >
              <FaTimes />
            </button>

            <div className="modal-header">
              <h3>Seat Details</h3>
              <span className="seat-number-badge">
                {selectedSeat.seatNumber}
              </span>
            </div>

            <div className="modal-content">
              <div className="modal-detail">
                <span className="modal-label">Seat Type:</span>
                <span className="modal-value">{selectedSeat.seatType}</span>
              </div>
              <div className="modal-detail">
                <span className="modal-label">Row:</span>
                <span className="modal-value">{selectedSeat.row}</span>
              </div>
              <div className="modal-detail">
                <span className="modal-label">Column:</span>
                <span className="modal-value">{selectedSeat.column}</span>
              </div>
              <div className="modal-detail">
                <span className="modal-label">Deck Position:</span>
                <span className="modal-value">
                  {selectedSeat.sleeperPosition}
                </span>
              </div>
              <div className="modal-detail">
                <span className="modal-label">Ladies Seat:</span>
                <span className="modal-value">
                  {selectedSeat.isLadiesSeat ? (
                    <span className="badge success">Yes</span>
                  ) : (
                    <span className="badge default">No</span>
                  )}
                </span>
              </div>
              <div className="modal-detail">
                <span className="modal-label">Status:</span>
                <span className="modal-value">
                  {selectedSeat.isBlocked ? (
                    <span className="badge danger">Blocked</span>
                  ) : (
                    <span className="badge success">Available</span>
                  )}
                </span>
              </div>
            </div>

            <div className="modal-footer">
              <button className="modal-btn secondary" onClick={() => setSelectedSeat(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};