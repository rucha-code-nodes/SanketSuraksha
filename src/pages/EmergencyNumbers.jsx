import React from 'react';
import './EmergencyNumbers.css';

const EmergencyNumbers = () => {
  return (
    <div className="emergency-page">
      <div className="container">
        
        {/* Header */}
        <header className="emergency-header">
          <h1>Emergency Contacts (India)</h1>
          <p>Tap any number below to call immediately.</p>
        </header>

        {/* The Main "All-In-One" Number */}
        <section className="main-emergency">
          <div className="main-card">
            <h2>112</h2>
            <p>National Emergency Number</p>
            <span>(Police, Ambulance, Fire)</span>
            <a href="tel:112" className="call-btn-large">
              📞 Call 112
            </a>
          </div>
        </section>

        {/* Specific Numbers Grid */}
        <section className="numbers-grid">
          
          <div className="number-card">
            <div className="icon">👮</div>
            <h3>Police</h3>
            <div className="number">100</div>
            <a href="tel:100" className="call-btn">Call</a>
          </div>

          <div className="number-card">
            <div className="icon">🚑</div>
            <h3>Ambulance</h3>
            <div className="number">108</div>
            <a href="tel:108" className="call-btn">Call</a>
          </div>

          <div className="number-card">
            <div className="icon">🚒</div>
            <h3>Fire Brigade</h3>
            <div className="number">101</div>
            <a href="tel:101" className="call-btn">Call</a>
          </div>

          <div className="number-card highlight-card">
            <div className="icon">👩</div>
            <h3>Women's Helpline</h3>
            <div className="number">181</div>
            <p className="small-text">Domestic Abuse & Harassment</p>
            <a href="tel:181" className="call-btn">Call</a>
          </div>

        </section>

        {/* Disclaimer / Info */}
        <section className="emergency-info">
          <p>
            <strong>Note:</strong> If you are unsure which number to call, dial <strong>112</strong>. 
            It is the unified helpline for all emergencies in India.
          </p>
        </section>

      </div>
    </div>
  );
};

export default EmergencyNumbers;