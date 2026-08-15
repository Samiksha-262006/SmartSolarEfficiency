import React from 'react';
import { motion } from 'framer-motion';
import Counter from './Counter';
import imgRealtime from '../assets/feature_realtime.png';
import imgFault from '../assets/feature_fault.png';
import imgEfficiency from '../assets/feature_efficiency.png';
import imgAlerts from '../assets/feature_alerts.png';

const features = [
  {
    title: 'Real-Time Monitoring',
    description: 'Track voltage, current, temperature, irradiance, and power generation continuously.',
    image: imgRealtime,
    metrics: ['24/7 Monitoring', '1000+ Sensor Readings']
  },
  {
    title: 'Fault Prediction',
    description: 'AI detects anomalies before failures occur.',
    image: imgFault,
    metrics: ['95% Prediction Accuracy', '40% Faster Detection']
  },
  {
    title: 'Efficiency Optimization',
    description: 'Smart recommendations improve panel efficiency and maximize production.',
    image: imgEfficiency,
    metrics: ['Up to 20% Performance Gain']
  },
  {
    title: 'Maintenance Alerts',
    description: 'Instant notifications reduce downtime and maintenance costs.',
    image: imgAlerts,
    metrics: ['35% Cost Reduction']
  }
];

const FeatureCard = ({ feature, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10, scale: 1.02 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass glass-hover feature-card-small flex flex-col items-center text-center p-6"
    >
      <div className="feature-icon-wrapper mb-4 p-2 rounded-2xl bg-amber-500/10 border border-amber-500/20 shadow-inner">
        <img 
          src={feature.image} 
          alt={feature.title} 
          className="w-20 h-20 object-contain mix-blend-screen drop-shadow-[0_0_15px_rgba(245,158,11,0.5)] hover:scale-110 transition-transform duration-300"
        />
      </div>
      <h3 className="feature-title text-xl font-bold text-white mb-2">{feature.title}</h3>
      <p className="feature-description text-slate-300 text-sm mb-4 leading-relaxed">{feature.description}</p>
      
      <div className="feature-metrics mt-auto w-full space-y-1.5">
        {feature.metrics.map((metric, i) => (
          <div key={i} className="metric-tag text-xs font-semibold text-amber-300 bg-amber-500/10 py-1 px-3 rounded-full border border-amber-500/20 inline-block m-1">
            <span className="dot inline-block w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5"></span>
            {metric}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const Features = () => {
  return (
    <section id="features" className="features-section">
      <div className="features-bg">
        <div className="features-overlay"></div>
      </div>

      <div className="container">
        <h2 className="section-title features-title">Core Intelligent Features</h2>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
