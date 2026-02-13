
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-cyan-400/30">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <BeforeAfterSlider />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
