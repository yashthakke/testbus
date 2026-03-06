import React, { useState, useEffect } from "react";
import "../../assets/company/BusWizard.css";
import {
  FaWifi,
  FaPlug,
  FaVideo,
  FaTint,
  FaSnowflake,
  FaMapMarkedAlt,
  FaCouch,
  FaLightbulb,
  FaDoorOpen,
  FaFireExtinguisher,
  FaMedkit,
  FaLock,
  FaSuitcase,
  FaRestroom,
  FaBed,
  FaBan,
  FaFemale,
  FaMale,
  FaCheck,
  FaTimes,
  FaEye,
  FaFilter,
  FaChevronLeft,
  FaChevronRight,
  FaCog,
  FaInfoCircle,
} from "react-icons/fa";

export const BusWizard = () => {
  const [step, setStep] = useState(1);
  const [femaleMode, setFemaleMode] = useState(false);
  const [blockMode, setBlockMode] = useState(false);
  const [previewFilter, setPreviewFilter] = useState("ALL");
  const [showLegend, setShowLegend] = useState(true);
  const [viewMode, setViewMode] = useState("3D"); // 3D or 2D

  const [bus, setBus] = useState({
    busName: "",
    busNumber: "",
    busType: "",
    manufacturingYear: "",
    amenities: {
  wifi: {
    enabled: false,
    type: "tech",
    icon: "📶"
  },
  chargingPoint: {
    enabled: false,
    type: "tech",
    icon: "🔌"
  },
  cctv: {
    enabled: false,
    type: "safety",
    icon: "📹"
  },
  waterBottle: {
    enabled: false,
    type: "luxury",
    icon: "💧"
  },
  airConditioning: {
    enabled: false,
    type: "luxury",
    icon: "❄️"
  },
  gpsTracking: {
    enabled: false,
    type: "safety",
    icon: "📍"
  },
  recliningSeats: {
    enabled: false,
    type: "luxury",
    icon: "🛏️"
  },
  readingLight: {
    enabled: false,
    type: "utility",
    icon: "💡"
  },
  blanket: {
    enabled: false,
    type: "luxury",
    icon: "🧣"
  },
  pillow: {
    enabled: false,
    type: "luxury",
    icon: "🛋️"
  },
  emergencyExit: {
    enabled: false,
    type: "safety",
    icon: "🚪"
  },
  fireExtinguisher: {
    enabled: false,
    type: "safety",
    icon: "🧯"
  },
  firstAidKit: {
    enabled: false,
    type: "safety",
    icon: "🩹"
  },
  seatBelt: {
    enabled: false,
    type: "safety",
    icon: "🔒"
  },
  luggageRack: {
    enabled: false,
    type: "utility",
    icon: "🧳"
  },
  washroom: {
    enabled: false,
    type: "luxury",
    icon: "🚻"
  }
},
    status: "ACTIVE",
    ladiesOnly: false,
  });

  const [seatLayout, setSeatLayout] = useState({
    layoutType: "2x2",
    totalRows: 10,
    seats: [],
    rules: { allowMaleNextToFemale: false, emergencyExitRows: [] },
  });

  // Auto scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  // Generate seats dynamically
  useEffect(() => {
    const seats = [];
    const cols =
      seatLayout.layoutType === "2x2"
        ? 4
        : seatLayout.layoutType === "2x1"
        ? 3
        : 2;
    
    for (let r = 1; r <= seatLayout.totalRows; r++) {
      for (let c = 1; c <= cols; c++) {
        const isSleeper = bus.busType.includes("SLEEPER");
        const isWindowSeat = c === 1 || c === cols;
        const isAisleSeat = !isWindowSeat;
        
        seats.push({
          seatNumber: `${r}${String.fromCharCode(64 + c)}`,
          row: r,
          column: c,
          layoutType: seatLayout.layoutType,
          totalRows: seatLayout.totalRows,
          seatType: isSleeper ? "SLEEPER" : "SEATER",
          sleeperPosition: isSleeper ? (r % 2 ? "UPPER" : "LOWER") : null,
          isLadiesSeat: bus.ladiesOnly && r <= 2,
          isBlocked: false,
          isWindowSeat: isWindowSeat,
          isAisleSeat: isAisleSeat,
        });
      }
    }
    setSeatLayout((p) => ({ ...p, seats }));
  }, [
    seatLayout.layoutType,
    seatLayout.totalRows,
    bus.busType,
    bus.ladiesOnly,
  ]);

  const handleSeatClick = (index) => {
    const updated = [...seatLayout.seats];
    if (!updated[index]) return;
    
    if (femaleMode) {
      updated[index].isLadiesSeat = !updated[index].isLadiesSeat;
    } else if (blockMode) {
      updated[index].isBlocked = !updated[index].isBlocked;
    }
    
    setSeatLayout({ ...seatLayout, seats: updated });
  };

  const isBusValid =
    bus.busName && bus.busNumber && bus.busType && bus.manufacturingYear;

  const handleSubmit = async () => {
    const token = localStorage.getItem("token");
    const API = "http://localhost:3000/buses";
    try {
      const totalSeats = seatLayout.seats.length;

      // Prepare amenities for backend (only enabled ones)
      const enabledAmenities = {};
      Object.keys(bus.amenities).forEach((key) => {
        enabledAmenities[key] = bus.amenities[key].enabled;
      });

      const busRes = await fetch(`${API}/add`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          ...bus, 
          amenities: enabledAmenities, 
          totalSeats 
        }),
      });
      const busJson = await busRes.json();
      if (!busRes.ok) throw new Error(busJson.message);
      const busId = busJson.data._id;

      const seatRes = await fetch(`${API}/seat`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...seatLayout, busId }),
      });
      const seatJson = await seatRes.json();
      if (!seatRes.ok) throw new Error(seatJson.message);

      alert("Bus and seats saved successfully!");
      // Reset form
      window.location.reload();
    } catch (err) {
      alert(err.message);
    }
  };

  // Get filtered seats based on preview filter
  const getFilteredSeats = () => {
    return seatLayout.seats.filter((s) => {
      switch (previewFilter) {
        case "UPPER":
          return s.sleeperPosition === "UPPER";
        case "LOWER":
          return s.sleeperPosition === "LOWER";
        case "LADIES":
          return s.isLadiesSeat;
        case "BLOCKED":
          return s.isBlocked;
        case "WINDOW":
          return s.isWindowSeat;
        case "AISLE":
          return s.isAisleSeat;
        default:
          return true;
      }
    });
  };

  // Get seat statistics
  const getSeatStats = () => {
    const total = seatLayout.seats.length;
    const ladies = seatLayout.seats.filter((s) => s.isLadiesSeat).length;
    const blocked = seatLayout.seats.filter((s) => s.isBlocked).length;
    const available = total - blocked;
    const window = seatLayout.seats.filter((s) => s.isWindowSeat).length;
    const upper = seatLayout.seats.filter((s) => s.sleeperPosition === "UPPER").length;
    const lower = seatLayout.seats.filter((s) => s.sleeperPosition === "LOWER").length;
    
    return { total, ladies, blocked, available, window, upper, lower };
  };

  // Get enabled amenities count
  const getEnabledAmenitiesCount = () => {
    return Object.values(bus.amenities).filter((a) => a.enabled).length;
  };

  // Render seat layout
  const renderSeats = (forPreview = false) => {
    const filteredSeats = forPreview ? getFilteredSeats() : seatLayout.seats;
    const cols =
      seatLayout.layoutType === "2x2"
        ? 4
        : seatLayout.layoutType === "2x1"
        ? 3
        : 2;

    return (
      <div className="bus-container">
        {/* Driver Section */}
        <div className="driver-section">
          <div className="steering-wheel">🚗</div>
          <span>Driver</span>
        </div>

        {/* Seat Rows */}
        <div className="seats-wrapper">
          {[...Array(seatLayout.totalRows)].map((_, r) => {
            const seatsInRow = filteredSeats.filter((s) => s.row === r + 1);
            if (!seatsInRow.length && forPreview) return null;

            return (
              <div className="seat-row-container" key={r}>
                <span className="row-number">Row {r + 1}</span>
                <div className="seat-row">
                  {[...Array(cols)].map((_, c) => {
                    const seat = seatsInRow.find((s) => s.column === c + 1);
                    if (!seat) return <div key={c} className="seat-spacer"></div>;

                    const index = seatLayout.seats.findIndex(
                      (x) => x.seatNumber === seat.seatNumber
                    );

                    return (
                      <div
                        key={seat.seatNumber}
                        className={`seat-wrapper ${
                          seat.isWindowSeat ? "window-position" : "aisle-position"
                        }`}
                      >
                        {seat.isWindowSeat && (
                          <div className="window-indicator">
                            <div className="window"></div>
                          </div>
                        )}
                        <div
                          className={`seat
                            ${seat.isBlocked ? "blocked" : ""}
                            ${seat.isLadiesSeat ? "ladies" : ""}
                            ${seat.sleeperPosition === "UPPER" ? "upper-seat" : ""}
                            ${seat.sleeperPosition === "LOWER" ? "lower-seat" : ""}
                            ${seat.isWindowSeat ? "window-seat" : ""}
                            ${seat.isAisleSeat ? "aisle-seat" : ""}
                            ${viewMode === "3D" ? "seat-3d" : "seat-2d"}
                          `}
                          onClick={() => !forPreview && handleSeatClick(index)}
                          title={`Seat ${seat.seatNumber}${
                            seat.isWindowSeat ? " (Window)" : ""
                          }${seat.isLadiesSeat ? " (Ladies)" : ""}${
                            seat.isBlocked ? " (Blocked)" : ""
                          }`}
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
                          <span className="seat-number">{seat.seatNumber}</span>
                          {seat.sleeperPosition && (
                            <span className="sleeper-badge">
                              {seat.sleeperPosition === "UPPER" ? "U" : "L"}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {/* Show aisle in center for 2x2 layout */}
                {seatLayout.layoutType === "2x2" && (
                  <div className="aisle-marker">Aisle</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Back Section */}
        <div className="back-section">
          <span>Exit Door</span>
        </div>
      </div>
    );
  };

  const stats = getSeatStats();
  const amenitiesCount = getEnabledAmenitiesCount();

  return (
    <div className="wizard-wrapper">
      <div className="wizard-container">
        {/* Progress Bar */}
        <div className="progress-bar">
          <div className={`progress-step ${step >= 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`}>
            <div className="step-circle">1</div>
            <span>Bus Details</span>
          </div>
          <div className={`progress-line ${step > 1 ? "completed" : ""}`}></div>
          <div className={`progress-step ${step >= 2 ? "active" : ""} ${step > 2 ? "completed" : ""}`}>
            <div className="step-circle">2</div>
            <span>Seat Layout</span>
          </div>
          <div className={`progress-line ${step > 2 ? "completed" : ""}`}></div>
          <div className={`progress-step ${step >= 3 ? "active" : ""}`}>
            <div className="step-circle">3</div>
            <span>Preview & Confirm</span>
          </div>
        </div>

        <h2 className="wizard-title">
          {step === 1 && "Configure Bus Details"}
          {step === 2 && "Design Seat Layout"}
          {step === 3 && "Review & Confirm"}
        </h2>

        {/* STEP 1: Bus Details */}
        {step === 1 && (
          <div className="wizard-card">
            <div className="form-section">
              <h3 className="section-title">Basic Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>Bus Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Express Deluxe"
                    value={bus.busName}
                    onChange={(e) => setBus({ ...bus, busName: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Bus Number *</label>
                  <input
                    type="text"
                    placeholder="e.g., MH-12-AB-1234"
                    value={bus.busNumber}
                    onChange={(e) =>
                      setBus({ ...bus, busNumber: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Bus Type *</label>
                  <select
                    value={bus.busType}
                    onChange={(e) => setBus({ ...bus, busType: e.target.value })}
                  >
                    <option value="">Select Bus Type</option>
                    <option value="AC_SLEEPER">AC Sleeper</option>
                    <option value="NON_AC_SLEEPER">Non-AC Sleeper</option>
                    <option value="AC_SEATER">AC Seater</option>
                    <option value="SEATER">Seater</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Manufacturing Year *</label>
                  <input
                    type="number"
                    placeholder="e.g., 2023"
                    min="1990"
                    max={new Date().getFullYear() + 1}
                    value={bus.manufacturingYear}
                    onChange={(e) =>
                      setBus({ ...bus, manufacturingYear: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={bus.status}
                    onChange={(e) => setBus({ ...bus, status: e.target.value })}
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="MAINTENANCE">Maintenance</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>

                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={bus.ladiesOnly}
                      onChange={() =>
                        setBus({ ...bus, ladiesOnly: !bus.ladiesOnly })
                      }
                    />
                    <span>Ladies Only Bus</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">
                Amenities ({amenitiesCount} selected)
              </h3>
              
              {/* Group amenities by type */}
              {["tech", "luxury", "safety", "utility"].map((type) => (
                <div key={type} className="amenity-category">
                  <h4 className="category-title">
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </h4>
                  <div className="amenities-grid">
                    {Object.keys(bus.amenities)
                      .filter((key) => bus.amenities[key].type === type)
                      .map((amenityKey) => {
                        const amenity = bus.amenities[amenityKey];
                        return (
                          <label
                            key={amenityKey}
                            className={`amenity-card ${
                              amenity.enabled ? "selected" : ""
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={amenity.enabled}
                              onChange={() =>
                                setBus({
                                  ...bus,
                                  amenities: {
                                    ...bus.amenities,
                                    [amenityKey]: {
                                      ...amenity,
                                      enabled: !amenity.enabled,
                                    },
                                  },
                                })
                              }
                            />
                            <div className="amenity-content">
                              <div className="amenity-icon">{amenity.icon}</div>
                              <span className="amenity-label">
                                {amenity.label}
                              </span>
                              {amenity.enabled && (
                                <div className="check-mark">
                                  <FaCheck />
                                </div>
                              )}
                            </div>
                          </label>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Seat Layout */}
        {step === 2 && (
          <div className="wizard-card">
            <div className="layout-controls">
              <div className="control-group">
                <label>Layout Type</label>
                <select
                  value={seatLayout.layoutType}
                  onChange={(e) =>
                    setSeatLayout({ ...seatLayout, layoutType: e.target.value })
                  }
                >
                  <option value="2x2">2x2 (Standard)</option>
                  <option value="2x1">2x1 (Premium)</option>
                  <option value="1x1">1x1 (Luxury)</option>
                </select>
              </div>

              <div className="control-group">
                <label>Total Rows</label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={seatLayout.totalRows}
                  onChange={(e) =>
                    setSeatLayout({
                      ...seatLayout,
                      totalRows: Math.max(1, Number(e.target.value)),
                    })
                  }
                />
              </div>

              <div className="control-group">
                <label>View Mode</label>
                <div className="view-toggle">
                  <button
                    className={viewMode === "3D" ? "active" : ""}
                    onClick={() => setViewMode("3D")}
                  >
                    3D View
                  </button>
                  <button
                    className={viewMode === "2D" ? "active" : ""}
                    onClick={() => setViewMode("2D")}
                  >
                    2D View
                  </button>
                </div>
              </div>
            </div>

            <div className="editing-modes">
              <button
                className={`mode-btn ${!femaleMode && !blockMode ? "active" : ""}`}
                onClick={() => {
                  setFemaleMode(false);
                  setBlockMode(false);
                }}
              >
                <FaCog /> Normal Mode
              </button>
              <button
                className={`mode-btn ${femaleMode ? "active" : ""}`}
                onClick={() => {
                  setFemaleMode(!femaleMode);
                  setBlockMode(false);
                }}
              >
                <FaFemale /> Ladies Seat Mode
              </button>
              <button
                className={`mode-btn ${blockMode ? "active" : ""}`}
                onClick={() => {
                  setBlockMode(!blockMode);
                  setFemaleMode(false);
                }}
              >
                <FaBan /> Block Seat Mode
              </button>
            </div>

            {(femaleMode || blockMode) && (
              <div className="mode-info">
                <FaInfoCircle />
                <span>
                  {femaleMode
                    ? "Click on seats to mark/unmark as ladies seats"
                    : "Click on seats to block/unblock them"}
                </span>
              </div>
            )}

            <div className="seat-stats-bar">
              <div className="stat">
                <span className="stat-label">Total:</span>
                <span className="stat-value">{stats.total}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Available:</span>
                <span className="stat-value success">{stats.available}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Ladies:</span>
                <span className="stat-value pink">{stats.ladies}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Blocked:</span>
                <span className="stat-value danger">{stats.blocked}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Window:</span>
                <span className="stat-value info">{stats.window}</span>
              </div>
            </div>

            {showLegend && (
              <div className="seat-legend">
                <div className="legend-item">
                  <div className="legend-box available"></div>
                  <span>Available</span>
                </div>
                <div className="legend-item">
                  <div className="legend-box ladies"></div>
                  <span>Ladies</span>
                </div>
                <div className="legend-item">
                  <div className="legend-box blocked"></div>
                  <span>Blocked</span>
                </div>
                <div className="legend-item">
                  <div className="legend-box window"></div>
                  <span>Window</span>
                </div>
                {bus.busType.includes("SLEEPER") && (
                  <>
                    <div className="legend-item">
                      <div className="legend-box upper"></div>
                      <span>Upper</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-box lower"></div>
                      <span>Lower</span>
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="seat-layout-container">{renderSeats()}</div>
          </div>
        )}

        {/* STEP 3: Preview */}
        {step === 3 && (
          <div className="wizard-card preview-card">
            <div className="preview-header">
              <h3>Bus Configuration Summary</h3>
              <button
                className="toggle-legend-btn"
                onClick={() => setShowLegend(!showLegend)}
              >
                <FaEye /> {showLegend ? "Hide" : "Show"} Legend
              </button>
            </div>

            {/* Bus Details Summary */}
            <div className="summary-grid">
              <div className="summary-card">
                <h4>Bus Information</h4>
                <div className="summary-details">
                  <div className="detail-row">
                    <span className="label">Name:</span>
                    <span className="value">{bus.busName}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Number:</span>
                    <span className="value">{bus.busNumber}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Type:</span>
                    <span className="value">{bus.busType.replace("_", " ")}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Year:</span>
                    <span className="value">{bus.manufacturingYear}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Status:</span>
                    <span className={`value status-${bus.status.toLowerCase()}`}>
                      {bus.status}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Ladies Only:</span>
                    <span className="value">
                      {bus.ladiesOnly ? "Yes" : "No"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="summary-card">
                <h4>Seat Statistics</h4>
                <div className="stats-grid">
                  <div className="stat-box">
                    <div className="stat-number">{stats.total}</div>
                    <div className="stat-label">Total Seats</div>
                  </div>
                  <div className="stat-box success">
                    <div className="stat-number">{stats.available}</div>
                    <div className="stat-label">Available</div>
                  </div>
                  <div className="stat-box pink">
                    <div className="stat-number">{stats.ladies}</div>
                    <div className="stat-label">Ladies</div>
                  </div>
                  <div className="stat-box danger">
                    <div className="stat-number">{stats.blocked}</div>
                    <div className="stat-label">Blocked</div>
                  </div>
                  <div className="stat-box info">
                    <div className="stat-number">{stats.window}</div>
                    <div className="stat-label">Window</div>
                  </div>
                  <div className="stat-box">
                    <div className="stat-number">
                      {seatLayout.layoutType.toUpperCase()}
                    </div>
                    <div className="stat-label">Layout</div>
                  </div>
                </div>
              </div>

              <div className="summary-card amenities-summary">
                <h4>Amenities ({amenitiesCount})</h4>
                <div className="amenities-list">
                  {Object.entries(bus.amenities)
                    .filter(([_, amenity]) => amenity.enabled)
                    .map(([key, amenity]) => (
                      <div key={key} className="amenity-badge">
                        <span className="amenity-icon">{amenity.icon}</span>
                        <span>{amenity.label}</span>
                      </div>
                    ))}
                  {amenitiesCount === 0 && (
                    <p className="no-amenities">No amenities selected</p>
                  )}
                </div>
              </div>
            </div>

            {/* Filter Controls */}
            <div className="preview-filters">
              <h4>
                <FaFilter /> Filter Seats
              </h4>
              <div className="filter-buttons">
                <button
                  className={previewFilter === "ALL" ? "active" : ""}
                  onClick={() => setPreviewFilter("ALL")}
                >
                  All Seats
                </button>
                <button
                  className={previewFilter === "LADIES" ? "active" : ""}
                  onClick={() => setPreviewFilter("LADIES")}
                >
                  Ladies ({stats.ladies})
                </button>
                <button
                  className={previewFilter === "BLOCKED" ? "active" : ""}
                  onClick={() => setPreviewFilter("BLOCKED")}
                >
                  Blocked ({stats.blocked})
                </button>
                <button
                  className={previewFilter === "WINDOW" ? "active" : ""}
                  onClick={() => setPreviewFilter("WINDOW")}
                >
                  Window ({stats.window})
                </button>
                {bus.busType.includes("SLEEPER") && (
                  <>
                    <button
                      className={previewFilter === "UPPER" ? "active" : ""}
                      onClick={() => setPreviewFilter("UPPER")}
                    >
                      Upper ({stats.upper})
                    </button>
                    <button
                      className={previewFilter === "LOWER" ? "active" : ""}
                      onClick={() => setPreviewFilter("LOWER")}
                    >
                      Lower ({stats.lower})
                    </button>
                  </>
                )}
              </div>
            </div>

            {showLegend && (
              <div className="seat-legend preview-legend">
                <div className="legend-item">
                  <div className="legend-box available"></div>
                  <span>Available</span>
                </div>
                <div className="legend-item">
                  <div className="legend-box ladies"></div>
                  <span>Ladies</span>
                </div>
                <div className="legend-item">
                  <div className="legend-box blocked"></div>
                  <span>Blocked</span>
                </div>
                <div className="legend-item">
                  <div className="legend-box window"></div>
                  <span>Window</span>
                </div>
                {bus.busType.includes("SLEEPER") && (
                  <>
                    <div className="legend-item">
                      <div className="legend-box upper"></div>
                      <span>Upper Deck</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-box lower"></div>
                      <span>Lower Deck</span>
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="seat-layout-container preview-layout">
              {renderSeats(true)}
            </div>

            {getFilteredSeats().length === 0 && previewFilter !== "ALL" && (
              <div className="no-results">
                <FaInfoCircle />
                <p>No seats match the selected filter</p>
              </div>
            )}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="wizard-nav">
          {step > 1 && (
            <button className="nav-btn back-btn" onClick={() => setStep(step - 1)}>
              <FaChevronLeft /> Back
            </button>
          )}
          {step < 3 && (
            <button
              className="nav-btn next-btn"
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && !isBusValid}
            >
              Next <FaChevronRight />
            </button>
          )}
          {step === 3 && (
            <button className="nav-btn submit-btn" onClick={handleSubmit}>
              <FaCheck /> Confirm & Submit
            </button>
          )}
        </div>

        {/* Validation Message */}
        {step === 1 && !isBusValid && (
          <div className="validation-message">
            <FaInfoCircle /> Please fill all required fields to continue
          </div>
        )}
      </div>
    </div>
  );
};