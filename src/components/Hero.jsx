import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg">
        <img src="/images/hero_v2.png" alt="Solar Farm" className="hero-img" />
        <div className="hero-overlay"></div>
        <div className="floating-particles">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="headline"
        >
          Intelligent Solar Performance. <br />
          <span className="text-primary-blue">Predictive Diagnostics.</span> <br />
          Maximum Energy Output.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="subheadline"
        >
          AI-powered monitoring, fault prediction, and performance optimization for modern solar energy systems.
        </motion.p>

        <div className="hero-actions">
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05, borderColor: 'var(--accent-yellow)', boxShadow: '0 0 20px var(--accent-yellow)' }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-primary"
          >
            Explore Project
          </motion.a>
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.05, borderColor: 'var(--accent-yellow)', boxShadow: '0 0 20px var(--accent-yellow)' }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-secondary"
          >
            Get Started
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
