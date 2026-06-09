import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Workflow from '../components/Workflow';
import Features from '../components/Features';
import Pricing from '../components/Pricing';

const Landing = () => {
  return (
    <div className="landing-page">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Workflow />
        <Features />
        <Pricing />
      </main>
    </div>
  );
};

export default Landing;
