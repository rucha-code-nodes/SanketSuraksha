import React from 'react';
import { Link } from 'react-router-dom';
import './SafetyTips.css';

const SafetyTips = () => {
  return (
    <div className="safety-tips-page">
      <div className="container">
        
        <header className="safety-header">
          <h1>If You Are In Danger</h1>
          <p>Your safety is the priority. Trust your instincts.</p>
        </header>

        <div className="tips-content">
          
          {/* Tip 1: Trust Instincts */}
          <section className="tip-card">
            <div className="tip-icon">🧠</div>
            <div className="tip-text">
              <h3>Trust Your Gut</h3>
              <p>
                If something feels wrong, it probably is. You do not need "proof" to feel unsafe. 
                Leave the situation if you can.
              </p>
            </div>
          </section>

          {/* Tip 2: Use Gestures */}
          <section className="tip-card">
            <div className="tip-icon">✋</div>
            <div className="tip-text">
              <h3>Use Silent Signals</h3>
              <p>
                If you cannot speak freely, use the <Link to="/gestures">Signal for Help</Link>. 
                Hold your hand up, tuck your thumb, and trap it with your fingers. Do this when people are nearby.
              </p>
            </div>
          </section>

          {/* Tip 3: Public Spaces */}
          <section className="tip-card">
            <div className="tip-icon">👥</div>
            <div className="tip-text">
              <h3>Move to Crowds</h3>
              <p>
                Stay in well-lit, public areas. Enter a shop, bank, or cafe. 
                Predators dislike audiences.
              </p>
            </div>
          </section>

          {/* Tip 4: Digital Safety */}
          <section className="tip-card">
            <div className="tip-icon">📱</div>
            <div className="tip-text">
              <h3>Share Your Location</h3>
              <p>
                If you have a phone, send your live location on WhatsApp to a trusted friend or family member immediately.
              </p>
            </div>
          </section>

          {/* Emergency Action */}
          <div className="safety-action">
            <p>If you can make a call safely:</p>
            <Link to="/emergency" className="btn btn-danger">
              Call Emergency Numbers
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SafetyTips;