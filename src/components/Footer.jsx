import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        
        {/* Column 1: Brand */}
        <div className="footer-col">
          <h3>SanketSuraksha</h3>
          <p>Safety is a right, not a privilege. Awareness saves lives.</p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/gestures">Hand Gestures</Link></li>
            <li><Link to="/guide">Bystander Guide</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        {/* Column 3: Emergency */}
        <div className="footer-col">
          <h4>Emergency</h4>
          <p className="emergency-highlight">Dial 112</p>
          <p>Police • Ambulance • Fire</p>
          <Link to="/emergency" className="footer-btn">View All Numbers</Link>
        </div>

      </div>
      
      <div className="footer-bottom">
        <p>© 2026 SanketSuraksha. Built for public awareness.</p>
      </div>
    </footer>
  );
};

export default Footer;