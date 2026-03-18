import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🦷</span>
          <span className="brand-text">
            <span className="brand-oro">Oro</span>
            <span className="brand-glee">Glee</span>
          </span>
        </Link>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className={isActive('/') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/dentists" className={isActive('/dentists') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
            Find Dentists
          </Link>
          <Link to="/track" className={isActive('/track') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
            Track Appointment
          </Link>
          {admin ? (
            <>
              <Link to="/admin" className={isActive('/admin') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
                Admin Panel
              </Link>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/admin/login" className="btn-nav-cta" onClick={() => setMenuOpen(false)}>
              Admin Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
