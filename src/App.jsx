import './App.css';
import React from 'react';
import Navbar from './components/Navbar'; 
import Hero from './components/Hero';
import About from './components/About';
import Workflow from './components/Workflow';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Livemonitoring from './Livemonitoring';

function App() {
  return (  
    <div className="app-container">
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
}

export default App;
