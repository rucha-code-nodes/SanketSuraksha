// import React from 'react';
// import { Link } from 'react-router-dom';
// import './Home.css';

// const Home = () => {
//   return (
//     <div className="home-page">
      
//       {/* 1. Hero Section: The Main Message */}
//       <section className="hero-section">
//         <div className="container hero-content">
//           <h1>Safety is a Right, Not a Privilege.</h1>
//           <p>
//             Learn to recognize the <strong>Silent Signs of Distress</strong>. 
//             Your awareness can save a life today.
//           </p>
//           <div className="hero-buttons">
//             <Link to="/gestures" className="btn btn-primary">
//               Learn Hand Gestures
//             </Link>
//             <Link to="/guide" className="btn btn-outline">
//               Bystander Guide
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* 2. Urgent Help Section (Red Accent) */}
//       <section className="urgent-banner">
//         <div className="container urgent-content">
//           <div className="urgent-text">
//             <h2>Need Immediate Help?</h2>
//             <p>If you or someone else is in danger, do not wait.</p>
//           </div>
//           <Link to="/emergency" className="btn btn-danger">
//             View Emergency Numbers
//           </Link>
//         </div>
//       </section>

//       {/* 3. Info Cards Section */}
//       <section className="info-section">
//         <div className="container">
//           <div className="info-grid">
//             <div className="info-card">
//               <h3>✋ The Signal for Help</h3>
//               <p>A simple one-handed gesture used to alert others silently without leaving a digital trace.</p>
//             </div>
//             <div className="info-card">
//               <h3>📞 112 India</h3>
//               <p>The single emergency number in India for Police, Fire, and Ambulance services.</p>
//             </div>
//             <div className="info-card">
//               <h3>👀 Be Aware</h3>
//               <p>Learn how to spot fear in body language and intervene safely without escalation.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default Home;



import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      
      {/* 1. Hero Section: Modern & Clean */}
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-badge">Public Awareness Initiative</div>
          <h1>Safety is a Right,<br />Not a Privilege.</h1>
          <p>
            Learn to recognize the <strong>Silent Signs of Distress</strong>. 
            Your awareness can save a life today without saying a word.
          </p>
          
          <div className="hero-buttons">
            <Link to="/gestures" className="btn btn-primary">
              Learn Hand Gestures
              {/* Right Arrow SVG */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
            
            <Link to="/guide" className="btn btn-outline">
              Bystander Guide
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Urgent Help Section (Floating Modern Card) */}
      <section className="urgent-wrapper">
        <div className="container">
          <div className="urgent-banner">
            <div className="urgent-icon">
              {/* Bell/Alert SVG */}
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
            </div>
            <div className="urgent-text">
              <h2>Need Immediate Help?</h2>
              <p>If you or someone else is in danger, do not wait.</p>
            </div>
            <Link to="/emergency" className="btn btn-danger">
              View Emergency Numbers
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Info Cards Section */}
      <section className="info-section">
        <div className="container">
          <div className="info-header">
            <h2>Why This Matters</h2>
            <p>Three pillars of safety every citizen should know.</p>
          </div>

          <div className="info-grid">
            
            {/* Card 1 */}
            <div className="info-card">
              <div className="icon-box blue">
                {/* Hand SVG */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"></path><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path></svg>
              </div>
              <h3>The Signal for Help</h3>
              <p>A simple one-handed gesture used to alert others silently without leaving a digital trace.</p>
            </div>

            {/* Card 2 */}
            <div className="info-card">
              <div className="icon-box red">
                {/* Phone SVG */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.05 12.05 0 0 0 .57 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.03 12.03 0 0 0 2.81.57A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <h3>112 India</h3>
              <p>The single emergency number in India for Police, Fire, and Ambulance services.</p>
            </div>

            {/* Card 3 */}
            <div className="info-card">
              <div className="icon-box purple">
                {/* Eye SVG */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </div>
              <h3>Be Aware</h3>
              <p>Learn how to spot fear in body language and intervene safely without escalation.</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;