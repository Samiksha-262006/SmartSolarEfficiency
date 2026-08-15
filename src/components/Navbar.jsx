import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Zap, LayoutDashboard, Activity, Bell, Sun, CloudSun, Layers, LogIn, LogOut, Shield, Wrench } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ns = {
  nav: {
    background: 'rgba(2, 6, 23, 0.92)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
    color: '#ffffff',
    position: 'sticky',
    top: 0,
    zIndex: 50,
    padding: '0.7rem 2rem',
    fontFamily: "'Outfit', 'Inter', sans-serif",
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    textDecoration: 'none',
    color: '#ffffff',
  },
  brandIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.25)',
  },
  brandText: {
    fontWeight: 800,
    fontSize: '0.95rem',
    letterSpacing: '-0.3px',
  },
  brandAccent: {
    color: '#f59e0b',
    fontWeight: 900,
  },
  brandSub: {
    color: '#475569',
    fontSize: '0.68rem',
    marginLeft: '0.6rem',
    fontFamily: 'monospace',
  },
  navPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    background: 'rgba(15, 23, 42, 0.8)',
    padding: '0.3rem',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.06)',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.35rem',
    padding: '0.4rem 0.8rem',
    borderRadius: '12px',
    fontSize: '0.7rem',
    fontWeight: 600,
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
  },
  navLinkActive: {
    background: '#f59e0b',
    color: '#020617',
    fontWeight: 700,
    boxShadow: '0 3px 10px rgba(245, 158, 11, 0.25)',
  },
  navLinkInactive: {
    color: '#94a3b8',
    background: 'transparent',
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'right',
  },
  userName: {
    fontSize: '0.73rem',
    fontWeight: 700,
    color: '#e2e8f0',
  },
  userRole: {
    fontSize: '0.6rem',
    color: '#f59e0b',
    fontFamily: 'monospace',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    background: 'rgba(15, 23, 42, 0.8)',
    color: '#94a3b8',
    padding: '0.45rem 0.85rem',
    borderRadius: '12px',
    fontSize: '0.7rem',
    fontWeight: 700,
    border: '1px solid rgba(255, 255, 255, 0.06)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontFamily: "'Outfit', sans-serif",
  },
  demoBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    background: 'rgba(245, 158, 11, 0.08)',
    color: '#f59e0b',
    padding: '0.45rem 0.85rem',
    borderRadius: '12px',
    fontSize: '0.7rem',
    fontWeight: 700,
    border: '1px solid rgba(245, 158, 11, 0.2)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontFamily: "'Outfit', sans-serif",
  },
  signInBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    color: '#020617',
    padding: '0.5rem 1rem',
    borderRadius: '12px',
    fontSize: '0.72rem',
    fontWeight: 800,
    border: 'none',
    textDecoration: 'none',
    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.2)',
    transition: 'all 0.2s ease',
    fontFamily: "'Outfit', sans-serif",
  },
};

const iconStyle = { width: '14px', height: '14px' };

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout, quickDemoLogin, isTechOrAdmin } = useAuth();

  const navItems = [
    { label: "Dashboard", path: "/dashboard", icon: <LayoutDashboard style={iconStyle} /> },
    ...(isTechOrAdmin ? [{ label: "Technician Portal", path: "/technician-panel", icon: <Wrench style={iconStyle} /> }] : []),
    { label: "Analytics", path: "/analytics", icon: <Activity style={iconStyle} /> },
    { label: "IoT vs Weather", path: "/weather-comparison", icon: <CloudSun style={iconStyle} /> },
    { label: "Live Feed", path: "/live-monitoring", icon: <Sun style={iconStyle} /> },
    { label: "Fault Console", path: "/alerts", icon: <Bell style={iconStyle} /> },
    { label: "Use Cases", path: "/details", icon: <Layers style={iconStyle} /> },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav style={ns.nav}>
      <div style={ns.container}>

        {/* Brand Logo */}
        <Link to="/dashboard" style={ns.brandLink}>
          <div style={ns.brandIcon}>
            <Zap style={{ width: '20px', height: '20px', color: '#020617', strokeWidth: 2.5 }} />
          </div>
          <div>
            <span style={ns.brandText}>
              SURYA <span style={ns.brandAccent}>P2</span>
            </span>
            <span style={ns.brandSub}>Smart Diagnostics</span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <div style={ns.navPill}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  ...ns.navLink,
                  ...(isActive ? ns.navLinkActive : ns.navLinkInactive),
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.background = 'rgba(30, 41, 59, 0.8)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = '#94a3b8';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Auth */}
        <div style={ns.rightSection}>
          {currentUser ? (
            <>
              <div style={ns.userInfo}>
                <span style={ns.userName}>{currentUser.displayName}</span>
                <span style={ns.userRole}>{currentUser.role || "Solar Operator"}</span>
              </div>
              <button
                onClick={handleLogout}
                style={ns.logoutBtn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(244, 63, 94, 0.1)';
                  e.currentTarget.style.color = '#fb7185';
                  e.currentTarget.style.borderColor = 'rgba(244, 63, 94, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(15, 23, 42, 0.8)';
                  e.currentTarget.style.color = '#94a3b8';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                }}
              >
                <LogOut style={{ width: '13px', height: '13px' }} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate('/login')}
                style={ns.demoBtn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(245, 158, 11, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(245, 158, 11, 0.08)';
                }}
              >
                <Shield style={{ width: '13px', height: '13px' }} />
                <span>Demo</span>
              </button>
              <Link to="/login" style={ns.signInBtn}>
                <LogIn style={{ width: '14px', height: '14px', strokeWidth: 2.5 }} />
                <span>Sign In</span>
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
}
