
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NetworkBackground from './components/NetworkBackground'; // This file now contains the Earth logic

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full selection:bg-amber-500/30 scroll-smooth">
      {/* 3D Earth Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <NetworkBackground />
      </div>

      {/* Main UI Content */}
      <div className="relative z-10 flex flex-col">
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Work />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;
