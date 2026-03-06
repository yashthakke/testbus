import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  FaFileAlt,
  FaRedo,
  FaBus,
  FaHome,
  FaRoute,
  FaChevronDown,
  FaUsersCog,
  FaCar,
  FaPlusCircle,
  FaBuilding,
  FaChartLine,
  FaMapMarkedAlt,
  FaCog,
  FaUsers,
  FaClipboardCheck,
  FaShieldAlt,
} from "react-icons/fa";
import "../../assets/company/companyHome.css";

export const CompanyHome = () => {
  const [busMenuOpen, setBusMenuOpen] = useState(false);
  const [companyData, setCompanyData] = useState({
    ownerName: "Admin",
    companyName: "Transport Corp",
    companyType: "PRIVATE", // PRIVATE, GOVERNMENT, PARTNERSHIP
    fleetSize: 45,
    verificationStatus: "APPROVED",
    operatingCities: ["Mumbai", "Pune", "Ahmedabad"],
  });

  // Dynamic menu based on company type and fleet size
  const getMenuItems = () => {
    const baseMenu = [
      { name: "Dashboard", route: "/company", icon: <FaHome /> },
      { name: "View Trips", route: "/viewtrips", icon: <FaFileAlt /> },
      { name: "Reupload KYC", route: "/reuploaddetails", icon: <FaRedo /> },
    ];

    const busManagement = {
      name: "Bus Management",
      icon: <FaBus />,
      submenu: [
        { name: "Driver Form", route: "/driver" },
        { name: "Staff Form", route: "/staff" },
        { name: "Create Route", route: "/busroutecreate" },
      ],
    };

    const fleetMenu = [
      { name: "View Buses", route: "/companybusview", icon: <FaCar /> },
      { name: "View Routes", route: "/viewroutes", icon: <FaRoute /> },
      { name: "Driver & Staff", route: "/driverstaffview", icon: <FaUsersCog /> },
    ];

    // Add advanced features for large fleets
    if (companyData.fleetSize > 50) {
      fleetMenu.push(
        { name: "Fleet Analytics", route: "/fleet-analytics", icon: <FaChartLine /> },
        { name: "Route Optimization", route: "/route-optimize", icon: <FaMapMarkedAlt /> }
      );
    }

    // Add compliance menu for Government type
    if (companyData.companyType === "GOVERNMENT") {
      baseMenu.push({
        name: "Compliance",
        route: "/compliance",
        icon: <FaShieldAlt />,
      });
    }

    // Add partnership management for PARTNERSHIP type
    if (companyData.companyType === "PARTNERSHIP") {
      baseMenu.push({
        name: "Partners",
        route: "/partners",
        icon: <FaUsers />,
      });
    }

    return [...baseMenu, busManagement, ...fleetMenu];
  };

  // Dynamic tiles based on company type and fleet size
  const getTiles = () => {
    const baseTiles = [
      {
        title: "KYC Details",
        route: "/kycdetails",
        icon: <FaFileAlt />,
        color: "#6366f1",
        gradient: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
      },
      {
        title: "Reupload KYC",
        route: "/reuploaddetails",
        icon: <FaRedo />,
        color: "#ef4444",
        gradient: "linear-gradient(135deg, #ef4444 0%, #f97316 100%)",
      },
      {
        title: "Add Bus",
        route: "/busadd",
        icon: <FaBus />,
        color: "#3b82f6",
        gradient: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
      },
    ];

    const fleetTiles = [
      {
        title: "View Buses",
        route: "/companybusview",
        icon: <FaCar />,
        color: "#f59e0b",
        gradient: "linear-gradient(135deg, #f59e0b 0%, #facc15 100%)",
      },
      {
        title: "View Routes",
        route: "/viewroutes",
        icon: <FaRoute />,
        color: "#8b5cf6",
        gradient: "linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)",
      },
      {
        title: "Create Bus Route",
        route: "/busroutecreate",
        icon: <FaPlusCircle />,
        color: "#14b8a6",
        gradient: "linear-gradient(135deg, #14b8a6 0%, #10b981 100%)",
      },
      {
        title: "Driver & Staff",
        route: "/driverstaffview",
        icon: <FaUsersCog />,
        color: "#7c3aed",
        gradient: "linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)",
      },
    ];

    // Large fleet additions
    if (companyData.fleetSize > 50) {
      fleetTiles.push(
        {
          title: "Fleet Analytics",
          route: "/fleet-analytics",
          icon: <FaChartLine />,
          color: "#ec4899",
          gradient: "linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)",
        },
        {
          title: "Route Optimizer",
          route: "/route-optimize",
          icon: <FaMapMarkedAlt />,
          color: "#06b6d4",
          gradient: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
        }
      );
    }

    // Government specific
    if (companyData.companyType === "GOVERNMENT") {
      fleetTiles.push({
        title: "Compliance Portal",
        route: "/compliance",
        icon: <FaShieldAlt />,
        color: "#059669",
        gradient: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
      });
    }

    // Partnership specific
    if (companyData.companyType === "PARTNERSHIP") {
      fleetTiles.push({
        title: "Partner Management",
        route: "/partners",
        icon: <FaUsers />,
        color: "#7c3aed",
        gradient: "linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)",
      });
    }

    return [...baseTiles, ...fleetTiles];
  };

  // Get fleet size category
  const getFleetCategory = () => {
    if (companyData.fleetSize < 10) return { label: "Small Fleet", color: "#14b8a6" };
    if (companyData.fleetSize < 50) return { label: "Medium Fleet", color: "#3b82f6" };
    return { label: "Large Fleet", color: "#8b5cf6" };
  };

  // Get company type badge color
  const getCompanyTypeBadge = () => {
    const badges = {
      PRIVATE: { bg: "#3b82f6", label: "Private" },
      GOVERNMENT: { bg: "#059669", label: "Government" },
      PARTNERSHIP: { bg: "#7c3aed", label: "Partnership" },
    };
    return badges[companyData.companyType] || badges.PRIVATE;
  };

  const menuItems = getMenuItems();
  const tiles = getTiles();
  const fleetCategory = getFleetCategory();
  const companyBadge = getCompanyTypeBadge();

  return (
    <div className="company-layout">
      {/* Sidebar */}
      <aside className="company-sidebar">
        <div className="sidebar-header">
          <div className="company-logo">
            <FaBuilding />
          </div>
          <h2 className="sidebar-title">{companyData.companyName}</h2>
          <div className="company-badges">
            <span className="badge badge-type" style={{ background: companyBadge.bg }}>
              {companyBadge.label}
            </span>
            <span className="badge badge-fleet" style={{ background: fleetCategory.color }}>
              {fleetCategory.label}
            </span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item, i) =>
            item.submenu ? (
              <div key={i} className="sidebar-dropdown">
                <div
                  className="sidebar-link dropdown-header"
                  onClick={() => setBusMenuOpen(!busMenuOpen)}
                >
                  <span className="link-icon">{item.icon}</span>
                  <span className="link-text">{item.name}</span>
                  <FaChevronDown
                    className={`dropdown-icon ${busMenuOpen ? "open" : ""}`}
                  />
                </div>
                <div className={`submenu ${busMenuOpen ? "open" : ""}`}>
                  {item.submenu.map((sub, idx) => (
                    <NavLink
                      key={idx}
                      to={sub.route}
                      className="sidebar-sublink"
                      activeclassname="active"
                    >
                      <span className="sublink-dot"></span>
                      {sub.name}
                    </NavLink>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={i}
                to={item.route}
                className="sidebar-link"
                activeclassname="active"
              >
                <span className="link-icon">{item.icon}</span>
                <span className="link-text">{item.name}</span>
              </NavLink>
            )
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="fleet-stats">
            <div className="stat-item">
              <FaBus />
              <div>
                <span className="stat-value">{companyData.fleetSize}</span>
                <span className="stat-label">Total Buses</span>
              </div>
            </div>
            <div className="stat-item">
              <FaMapMarkedAlt />
              <div>
                <span className="stat-value">{companyData.operatingCities.length}</span>
                <span className="stat-label">Cities</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="company-main">
        <header className="main-header">
          <div className="header-content">
            <div className="header-text">
              <h1 className="header-title">
                Welcome back, <span className="highlight">{companyData.ownerName}</span>
              </h1>
              <p className="header-subtitle">
                Manage your {companyBadge.label.toLowerCase()} transport operations
              </p>
            </div>
            <div className="header-status">
              <div className={`status-badge ${companyData.verificationStatus.toLowerCase()}`}>
                <span className="status-dot"></span>
                {companyData.verificationStatus.replace("_", " ")}
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-grid">
          {tiles.map((tile, idx) => (
            <NavLink
              key={idx}
              to={tile.route}
              className="dashboard-tile"
              style={{ 
                '--tile-gradient': tile.gradient,
                '--tile-color': tile.color 
              }}
            >
              <div className="tile-background"></div>
              <div className="tile-content">
                <div className="tile-icon">{tile.icon}</div>
                <h3 className="tile-title">{tile.title}</h3>
                <div className="tile-arrow">→</div>
              </div>
            </NavLink>
          ))}
        </div>

        {/* Quick Stats Section for Large Fleets */}
        {companyData.fleetSize > 50 && (
          <section className="quick-stats">
            <h2 className="section-title">Fleet Overview</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#3b82f6' }}>
                  <FaBus />
                </div>
                <div className="stat-info">
                  <span className="stat-number">{companyData.fleetSize}</span>
                  <span className="stat-desc">Active Vehicles</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#10b981' }}>
                  <FaRoute />
                </div>
                <div className="stat-info">
                  <span className="stat-number">24</span>
                  <span className="stat-desc">Active Routes</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#f59e0b' }}>
                  <FaUsersCog />
                </div>
                <div className="stat-info">
                  <span className="stat-number">89</span>
                  <span className="stat-desc">Staff Members</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: '#8b5cf6' }}>
                  <FaChartLine />
                </div>
                <div className="stat-info">
                  <span className="stat-number">94%</span>
                  <span className="stat-desc">Fleet Efficiency</span>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default CompanyHome;