import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Architecture from './components/Architecture';
import HardwareDetails from './components/HardwareDetails';
import SoftwareFeatures from './components/SoftwareFeatures';
import AlgorithmData from './components/AlgorithmData';
import ScenarioShowcase from './components/ScenarioShowcase';
import VideoShowcase from './components/VideoShowcase';

import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="min-h-screen w-full relative">
      {/* Background Layer */}
      <ParticleBackground />
      
      {/* Content Layers */}
      <div className="relative z-10 flex flex-col gap-0">
        <Hero />
        <Philosophy />
        <Architecture />
        <HardwareDetails />
        <SoftwareFeatures />
        <AlgorithmData />
        <ScenarioShowcase />
        <VideoShowcase />
  
        <Footer />
      </div>
      
      {/* Sticky Navigation (Optional minimal indicator) */}
      <div className="fixed top-8 right-8 z-50 mix-blend-exclusion pointer-events-none">
         <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center animate-spin-slow">
            <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_white]"></div>
         </div>
      </div>
    </main>
  );
};

export default App;