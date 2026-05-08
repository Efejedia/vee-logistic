import React from 'react'
import Hero from './landingPage/hero';
import Services from './landingPage/services';
import Tracking from './landingPage/tracking';
import { Fleet } from './landingPage/fleet';
import { Testimonials } from './landingPage/testimony';
import MapSection from './landingPage/MapSection';
import Footer from './landingPage/footer';
export default function LandingPage() {
  // We removed the nested "const LandingPage =" line
  return (
    <div className="bg-black text-white">
      {/* Note: Navbar is handled in App.js, so we don't need it here */}
      
      <Hero />
      <Services />
      <Tracking />
      <Fleet />
      <Testimonials />
      <MapSection />
      {<Footer />}
    </div>
  );
}
