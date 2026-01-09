import React from 'react';
import { Link } from 'react-router-dom';
import './BystanderGuide.css';

const BystanderGuide = () => {
  return (
    <div className="guide-page">
      <div className="container">
        
        <header className="guide-header">
          <h1>How to Help Safely</h1>
          <p>If you see a distress signal, your reaction matters. Do not panic. Act calmly.</p>
        </header>

        {/* Section 1: The 3 Golden Rules */}
        <section className="steps-section">
          <h2>3 Steps to Intervention</h2>
          <div className="steps-grid">
            
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Observe & Verify</h3>
              <p>Look for the signal again. Check the victim's body language (fear, silence, avoiding eye contact).</p>
            </div>

            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Create a Distraction</h3>
              <p>Do not confront the abuser directly. Ask for the time, drop something, or pretend you know the victim.</p>
            </div>

            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Call for Help</h3>
              <p>Move to a safe distance and dial <Link to="/emergency">112</Link>. Give the location and description.</p>
            </div>

          </div>
        </section>

        {/* Section 2: Safe Interruptions (Practical Examples) */}
        <section className="scenarios-section">
          <h2>Safe Ways to Interrupt</h2>
          <p>Use these "excuses" to break the tension without causing aggression.</p>
          
          <div className="scenario-list">
            <div className="scenario-item">
              <span className="emoji">🕒</span>
              <strong>"Excuse me, do you have the time?"</strong>
              <p>Forces the abuser to look away and breaks their focus.</p>
            </div>
            <div className="scenario-item">
              <span className="emoji">🗺️</span>
              <strong>"Can you help me with directions?"</strong>
              <p>A natural way to engage the victim politely.</p>
            </div>
            <div className="scenario-item">
              <span className="emoji">🎒</span>
              <strong>"Hey! I think you dropped this."</strong>
              <p>Drop your own pen or keys near them to create a pause.</p>
            </div>
          </div>
        </section>

        {/* Section 3: Do's and Don'ts */}
        <section className="dos-donts-section">
          <div className="list-column do">
            <h3>✅ DO This</h3>
            <ul>
              <li>Stay calm and act normal.</li>
              <li>Keep a safe distance.</li>
              <li>Note down their appearance/clothes.</li>
              <li>Call 112 discreetly.</li>
            </ul>
          </div>

          <div className="list-column dont">
            <h3>❌ DON'T Do This</h3>
            <ul>
              <li>Do NOT shout at the abuser.</li>
              <li>Do NOT try to physically pull the victim away.</li>
              <li>Do NOT make it obvious you saw the signal.</li>
              <li>Do NOT put yourself in immediate danger.</li>
            </ul>
          </div>
        </section>

      </div>
    </div>
  );
};

export default BystanderGuide;