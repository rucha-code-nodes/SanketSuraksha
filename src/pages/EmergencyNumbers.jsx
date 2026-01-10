// import React from 'react';
// import './EmergencyNumbers.css';

// const EmergencyNumbers = () => {
//   return (
//     <div className="emergency-page">
//       <div className="container">
        
//         {/* Header */}
//         <header className="emergency-header">
//           <h1>Emergency Contacts (India)</h1>
//           <p>Tap any number below to call immediately.</p>
//         </header>

//         {/* The Main "All-In-One" Number */}
//         <section className="main-emergency">
//           <div className="main-card">
//             <h2>112</h2>
//             <p>National Emergency Number</p>
//             <span>(Police, Ambulance, Fire)</span>
//             <a href="tel:112" className="call-btn-large">
//               📞 Call 112
//             </a>
//           </div>
//         </section>

//         {/* Specific Numbers Grid */}
//         <section className="numbers-grid">
          
//           <div className="number-card">
//             <div className="icon">👮</div>
//             <h3>Police</h3>
//             <div className="number">100</div>
//             <a href="tel:100" className="call-btn">Call</a>
//           </div>

//           <div className="number-card">
//             <div className="icon">🚑</div>
//             <h3>Ambulance</h3>
//             <div className="number">108</div>
//             <a href="tel:108" className="call-btn">Call</a>
//           </div>

//           <div className="number-card">
//             <div className="icon">🚒</div>
//             <h3>Fire Brigade</h3>
//             <div className="number">101</div>
//             <a href="tel:101" className="call-btn">Call</a>
//           </div>

//           <div className="number-card highlight-card">
//             <div className="icon">👩</div>
//             <h3>Women's Helpline</h3>
//             <div className="number">181</div>
//             <p className="small-text">Domestic Abuse & Harassment</p>
//             <a href="tel:181" className="call-btn">Call</a>
//           </div>

//         </section>

//         {/* Disclaimer / Info */}
//         <section className="emergency-info">
//           <p>
//             <strong>Note:</strong> If you are unsure which number to call, dial <strong>112</strong>. 
//             It is the unified helpline for all emergencies in India.
//           </p>
//         </section>

//       </div>
//     </div>
//   );
// };

// export default EmergencyNumbers;


// import React from 'react';
// import './EmergencyNumbers.css';

// const EmergencyNumbers = () => {
//   return (
//     <div className="emergency-page">
//       <div className="container">
        
//         {/* Header */}
//         <header className="emergency-header">
//           <h1>Emergency Contacts (India)</h1>
//           <p>Tap any number below to call immediately.</p>
//         </header>

//         {/* The Main "All-In-One" Number */}
//         <section className="main-emergency">
//           <div className="main-card">
//             <h2>112</h2>
//             <p>National Emergency Number</p>
//             <span>(Police, Ambulance, Fire)</span>
//             <a href="tel:112" className="call-btn-large">
//               📞 Call 112
//             </a>
//           </div>
//         </section>

//         {/* Specific Numbers Grid */}
//         <section className="numbers-grid">
          
//           <div className="number-card">
//             <div className="icon">👮</div>
//             <h3>Police</h3>
//             <div className="number">100</div>
//             <a href="tel:100" className="call-btn">Call</a>
//           </div>

//           <div className="number-card">
//             <div className="icon">🚑</div>
//             <h3>Ambulance</h3>
//             <div className="number">108</div>
//             <a href="tel:108" className="call-btn">Call</a>
//           </div>

//           <div className="number-card">
//             <div className="icon">🚒</div>
//             <h3>Fire Brigade</h3>
//             <div className="number">101</div>
//             <a href="tel:101" className="call-btn">Call</a>
//           </div>

//           <div className="number-card highlight-card">
//             <div className="icon">👩</div>
//             <h3>Women's Helpline</h3>
//             <div className="number">181</div>
//             <p className="small-text">Domestic Abuse & Harassment</p>
//             <a href="tel:181" className="call-btn">Call</a>
//           </div>

//         </section>

//         {/* Disclaimer / Info */}
//         <section className="emergency-info">
//           <p>
//             <strong>Note:</strong> If you are unsure which number to call, dial <strong>112</strong>. 
//             It is the unified helpline for all emergencies in India.
//           </p>
//         </section>

//       </div>
//     </div>
//   );
// };

// export default EmergencyNumbers;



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
              {/* Phone Icon SVG */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: '10px'}}>
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              Call 112
            </a>
          </div>
        </section>

        {/* Specific Numbers Grid */}
        <section className="numbers-grid">
          
          {/* POLICE CARD */}
          <div className="number-card">
            <div className="icon" style={{ color: '#2C3E50' }}> {/* Dark Blue for Police */}
              {/* Shield/Badge SVG */}
              <svg width="50" height="50" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
              </svg>
            </div>
            <h3>Police</h3>
            <div className="number">100</div>
            <a href="tel:100" className="call-btn">Call</a>
          </div>

          {/* AMBULANCE CARD */}
          <div className="number-card">
            <div className="icon" style={{ color: '#D9534F' }}> {/* Red for Medical */}
              {/* Medical/Ambulance SVG */}
              <svg width="50" height="50" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/>
              </svg>
            </div>
            <h3>Ambulance</h3>
            <div className="number">108</div>
            <a href="tel:108" className="call-btn">Call</a>
          </div>

          {/* FIRE BRIGADE CARD */}
          <div className="number-card">
            <div className="icon" style={{ color: '#E67E22' }}> {/* Orange for Fire */}
              {/* Fire Flame SVG */}
              <svg width="50" height="50" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.43-3.22-3.22 0-1.78 1.44-3.22 3.22-3.22 1.78 0 3.22 1.44 3.22 3.22 0 1.79-1.44 3.22-3.22 3.22z"/>
              </svg>
            </div>
            <h3>Fire Brigade</h3>
            <div className="number">101</div>
            <a href="tel:101" className="call-btn">Call</a>
          </div>

          {/* WOMEN'S HELPLINE CARD */}
          <div className="number-card highlight-card">
            <div className="icon" style={{ color: '#9B59B6' }}> {/* Purple for Women */}
              {/* Woman Icon SVG */}
              <svg width="50" height="50" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L9 22h6l-.69-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7zm0-12c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
              </svg>
            </div>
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