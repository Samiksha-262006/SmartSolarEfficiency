import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '₹999',
    period: '/month',
    for: 'Residential systems',
    features: [
      'Up to 5 solar panels',
      'Basic monitoring',
      'Daily reports',
      'Email alerts',
      'Mobile dashboard'
    ],
    button: 'Get Started',
    popular: false
  },
  {
    name: 'Professional',
    price: '₹2999',
    period: '/month',
    for: 'Commercial installations',
    features: [
      'Up to 50 panels',
      'Real-time analytics',
      'Fault prediction',
      'Efficiency optimization',
      'Priority alerts',
      'Cloud storage'
    ],
    button: 'Get Started',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'Pricing',
    for: 'Industrial plants',
    features: [
      'Unlimited panels',
      'Advanced AI diagnostics',
      'Predictive maintenance',
      'Dedicated support',
      'API integration',
      'Custom reporting'
    ],
    button: 'Contact Sales',
    popular: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-bg">
        <img src="/images/pricing_bg_v2.png" alt="Pricing BG" className="pricing-img" />
        <div className="pricing-overlay"></div>
      </div>

      <div className="container">
        <div className="pricing-header">
          <h2 className="section-title pricing-title">Flexible Pricing Plans</h2>
          <p className="pricing-subtitle">Choose the right intelligent solar monitoring solution.</p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`pricing-card glass ${plan.popular ? 'popular' : ''}`}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              
              <div className="card-header">
                <span className="plan-name">{plan.name}</span>
                <div className="plan-price">
                  <span className="price-val">{plan.price}</span>
                  <span className="price-period">{plan.period}</span>
                </div>
                <p className="plan-for">{plan.for}</p>
              </div>

              <div className="card-divider"></div>

              <ul className="plan-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <Check className="check-icon" />
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`plan-button ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
              >
                {plan.button}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
