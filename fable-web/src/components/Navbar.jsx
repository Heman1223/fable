import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { colors } from '../utils/colors';

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/dashboard', icon: '◆', label: 'Dashboard' },
    { path: '/add-achievement', icon: '+', label: 'Add' },
    { path: '/achievements', icon: '☆', label: 'Achievements' },
    { path: '/profile', icon: '○', label: 'Profile' },
  ];

  return (
    <>
      {/* Desktop Top Navbar */}
      <nav style={{
        background: colors.glass,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(139, 92, 246, 0.2)',
        padding: '16px 0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        border: `1px solid ${colors.border}`,
        borderLeft: 'none',
        borderRight: 'none',
        display: 'block',
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          {/* Logo */}
          <div style={{
            fontSize: '28px',
            fontWeight: '800',
            background: colors.gradientPrimary,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em',
            cursor: 'pointer',
          }}
            onClick={() => navigate('/dashboard')}
          >
            Fable
          </div>

          {/* Desktop Nav Links */}
          <div style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
          }}>
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  color: isActive(item.path) ? colors.textPrimary : colors.textSecondary,
                  textDecoration: 'none',
                  fontWeight: isActive(item.path) ? '700' : '600',
                  padding: '10px 20px',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease',
                  background: isActive(item.path) ? colors.gradientPrimary : 'transparent',
                  boxShadow: isActive(item.path) ? '0 4px 16px rgba(139, 92, 246, 0.4)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
                onMouseEnter={(e) => {
                  if (!isActive(item.path)) {
                    e.target.style.background = 'rgba(139, 92, 246, 0.1)';
                    e.target.style.color = colors.primary;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(item.path)) {
                    e.target.style.background = 'transparent';
                    e.target.style.color = colors.textSecondary;
                  }
                }}
              >
                <span style={{ fontSize: '18px' }}>{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            ))}

            <button
              onClick={handleLogout}
              style={{
                background: 'none',
                border: `2px solid ${colors.danger}40`,
                color: colors.danger,
                fontWeight: '600',
                padding: '10px 20px',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                fontSize: '14px',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = `${colors.danger}20`;
                e.target.style.borderColor = colors.danger;
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'none';
                e.target.style.borderColor = `${colors.danger}40`;
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: colors.glass,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: `1px solid ${colors.border}`,
        padding: '12px 0',
        zIndex: 100,
        boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(139, 92, 246, 0.2)',
        display: 'none',
      }}
        className="mobile-nav"
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          maxWidth: '600px',
          margin: '0 auto',
          padding: '0 20px',
        }}>
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                color: isActive(item.path) ? colors.textPrimary : colors.textSecondary,
                textDecoration: 'none',
                padding: '8px 16px',
                borderRadius: '12px',
                background: isActive(item.path) ? colors.gradientPrimary : 'transparent',
                boxShadow: isActive(item.path) ? '0 4px 16px rgba(139, 92, 246, 0.4)' : 'none',
                transition: 'all 0.3s ease',
                position: 'relative',
              }}
            >
              <span style={{
                fontSize: '24px',
                filter: isActive(item.path) ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' : 'none',
              }}>
                {item.icon}
              </span>
              <span style={{
                fontSize: '11px',
                fontWeight: isActive(item.path) ? '700' : '600',
              }}>
                {item.label}
              </span>
              {isActive(item.path) && (
                <div style={{
                  position: 'absolute',
                  top: '-2px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '24px',
                  height: '3px',
                  background: colors.gradientPrimary,
                  borderRadius: '0 0 3px 3px',
                  boxShadow: '0 2px 8px rgba(139, 92, 246, 0.6)',
                }} />
              )}
            </Link>
          ))}
        </div>
      </nav>

      <style>{`
        /* Hide mobile nav on desktop */
        @media (min-width: 769px) {
          .mobile-nav {
            display: none !important;
          }
          .nav-label {
            display: inline;
          }
        }

        /* Show mobile nav on mobile, adjust desktop nav */
        @media (max-width: 768px) {
          nav:not(.mobile-nav) {
            padding: 12px 0;
          }
          nav:not(.mobile-nav) > div {
            padding: 0 16px;
          }
          nav:not(.mobile-nav) button,
          nav:not(.mobile-nav) a:not(:first-child) {
            display: none;
          }
          .mobile-nav {
            display: block !important;
          }
          .nav-label {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;