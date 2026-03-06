import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Search, 
  Star, 
  Clock, 
  Shield, 
  Zap, 
  User, 
  LogOut, 
  ChevronDown, 
  Menu, 
  X, 
  Award, 
  Headphones, 
  CreditCard, 
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Gift,
  Phone,
  Mail,
  MapPinned
} from 'lucide-react';
import ProfilePhoto from '../user/ProfilePhoto';
import '../../assets/user/Homepage.css';

const Homepage = () => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showProfilePhotoModal, setShowProfilePhotoModal] = useState(false);
  const [userData, setUserData] = useState({ fullName: '', profilePhoto: '' });
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const storedFullName = localStorage.getItem('fullName') || 'Guest';
        const profileResponse = await axios.get('http://localhost:3000/users/getpic', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        const profilePhoto = profileResponse.data.profilePhoto || '';

        setUserData({
          fullName: storedFullName,
          profilePhoto,
        });
      } catch (error) {
        console.error('Error fetching profile photo:', error);
        setUserData({
          fullName: localStorage.getItem('fullName') || 'Guest',
          profilePhoto: '',
        });
      } finally {
        setLoadingUser(false);
      }
    };

    fetchUserData();
  }, []);

  const handleInputChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = () => {
    console.log('Search data:', searchData);
    alert(`Searching buses from ${searchData.from} to ${searchData.to}`);
  };

  const handleLogout = () => {
    alert('Logging out...');
    setShowProfileMenu(false);
  };

  const openProfilePhotoModal = () => {
    setShowProfilePhotoModal(true);
    setShowProfileMenu(false);
  };

  const closeProfilePhotoModal = () => {
    setShowProfilePhotoModal(false);
  };

  const popularRoutes = [
    { from: 'Mumbai', to: 'Pune', price: '₹450', duration: '3h 30m', rating: 4.5, operators: 45 },
    { from: 'Delhi', to: 'Jaipur', price: '₹600', duration: '5h 45m', rating: 4.7, operators: 52 },
    { from: 'Bangalore', to: 'Chennai', price: '₹800', duration: '7h 15m', rating: 4.6, operators: 38 },
    { from: 'Hyderabad', to: 'Vijayawada', price: '₹550', duration: '4h 30m', rating: 4.4, operators: 28 },
    { from: 'Ahmedabad', to: 'Surat', price: '₹350', duration: '4h 00m', rating: 4.8, operators: 34 },
    { from: 'Kolkata', to: 'Siliguri', price: '₹900', duration: '10h 30m', rating: 4.3, operators: 26 }
  ];

  const features = [
    { 
      icon: <Shield size={40} />, 
      title: 'Safe & Secure', 
      desc: '100% verified operators with end-to-end SSL encryption for your safety', 
      color: '#10b981' 
    },
    { 
      icon: <Zap size={40} />, 
      title: 'Instant Booking', 
      desc: 'Lightning-fast booking in just 60 seconds with instant confirmation', 
      color: '#f59e0b' 
    },
    { 
      icon: <Award size={40} />, 
      title: 'Best Prices', 
      desc: 'Guaranteed lowest fares or get 100% refund on the price difference', 
      color: '#3b82f6' 
    },
    { 
      icon: <Headphones size={40} />, 
      title: '24/7 Support', 
      desc: 'Round-the-clock customer support team ready to help you anytime', 
      color: '#8b5cf6' 
    }
  ];

  const offers = [
    { 
      code: 'FIRST50', 
      discount: '50% OFF', 
      desc: 'On your first booking with us', 
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      validity: 'Valid till 31 Jan',
      icon: <Gift size={24} />
    },
    { 
      code: 'WEEKEND', 
      discount: '₹200 OFF', 
      desc: 'Book weekend trips and save big', 
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      validity: 'Valid on Fri-Sun',
      icon: <Star size={24} />
    },
    { 
      code: 'SAVE100', 
      discount: '₹100 OFF', 
      desc: 'On all bookings above ₹500', 
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      validity: 'Valid for all users',
      icon: <Award size={24} />
    }
  ];

  const testimonials = [
    { 
      name: 'Rahul Sharma', 
      location: 'Mumbai', 
      rating: 5, 
      text: 'Excellent service! Booked my ticket in minutes. The platform is very user-friendly and secure. Highly recommended!',
      avatar: 'RS'
    },
    { 
      name: 'Priya Patel', 
      location: 'Ahmedabad', 
      rating: 5, 
      text: 'Best bus booking platform I have used. Great offers, smooth experience, and fantastic customer support.',
      avatar: 'PP'
    },
    { 
      name: 'Amit Kumar', 
      location: 'Delhi', 
      rating: 4, 
      text: 'Very reliable service with prompt customer support. Easy cancellation and refund process. Will use again!',
      avatar: 'AK'
    }
  ];

  const stats = [
    { number: '10M+', label: 'Happy Customers', icon: <Users size={32} /> },
    { number: '5000+', label: 'Bus Operators', icon: <TrendingUp size={32} /> },
    { number: '50K+', label: 'Daily Bookings', icon: <CheckCircle size={32} /> },
    { number: '4.8/5', label: 'Average Rating', icon: <Star size={32} /> }
  ];

  return (
    <div className="homepage">
      {/* HEADER */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <span className="logo-icon">🚌</span>
            <span className="logo-text">BusBook</span>
          </div>
          <nav className="nav-links">
            <a href="#home" className="nav-link">Home</a>
            <a href="#bookings" className="nav-link">My Bookings</a>
            <a href="#offers" className="nav-link">Offers</a>
            <a href="#help" className="nav-link">Help</a>
          </nav>
          <div className="profile-section">
            <div 
              className="profile-button"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <div className="profile-avatar">
                {userData.profilePhoto ? (
                  <img src={userData.profilePhoto} alt="Profile" />
                ) : (
                  <User size={20} />
                )}
              </div>
              <span className="profile-name">{userData.fullName?.trim() || 'Guest'}</span>
              <ChevronDown size={18} className={`profile-chevron ${showProfileMenu ? 'rotate' : ''}`} />
            </div>
            <div className={`profile-menu ${showProfileMenu ? 'show' : ''}`}>
              <div className="profile-menu-item" onClick={openProfilePhotoModal}>
                <User size={18} />
                <span>My Profile</span>
              </div>
              <div className="profile-menu-item">
                <CreditCard size={18} />
                <span>My Bookings</span>
              </div>
              <div className="profile-menu-item logout" onClick={handleLogout}>
                <LogOut size={18} />
                <span>Logout</span>
              </div>
            </div>
          </div>
          <button className="mobile-menu-button" onClick={() => setShowMobileMenu(!showMobileMenu)}>
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* PROFILE PHOTO MODAL */}
      {showProfilePhotoModal && (
        <div className="modal-overlay" onClick={closeProfilePhotoModal}>
          <button className="modal-close" onClick={closeProfilePhotoModal}>
            <X size={24} />
          </button>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <ProfilePhoto />
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-pattern"></div>
          <div className="hero-gradient"></div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              India's Most Trusted<br />
              <span className="highlight">Bus Booking Platform</span>
            </h1>
            <p className="hero-subtitle">
              Book your bus tickets at the best prices. Safe, secure & reliable journey guaranteed.
            </p>
            <div className="hero-badges">
              <div className="badge">
                <CheckCircle size={20} />
                <span>Verified Operators</span>
              </div>
              <div className="badge">
                <Shield size={20} />
                <span>Secure Payment</span>
              </div>
              <div className="badge">
                <Headphones size={20} />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>

          {/* SEARCH BOX */}
          <div className="search-box">
            <div className="search-header">
              <h3>Find Your Perfect Journey</h3>
            </div>
            <div className="search-grid">
              <div className="input-group">
                <label>From</label>
                <div className="input-wrapper">
                  <MapPin className="input-icon" size={20} />
                  <input
                    type="text"
                    name="from"
                    className="search-input"
                    placeholder="Enter source city"
                    value={searchData.from}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>To</label>
                <div className="input-wrapper">
                  <MapPin className="input-icon" size={20} />
                  <input
                    type="text"
                    name="to"
                    className="search-input"
                    placeholder="Enter destination"
                    value={searchData.to}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Date</label>
                <div className="input-wrapper">
                  <Calendar className="input-icon" size={20} />
                  <input
                    type="date"
                    name="date"
                    className="search-input"
                    value={searchData.date}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Passengers</label>
                <div className="input-wrapper">
                  <Users className="input-icon" size={20} />
                  <input
                    type="number"
                    name="passengers"
                    className="search-input"
                    min="1"
                    max="6"
                    value={searchData.passengers}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            <button className="search-button" onClick={handleSearch}>
              <Search size={22} />
              <span>Search Buses</span>
              <ArrowRight size={22} />
            </button>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="section-header">
          <h2 className="section-title">Why Choose BusBook?</h2>
          <p className="section-subtitle">Experience the best in class bus booking service</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card" style={{ '--feature-color': feature.color }}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
              <div className="feature-arrow">
                <ArrowRight size={20} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR ROUTES */}
      <section className="popular-routes">
        <div className="routes-container">
          <div className="section-header">
            <h2 className="section-title">Popular Routes</h2>
            <p className="section-subtitle">Most traveled destinations across India</p>
          </div>
          <div className="routes-grid">
            {popularRoutes.map((route, index) => (
              <div key={index} className="route-card">
                <div className="route-badge">Popular</div>
                <div className="route-header">
                  <div className="route-cities">
                    <span className="city">{route.from}</span>
                    <ArrowRight className="route-arrow" size={24} />
                    <span className="city">{route.to}</span>
                  </div>
                  <div className="route-price">
                    <span className="price-amount">{route.price}</span>
                    <span className="price-label">onwards</span>
                  </div>
                </div>
                <div className="route-meta">
                  <div className="route-info">
                    <Clock size={16} />
                    <span>{route.duration}</span>
                  </div>
                  <div className="route-info">
                    <Star size={16} fill="currentColor" />
                    <span>{route.rating}</span>
                  </div>
                  <div className="route-info">
                    <TrendingUp size={16} />
                    <span>{route.operators} buses</span>
                  </div>
                </div>
                <button className="route-button">
                  View Buses
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFERS */}
      <section className="offers">
        <div className="offers-container">
          <div className="section-header">
            <h2 className="section-title">Exclusive Offers</h2>
            <p className="section-subtitle">Save more on your next journey</p>
          </div>
          <div className="offers-grid">
            {offers.map((offer, index) => (
              <div key={index} className="offer-card">
                <div className="offer-header" style={{ background: offer.gradient }}>
                  <div className="offer-icon">{offer.icon}</div>
                  <div className="offer-code">{offer.code}</div>
                  <div className="offer-discount">{offer.discount}</div>
                </div>
                <div className="offer-body">
                  <p className="offer-desc">{offer.desc}</p>
                  <div className="offer-footer">
                    <span className="offer-validity">{offer.validity}</span>
                    <button className="offer-button">Use Code</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <div className="testimonials-container">
          <div className="section-header">
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">Trusted by millions of travelers across India</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />
                  ))}
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.avatar}</div>
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-location">
                      <MapPinned size={14} />
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-icon">🚌</span>
                <span className="logo-text">BusBook</span>
              </div>
              <p className="footer-tagline">
                India's most trusted bus booking platform. Travel safe, travel smart.
              </p>
              <div className="footer-contact">
                <div className="contact-item">
                  <Phone size={18} />
                  <span>1800-123-4567</span>
                </div>
                <div className="contact-item">
                  <Mail size={18} />
                  <span>support@busbook.com</span>
                </div>
              </div>
            </div>
            <div className="footer-links-grid">
              <div className="footer-section">
                <h3>Company</h3>
                <ul className="footer-links">
                  <li>About Us</li>
                  <li>Careers</li>
                  <li>Press & Media</li>
                  <li>Partner With Us</li>
                </ul>
              </div>
              <div className="footer-section">
                <h3>Support</h3>
                <ul className="footer-links">
                  <li>Help Center</li>
                  <li>Contact Us</li>
                  <li>FAQ</li>
                  <li>Cancellation</li>
                </ul>
              </div>
              <div className="footer-section">
                <h3>Legal</h3>
                <ul className="footer-links">
                  <li>Terms & Conditions</li>
                  <li>Privacy Policy</li>
                  <li>Refund Policy</li>
                  <li>Cookie Policy</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="copyright">© 2026 BusBook. All rights reserved.</p>
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                </svg>
              </a>
              <a href="#" className="social-icon" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;