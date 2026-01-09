import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        {/* 1. Logo Section */}
        <Link to="/" className="navbar-logo">
          Sanket<span style={{ color: 'var(--primary-blue)' }}>Suraksha</span>
        </Link>

        {/* 2. Mobile Menu Button (Hamburger) */}
        <div className="menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className={isMenuOpen ? "bar open" : "bar"}></span>
          <span className={isMenuOpen ? "bar open" : "bar"}></span>
          <span className={isMenuOpen ? "bar open" : "bar"}></span>
        </div>

        {/* 3. Navigation Links */}
        <ul className={isMenuOpen ? "nav-menu active" : "nav-menu"}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/gestures" className="nav-link" onClick={() => setIsMenuOpen(false)}>Hand Gestures</Link>
          </li>
          <li className="nav-item">
            <Link to="/emergency" className="nav-link emergency-link" onClick={() => setIsMenuOpen(false)}>Emergency #</Link>
          </li>
          <li className="nav-item">
            <Link to="/guide" className="nav-link" onClick={() => setIsMenuOpen(false)}>Bystander Guide</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;