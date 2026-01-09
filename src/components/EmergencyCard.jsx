import React from 'react';
import './EmergencyCard.css';

const EmergencyCard = ({ icon, title, number, subtitle, isHighlight }) => {
  return (
    <div className={`emergency-card ${isHighlight ? 'highlight' : ''}`}>
      <div className="ec-icon">{icon}</div>
      <h3 className="ec-title">{title}</h3>
      <div className="ec-number">{number}</div>
      {subtitle && <p className="ec-subtitle">{subtitle}</p>}
      
      {/* The 'tel:' link allows mobile users to click and call */}
      <a href={`tel:${number}`} className="ec-call-btn">
        Call Now
      </a>
    </div>
  );
};

export default EmergencyCard;