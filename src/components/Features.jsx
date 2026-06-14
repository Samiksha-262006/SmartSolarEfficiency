import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Cpu, TrendingUp, Bell } from 'lucide-react';
import Counter from './Counter';

const features = [
  {
    title: 'Real-Time Monitoring',
    description: 'Track voltage, current, temperature, irradiance, and power generation continuously.',
    icon: <Monitor />,
    metrics: ['24/7 Monitoring', '1000+ Sensor Readings']
  },
  {
    title: 'Fault Prediction',
    description: 'AI detects anomalies before failures occur.',
    icon: <Cpu />,
    metrics: ['95% Prediction Accuracy', '40% Faster Detection']
  },
  {
    title: 'Efficiency Optimization',
    description: 'Smart recommendations improve panel efficiency and maximize production.',
    icon: <TrendingUp />,
    metrics: ['Up to 20% Performance Gain']
  },
  {
    title: 'Maintenance Alerts',
    description: 'Instant notifications reduce downtime and maintenance costs.',
    icon: <Bell />,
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
      className="glass glass-hover feature-card-small"
    >
      <div className="feature-icon">{feature.icon}</div>
      <h3 className="feature-title">{feature.title}</h3>
      <p className="feature-description">{feature.description}</p>
      
      <div className="feature-metrics">
        {feature.metrics.map((metric, i) => (
          <div key={i} className="metric-tag">
            <span className="dot"></span>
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
        <img src="/images/features_bg.png" alt="Features BG" className="features-img" />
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
