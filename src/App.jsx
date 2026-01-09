import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Added BrowserRouter here

// Import Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import Pages
import Home from './pages/Home';
import HandGestures from './pages/HandGestures';
import EmergencyNumbers from './pages/EmergencyNumbers';
import BystanderGuide from './pages/BystanderGuide';
import SafetyTips from './pages/SafetyTips';
import About from './pages/About';
import NotFound from './pages/NotFound';

// Import Global Styles
import './App.css'; 

function App() {
  return (
    // 1. We wrap the ENTIRE app in BrowserRouter
    <BrowserRouter>
      <div className="app-container">
        {/* Navbar stays at the top */}
        <Navbar />

        {/* This section changes based on the URL */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gestures" element={<HandGestures />} />
            <Route path="/emergency" element={<EmergencyNumbers />} />
            <Route path="/guide" element={<BystanderGuide />} />
            <Route path="/safety" element={<SafetyTips />} />
            <Route path="/about" element={<About />} />
            
            {/* Catch-all for 404 Not Found */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        {/* Footer stays at the bottom */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;