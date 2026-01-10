


// import React from 'react';
// import './About.css';

// const About = () => {
//   return (
//     <div className="about-page">
      
//       {/* 1. HERO SECTION */}
//       <section className="about-hero">
//         <div className="container">
//           <h1>About SanketSuraksha</h1>
//           <p className="hero-subtitle">Empowering Safety Through Awareness</p>
//           <div className="hero-line"></div>
//         </div>
//       </section>

//       {/* 2. "THE WHY" SECTION */}
//       <section className="why-section">
//         <div className="container why-container">
//           <div className="why-icon">
//             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
//           </div>
//           <div className="why-content">
//             <h2>Why This Exists</h2>
//             <p>
//               In many dangerous situations—whether it's domestic violence, abduction, or harassment—victims often <strong>cannot scream for help</strong>.
//             </p>
//             <p>
//               <strong>SanketSuraksha</strong> bridges that gap. We educate the public on "Silent Signals" that save lives without leaving a digital trace.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* 3. MISSION SECTION */}
//       <section className="mission-section">
//         <div className="container">
//           <div className="section-header">
//             <h2>Our Mission</h2>
//             <p>We are dedicated to three core goals for public safety.</p>
//           </div>
          
//           <div className="mission-grid">
            
//             {/* Card 1: Awareness */}
//             <div className="mission-card">
//               <div className="card-icon">
//                 <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"></path><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path></svg>
//               </div>
//               <h3>Awareness</h3>
//               <p>Make the <strong>"Signal for Help"</strong> common knowledge across India.</p>
//             </div>

//             {/* Card 2: Connection */}
//             <div className="mission-card">
//               <div className="card-icon">
//                 <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.05 12.05 0 0 0 .57 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.03 12.03 0 0 0 2.81.57A2 2 0 0 1 22 16.92z"></path></svg>
//               </div>
//               <h3>Connection</h3>
//               <p>Ensure every citizen knows the correct <strong>Emergency (112)</strong> numbers.</p>
//             </div>

//             {/* Card 3: Action */}
//             <div className="mission-card">
//               <div className="card-icon">
//                 <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
//               </div>
//               <h3>Action</h3>
//               <p>Teach bystanders how to <strong>intervene safely</strong> without escalating danger.</p>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* 4. DISCLAIMER */}
//       <section className="disclaimer-section">
//         <div className="container">
//           <div className="disclaimer-badge">
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
//             <strong>Disclaimer</strong>
//           </div>
//           <p>
//             We are an educational tool, not a law enforcement agency. <br/>
//             In a real emergency, always dial <strong>112</strong> immediately.
//           </p>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default About;

import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      
      {/* 1. HERO SECTION */}
      <section className="about-hero">
        <div className="container">
          {/* UPDATED HEADER: "About" (Blue), "Sanket" (Black), "Suraksha" (Blue) */}
          <h1>
            <span className="highlight-blue">About</span> Sanket<span className="highlight-blue">Suraksha</span>
          </h1>
          
          <p className="hero-subtitle">Empowering Safety Through Awareness</p>
          <div className="hero-line"></div>
        </div>
      </section>

      {/* 2. "THE WHY" SECTION */}
      <section className="why-section">
        <div className="container why-container">
          <div className="why-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
          </div>
          <div className="why-content">
            <h2>Why This Exists</h2>
            <p>
              In many dangerous situations—whether it's domestic violence, abduction, or harassment—victims often <strong>cannot scream for help</strong>.
            </p>
            <p>
              <strong>SanketSuraksha</strong> bridges that gap. We educate the public on "Silent Signals" that save lives without leaving a digital trace.
            </p>
          </div>
        </div>
      </section>

      {/* 3. MISSION SECTION */}
      <section className="mission-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Mission</h2>
            <p>We are dedicated to three core goals for public safety.</p>
          </div>
          
          <div className="mission-grid">
            
            {/* Card 1: Awareness */}
            <div className="mission-card">
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"></path><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path></svg>
              </div>
              <h3>Awareness</h3>
              <p>Make the <strong>"Signal for Help"</strong> common knowledge across India.</p>
            </div>

            {/* Card 2: Connection */}
            <div className="mission-card">
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.05 12.05 0 0 0 .57 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.03 12.03 0 0 0 2.81.57A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <h3>Connection</h3>
              <p>Ensure every citizen knows the correct <strong>Emergency (112)</strong> numbers.</p>
            </div>

            {/* Card 3: Action */}
            <div className="mission-card">
              <div className="card-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <h3>Action</h3>
              <p>Teach bystanders how to <strong>intervene safely</strong> without escalating danger.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. DISCLAIMER */}
      <section className="disclaimer-section">
        <div className="container">
          <div className="disclaimer-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            <strong>Disclaimer</strong>
          </div>
          <p>
            We are an educational tool, not a law enforcement agency. <br/>
            In a real emergency, always dial <strong>112</strong> immediately.
          </p>
        </div>
      </section>

    </div>
  );
};

export default About;