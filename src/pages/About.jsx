import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        
        <div className="about-card">
          <h1>About SanketSuraksha</h1>
          <p className="subtitle">Empowering Safety Through Awareness</p>
          
          <div className="about-content">
            <section>
              <h2>Why This Exists</h2>
              <p>
                In many dangerous situations—whether it's domestic violence, abduction, or harassment—victims often cannot scream for help. 
                <strong>SanketSuraksha</strong> was built to bridge that gap. We aim to educate the public on "Silent Signals" that can save lives.
              </p>
            </section>

            <section>
              <h2>Our Mission</h2>
              <ul>
                <li>To make the "Signal for Help" common knowledge in India.</li>
                <li>To ensure everyone knows the correct emergency numbers (112).</li>
                <li>To teach bystanders how to intervene safely without escalating danger.</li>
              </ul>
            </section>

            <section className="disclaimer">
              <h3>⚠️ Important Disclaimer</h3>
              <p>
                This website is an educational tool. We are not a law enforcement agency. 
                In a real emergency, always try to contact <strong>112</strong> or local authorities immediately.
              </p>
            </section>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;