import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';
import Workflow from '../components/Workflow';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';
import { LayoutDashboard, Zap, ArrowRight } from 'lucide-react';

export default function Landing() {
  return (
    <div className="landing-page relative">
      
      {/* Top Enterprise Quick-Launch Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 px-4 py-2 text-xs font-black text-center flex items-center justify-center space-x-2 shadow-md relative z-50">
        <Zap className="w-4 h-4 stroke-[2.5] animate-bounce" />
        <span>Project P2 Live: Smart Solar Energy Performance Diagnostics & Diagnostic Console</span>
        <Link 
          to="/dashboard" 
          className="ml-2 underline hover:text-slate-900 font-extrabold flex items-center gap-1"
        >
          Launch Enterprise Live Dashboard <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <main>
        <Hero />
        
        {/* Quick Launch CTA Banner */}
        <div className="container my-6">
          <div className="glass p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest">
                Team Surya • Realtime IoT System
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">
                Monitor Live Solar Telemetry & AI Model Insights
              </h2>
              <p className="text-slate-300 text-sm mt-1">
                Realtime RTDB stream, IEC 61724 PR %, soiling detection, and INR revenue loss calculations.
              </p>
            </div>
            <Link
              to="/dashboard"
              className="btn btn-primary font-bold text-sm whitespace-nowrap shadow-xl"
            >
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Open Live Operational Dashboard
            </Link>
          </div>
        </div>

        <About />
        <Workflow />
        <Features />
        <Pricing />
      </main>

      <Footer />
    </div>
  );
}
