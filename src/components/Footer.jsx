import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, MapPin, Phone, Mail, Globe, Clock, Globe2, Briefcase, Heart, PlayCircle, Share2 } from 'lucide-react';

const s = {
  footer: {
    background: '#0f172a',
    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
    color: '#94a3b8',
    fontFamily: "'Outfit', 'Inter', sans-serif",
    fontSize: '0.78rem',
    paddingTop: '3.5rem',
    paddingBottom: '2rem',
    paddingLeft: '2rem',
    paddingRight: '2rem',
    marginTop: '3rem',
  },
  grid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '2.5rem',
  },
  brandName: {
    fontSize: '1.35rem',
    fontWeight: 800,
    color: '#ffffff',
    letterSpacing: '-0.5px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  brandAccent: {
    color: '#f59e0b',
  },
  iconWrap: {
    width: '32px',
    height: '32px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.2)',
  },
  desc: {
    color: '#cbd5e1',
    lineHeight: 1.7,
    marginBottom: '1rem',
    fontSize: '0.76rem',
  },
  socialRow: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '0.5rem',
  },
  socialBtn: {
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    background: 'rgba(30, 41, 59, 0.8)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#cbd5e1',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textDecoration: 'none',
  },
  heading: {
    color: '#f59e0b',
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: '1.2px',
    fontSize: '0.68rem',
    marginBottom: '1rem',
  },
  linkList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  linkItem: {
    marginBottom: '0.55rem',
  },
  link: {
    color: '#94a3b8',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
    fontWeight: 500,
    transition: 'color 0.2s ease',
    fontSize: '0.76rem',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    marginBottom: '0.7rem',
    fontSize: '0.76rem',
  },
  contactIcon: {
    width: '16px',
    height: '16px',
    color: '#f59e0b',
    flexShrink: 0,
  },
  bottomBar: {
    maxWidth: '1200px',
    margin: '0 auto',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    marginTop: '2.5rem',
    paddingTop: '1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.5rem',
    fontSize: '0.7rem',
    color: '#94a3b8',
  },
};

const Footer = () => {
  return (
    <footer style={s.footer}>
      <div style={s.grid}>

        {/* Brand & Slogan */}
        <div>
          <div style={s.brandName}>
            <div style={s.iconWrap}>
              <Zap style={{ width: '18px', height: '18px', color: '#020617' }} />
            </div>
            <span>Smart<span style={s.brandAccent}>Solar</span></span>
          </div>
          <p style={s.desc}>
            Innovating the future of renewable energy through precision intelligence, real-time IoT diagnostics, and ML energy yield forecasting.
          </p>
          <div style={s.socialRow}>
            {[Globe2, Briefcase, Heart, PlayCircle, Share2].map((Icon, i) => (
              <a
                key={i}
                href="#"
                style={s.socialBtn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f59e0b';
                  e.currentTarget.style.color = '#020617';
                  e.currentTarget.style.borderColor = '#f59e0b';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(30, 41, 59, 0.8)';
                  e.currentTarget.style.color = '#64748b';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                }}
              >
                <Icon style={{ width: '15px', height: '15px' }} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={s.heading}>Quick Links</h3>
          <ul style={s.linkList}>
            {[
              { to: '/details', label: 'Use Cases & Features' },
              { to: '/details', label: 'Pricing & Plans' },
              { to: '/details', label: 'Partner With Us' },
              { to: '/login', label: 'Request Demo Access' },
              { to: '/weather-comparison', label: 'IoT Weather API Hub' },
              { to: '/analytics', label: 'Energy Analytics' },
              { to: '/details', label: 'Contact Support' },
            ].map((item, i) => (
              <li key={i} style={s.linkItem}>
                <Link
                  to={item.to}
                  style={s.link}
                  onMouseEnter={(e) => { e.target.style.color = '#ffffff'; }}
                  onMouseLeave={(e) => { e.target.style.color = '#64748b'; }}
                >
                  › {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Important Links */}
        <div>
          <h3 style={s.heading}>Important Links</h3>
          <ul style={s.linkList}>
            {[
              { href: '#privacy', label: 'Privacy Policy', isRoute: false },
              { href: '#terms', label: 'Terms of Service', isRoute: false },
              { href: '/login', label: 'Engineer Login', isRoute: true },
              { href: '#refund', label: 'Cancellation & Refund', isRoute: false },
              { href: '#faqs', label: 'Frequently Asked Questions', isRoute: false },
              { href: '/details', label: 'About Project P2', isRoute: true },
              { href: '#careers', label: 'Careers', isRoute: false },
            ].map((item, i) => (
              <li key={i} style={s.linkItem}>
                {item.isRoute ? (
                  <Link
                    to={item.href}
                    style={s.link}
                    onMouseEnter={(e) => { e.target.style.color = '#ffffff'; }}
                    onMouseLeave={(e) => { e.target.style.color = '#64748b'; }}
                  >
                    › {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    style={s.link}
                    onMouseEnter={(e) => { e.target.style.color = '#ffffff'; }}
                    onMouseLeave={(e) => { e.target.style.color = '#64748b'; }}
                  >
                    › {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 style={s.heading}>Contact Us</h3>
          <div>
            <div style={s.contactItem}>
              <MapPin style={s.contactIcon} />
              <span>Nagpur, Maharashtra, India</span>
            </div>
            <div style={s.contactItem}>
              <Phone style={s.contactIcon} />
              <span>+91 98765 43210</span>
            </div>
            <div style={s.contactItem}>
              <Mail style={s.contactIcon} />
              <span>support@smartsolar.com</span>
            </div>
            <div style={s.contactItem}>
              <Globe style={s.contactIcon} />
              <span>www.smartsolar.com</span>
            </div>
            <div style={s.contactItem}>
              <Clock style={s.contactIcon} />
              <span>Mon - Fri: 9:00 AM - 6:00 PM IST</span>
            </div>
          </div>
          <p style={{ fontSize: '0.68rem', color: '#94a3b8', marginTop: '0.8rem', fontFamily: 'monospace' }}>
            Follow us on social media for live hardware updates & support!
          </p>
        </div>

      </div>

      <div style={s.bottomBar}>
        <p>© {new Date().getFullYear()} SmartSolar Diagnostics (Project P2 - Team Surya). All rights reserved.</p>
        <p style={{ fontFamily: 'monospace' }}>IEC 61724 Certified Diagnostic Engine</p>
      </div>
    </footer>
  );
};

export default Footer;
