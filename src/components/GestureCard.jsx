import React from 'react';
import './GestureCard.css';

// This component receives data (props) so it can be reused
const GestureCard = ({ title, meaning, description, usage, imageSrc }) => {
  return (
    <div className="gesture-card">
      {/* Image Container */}
      <div className="gesture-image-container">
        {/* We use a placeholder if imageSrc is missing */}
        <img 
          src={imageSrc || "https://placehold.co/400x300?text=Gesture+Image"} 
          alt={title} 
          className="gesture-img" 
        />
      </div>

      {/* Content Container */}
      <div className="gesture-content">
        <h3 className="gesture-title">{title}</h3>
        
        <div className="gesture-meaning">
          <strong>Meaning: </strong> <span>"{meaning}"</span>
        </div>

        <p className="gesture-description">{description}</p>
        
        <div className="gesture-usage">
          <strong>Commonly used when:</strong>
          <ul>
            {usage.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GestureCard;