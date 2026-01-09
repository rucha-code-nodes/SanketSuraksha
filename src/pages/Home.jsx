import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      
      {/* 1. Hero Section: The Main Message */}
      <section className="hero-section">
        <div className="container hero-content">
          <h1>Safety is a Right, Not a Privilege.</h1>
          <p>
            Learn to recognize the <strong>Silent Signs of Distress</strong>. 
            Your awareness can save a life today.
          </p>
          <div className="hero-buttons">
            <Link to="/gestures" className="btn btn-primary">
              Learn Hand Gestures
            </Link>
            <Link to="/guide" className="btn btn-outline">
              Bystander Guide
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Urgent Help Section (Red Accent) */}
      <section className="urgent-banner">
        <div className="container urgent-content">
          <div className="urgent-text">
            <h2>Need Immediate Help?</h2>
            <p>If you or someone else is in danger, do not wait.</p>
          </div>
          <Link to="/emergency" className="btn btn-danger">
            View Emergency Numbers
          </Link>
        </div>
      </section>

      {/* 3. Info Cards Section */}
      <section className="info-section">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <h3>✋ The Signal for Help</h3>
              <p>A simple one-handed gesture used to alert others silently without leaving a digital trace.</p>
            </div>
            <div className="info-card">
              <h3>📞 112 India</h3>
              <p>The single emergency number in India for Police, Fire, and Ambulance services.</p>
            </div>
            <div className="info-card">
              <h3>👀 Be Aware</h3>
              <p>Learn how to spot fear in body language and intervene safely without escalation.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;