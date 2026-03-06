import React, { useState, useEffect } from "react";
import {
  FiHome,
  FiUsers,
  FiBarChart2,
  FiSettings,
  FiMenu,
  FiX,
  FiChevronDown,
  FiChevronUp,
  FiBell,
  FiSearch,
  FiUser
} from "react-icons/fi";
import { FaSignOutAlt, FaBus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../../assets/admin/adminHome.css";

const AdminHome = () => {
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [companyMenuOpen, setCompanyMenuOpen] = useState(false);

  const navigate = useNavigate();

  // Quick action cards
  const quickActions = [
    { 
      title: "Manage Companies", 
      desc: "View and manage all bus operators", 
      icon: <FiUsers />, 
      btn: "View Companies", 
      route: "/viewcomp",
      color: "#4F46E5"
    },
    { 
      title: "Bus Reports", 
      desc: "View all registered buses", 
      icon: <FiBarChart2 />, 
      btn: "View Buses", 
      route: "/adminbusview",
      color: "#10B981"
    },
    { 
      title: "Promotions", 
      desc: "Create and manage promotional offers", 
      icon: <FiSettings />, 
      btn: "Manage Promos", 
      route: "/promos",
      color: "#F59E0B"
    },
    { 
      title: "System Settings", 
      desc: "Configure admin panel settings", 
      icon: <FiSettings />, 
      btn: "Open Settings", 
      route: "/settings",
      color: "#EC4899"
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="spinner-container">
          <div className="spinner"></div>
          <p>Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            {sidebarOpen && (
              <>
                <FaBus className="logo-icon" />
                <span>BusAdmin</span>
              </>
            )}
          </div>
          <div className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <FiX /> : <FiMenu />}
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li 
              className={active === "dashboard" ? "active" : ""} 
              onClick={() => setActive("dashboard")}
            >
              <FiHome />
              {sidebarOpen && <span>Dashboard</span>}
            </li>

            {/* Companies dropdown menu */}
            <li 
              className={companyMenuOpen ? "submenu-open" : ""}
              onClick={() => setCompanyMenuOpen(!companyMenuOpen)}
            >
              <div className="menu-item">
                <FiUsers />
                {sidebarOpen && <span>Company Details</span>}
                {sidebarOpen && (
                  <span className="submenu-arrow">
                    {companyMenuOpen ? <FiChevronUp /> : <FiChevronDown />}
                  </span>
                )}
              </div>
            </li>
            {companyMenuOpen && sidebarOpen && (
              <ul className="submenu">
                <li onClick={() => navigate("/compykycs")}>
                  <span>View Bookings</span>
                </li>
                <li onClick={() => navigate("/compykycall")}>
                  <span>Audit KYC</span>
                </li>
              </ul>
            )}

            <li 
              className={active === "Details" ? "active" : ""} 
              onClick={() => { setActive("Details"); navigate("/viewalldetails"); }}
            >
              <FiBarChart2 />
              {sidebarOpen && <span>Details</span>}
            </li>

            <li 
              className={active === "promos" ? "active" : ""} 
              onClick={() => { setActive("promos"); navigate("/viewpromos"); }}
            >
              <FiBarChart2 />
              {sidebarOpen && <span>Promotions</span>}
            </li>

            <li 
              className={active === "settings" ? "active" : ""} 
              onClick={() => setActive("settings")}
            >
              <FiSettings />
              {sidebarOpen && <span>Settings</span>}
            </li>
          </ul>

          <div className="sidebar-footer">
            <li className="logout">
              <FaSignOutAlt />
              {sidebarOpen && <span>Logout</span>}
            </li>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Header */}
        <header className="main-header">
          <div className="header-left">
            <h1>Dashboard</h1>
            <p className="header-subtitle">Welcome back, Admin!</p>
          </div>
          <div className="header-right">
            <div className="search-box">
              <FiSearch />
              <input type="text" placeholder="Search..." />
            </div>
            <div className="header-icon">
              <FiBell />
              <span className="notification-badge">3</span>
            </div>
            <div className="header-profile">
              <FiUser />
            </div>
          </div>
        </header>

        {/* Quick Actions */}
        <section className="quick-actions-section">
          <h2 className="section-title">Quick Actions</h2>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <div className="action-card" key={index}>
                <div className="action-header">
                  <div className="action-icon" style={{ backgroundColor: `${action.color}15` }}>
                    <div style={{ color: action.color }}>{action.icon}</div>
                  </div>
                </div>
                <div className="action-content">
                  <h3>{action.title}</h3>
                  <p>{action.desc}</p>
                </div>
                <button 
                  className="action-btn"
                  style={{ backgroundColor: action.color }}
                  onClick={() => action.route && navigate(action.route)}
                >
                  {action.btn}
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminHome;