import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PanelTop, Settings, Activity, ShieldAlert, Zap, ChevronRight } from 'lucide-react';

const steps = [
  {
    id: 'panels',
    title: 'Solar Panels',
    icon: <PanelTop />,
    description: 'Advanced photovoltaic modules engineered for maximum conversion efficiency under various conditions.',
    details: [
      'High-efficiency monocrystalline cells',
      'Anti-reflective coating for maximum absorption',
      'Real-time power generation tracking',
      'Performance degradation monitoring'
    ]
  },
  {
    id: 'sensors',
    title: 'Precision Sensors',
    icon: <Settings />,
    description: 'A comprehensive sensor network capturing critical environmental and electrical parameters.',
    details: [
      'High-precision pyranometers for irradiance',
      'Multi-point temperature monitoring',
      'Precision current and voltage transducers',
      'Atmospheric pressure and humidity tracking'
    ]
  },
  {
    id: 'analysis',
    title: 'AI Diagnostics',
    icon: <Activity />,
    description: 'Cloud-based neural networks processing big data to extract actionable performance insights.',
    details: [
      'Deep learning for pattern recognition',
      'Historical performance baseline comparison',
      'Dynamic efficiency loss calculation',
      'Weather-integrated yield forecasting'
    ]
  },
  {
    id: 'fault',
    title: 'Intelligent Fault Detection',
    icon: <ShieldAlert />,
    description: 'Proactive monitoring system that identifies and localizes faults before they impact production.',
    details: [
      'Real-time hotspot and shading detection',
      'Bypass diode and wiring failure alerts',
      'PID and micro-crack identification',
      'Automated service ticket generation'
    ]
  },
  {
    id: 'optimization',
    title: 'Smart Optimization',
    icon: <Zap />,
    description: 'Autonomous control systems that dynamically adjust parameters to ensure peak operational efficiency.',
    details: [
      'Dynamic inverter parameter tuning',
      'Intelligent cleaning schedule suggestions',
      'Shade mitigation via string optimization',
      'Grid-interactive energy management'
    ]
  }
];

const Workflow = () => {
  const [activeStep, setActiveStep] = useState(steps[0]);

  return (
    <section id="workflow" className="workflow-section">
      <div className="workflow-bg">
        <img src="/images/workflow_v4.png" alt="Workflow BG" className="workflow-img" />
        <div className="workflow-overlay"></div>
      </div>

      <div className="container">
        <h2 className="section-title workflow-title">How Our System Works</h2>

        <div className="workflow-layout">
          <div className="workflow-steps">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <motion.div 
                  whileHover={{ x: 10 }}
                  className={`workflow-card glass ${activeStep.id === step.id ? 'active' : ''}`}
                  onClick={() => setActiveStep(step)}
                >
                  <div className={`icon-container ${activeStep.id === step.id ? 'active' : ''}`}>
                    {step.icon}
                  </div>
                  <span className="step-title">{step.title}</span>
                  <ChevronRight className={`chevron ${activeStep.id === step.id ? 'visible' : ''}`} />
                </motion.div>
                {index < steps.length - 1 && (
                  <div className="arrow-container">
                    <motion.div 
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="arrow"
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="info-panel-container">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeStep.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="info-panel glass"
              >
                <div className="panel-icon">{activeStep.icon}</div>
                <h3 className="panel-title">{activeStep.title}</h3>
                <p className="panel-description">{activeStep.description}</p>
                <div className="panel-divider"></div>
                <ul className="panel-details">
                  {activeStep.details.map((detail, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + (i * 0.1) }}
                    >
                      <ChevronRight className="detail-icon" />
                      {detail}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
