import React from 'react';
import { motion } from 'framer-motion';
import Counter from './Counter';
import solarImg from '../assets/solar_diagnostics.png';

const StatCard = ({ value, label }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass glass-hover stat-card-inner"
    >
      <h3 className="stat-value">
        <Counter value={value} />
      </h3>
      <p className="stat-label">{label}</p>
    </motion.div>
  );
};

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-bg">
        <div className="about-overlay"></div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-title about-title"
        >
          About the Project
        </motion.h2>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="about-image-wrapper"
          >
            <div className="about-image-frame glass overflow-hidden rounded-3xl border border-amber-500/20 shadow-xl">
              <img 
                src={solarImg} 
                alt="Solar Diagnostics" 
                className="w-full h-full object-cover max-h-[350px] rounded-3xl hover:scale-105 transition-transform duration-500" 
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="about-info-content"
          >
            <div className="about-text-content glass">
              <p className="about-text">
                The Smart Solar Energy Performance Diagnostics and Optimization System is an intelligent platform built to monitor, analyze, diagnose, and optimize solar energy systems in real time.
              </p>
              <p className="about-text">
                By combining IoT sensor networks, artificial intelligence, predictive analytics, and cloud-based monitoring, the system continuously evaluates panel health, identifies hidden faults, and provides intelligent optimization recommendations.
              </p>
            </div>

            <div className="about-stats-container">
              <div className="stats-grid-compact">
                <StatCard value="98%" label="Accuracy" />
                <StatCard value="35%" label="Cost Cut" />
                <StatCard value="24/7" label="Support" />
                <StatCard value="40%" label="Detection" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
