// 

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

        {/* Section 2: Safe Interruptions (SVGs added here) */}
        <section className="scenarios-section">
          <h2>Safe Ways to Interrupt</h2>
          <p>Use these "excuses" to break the tension without causing aggression.</p>
          
          <div className="scenario-list">
            
            {/* Scenario 1: Ask for Time */}
            <div className="scenario-item">
              <div className="scenario-icon-box">
                {/* Clock SVG */}
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <strong>"Excuse me, do you have the time?"</strong>
              <p>Forces the abuser to look away and breaks their focus.</p>
            </div>

            {/* Scenario 2: Ask Directions */}
            <div className="scenario-item">
              <div className="scenario-icon-box">
                {/* Map Pin SVG */}
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <strong>"Can you help me with directions?"</strong>
              <p>A natural way to engage the victim politely.</p>
            </div>

            {/* Scenario 3: Drop Object */}
            <div className="scenario-item">
              <div className="scenario-icon-box">
                {/* Backpack/Object SVG */}
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </div>
              <strong>"Hey! I think you dropped this."</strong>
              <p>Drop your own pen or keys near them to create a pause.</p>
            </div>

          </div>
        </section>

        {/* Section 3: Do's and Don'ts */}
        <section className="dos-donts-section">
          <div className="list-column do">
            <div className="column-header">
              {/* Checkmark SVG */}
              <svg className="icon-check" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <h3>DO This</h3>
            </div>
            <ul>
              <li>Stay calm and act normal.</li>
              <li>Keep a safe distance.</li>
              <li>Note down their appearance/clothes.</li>
              <li>Call 112 discreetly.</li>
            </ul>
          </div>

          <div className="list-column dont">
             <div className="column-header">
              {/* X Icon SVG */}
              <svg className="icon-cross" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              <h3>DON'T Do This</h3>
            </div>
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