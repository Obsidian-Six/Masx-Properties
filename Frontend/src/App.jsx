import React, { useState, useEffect } from 'react';
import Home from './components/Home';
import PropertyDetails from './components/Property';
import Gallery from './components/Gallery';
import Map from './components/Map';
import BusinessBayCommunity from './components/Business';
import Header from './components/Header';
import DubaiContactUs from './components/DubaiContactUs';
import ContactPopup from './components/ContactPopup'; // Import your popup
import FeaturedProjects from './components/FeaturedProjects';
import Footer from './components/Footer';
import AboutMasx from './components/AboutMasx';
import './App.css';

function App() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Start the 7-second timer when the component mounts
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 6000);

    // Cleanup timer if the user leaves the page before 7s
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full relative overflow-x-hidden">
      <Header /> 

      <main>
        <Home />
        <PropertyDetails />
        <AboutMasx/>
        <Gallery />
        <FeaturedProjects/>
        <Map />
        <BusinessBayCommunity/>
        <DubaiContactUs />
      </main>

      {/* Render the popup conditionally */}
      {showPopup && <ContactPopup onClose={() => setShowPopup(false)} />}
      <Footer />
    </div>
  );
}

export default App;