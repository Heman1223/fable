import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSidebar } from '../context/SidebarContext';
import { colors } from '../utils/colors';

const Sidebar = () => {
    const { isExpanded, toggle } = useSidebar();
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
        { path: '/add-fable', icon: '+', label: 'Add Fable' },
        { path: '/fables', icon: '☆', label: 'My Fables' },
        { path: '/badges', icon: '◈', label: 'Badges' },
        { path: '/recommendations', icon: '◎', label: 'Discover' },
        { path: '/profile', icon: '○', label: 'Profile' },
    ];


    const sidebarWidth = isExpanded ? '240px' : '72px';

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: sidebarWidth,
                    background: colors.glass,
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRight: `1px solid ${colors.border}`,
                    boxShadow: '4px 0 20px rgba(0, 0, 0, 0.3)',
                    zIndex: 100,
                    transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                }}
                className="sidebar-desktop"
            >
                {/* Logo & Toggle */}
                <div style={{
                    padding: isExpanded ? '24px 20px' : '24px 16px',
                    borderBottom: `1px solid ${colors.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isExpanded ? 'space-between' : 'center',
                    minHeight: '80px',
                }}>
                    {isExpanded && (
                        <div
                            style={{
                                fontSize: '24px',
                                fontWeight: '800',
                                background: colors.gradientPrimary,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                            }}
                            onClick={() => navigate('/dashboard')}
                        >
                            Fable
                        </div>
                    )}

                    <button
                        onClick={toggle}
                        style={{
                            background: 'rgba(139, 92, 246, 0.1)',
                            border: `1px solid ${colors.border}`,
                            borderRadius: '10px',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: colors.textSecondary,
                            fontSize: '16px',
                            transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(139, 92, 246, 0.2)';
                            e.target.style.borderColor = colors.primary;
                            e.target.style.color = colors.textPrimary;
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(139, 92, 246, 0.1)';
                            e.target.style.borderColor = colors.border;
                            e.target.style.color = colors.textSecondary;
                        }}
                        title={isExpanded ? 'Collapse' : 'Expand'}
                    >
                        {isExpanded ? '◂' : '▸'}
                    </button>
                </div>

                {/* Nav Links */}
                <nav style={{
                    flex: 1,
                    padding: '16px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                }}>
                    {navItems.map(item => (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '14px',
                                padding: isExpanded ? '14px 16px' : '14px',
                                borderRadius: '12px',
                                textDecoration: 'none',
                                color: isActive(item.path) ? colors.textPrimary : colors.textSecondary,
                                background: isActive(item.path) ? colors.gradientPrimary : 'transparent',
                                boxShadow: isActive(item.path) ? '0 4px 16px rgba(139, 92, 246, 0.4)' : 'none',
                                fontWeight: isActive(item.path) ? '700' : '600',
                                transition: 'all 0.2s ease',
                                justifyContent: isExpanded ? 'flex-start' : 'center',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive(item.path)) {
                                    e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                                    e.currentTarget.style.color = colors.primary;
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive(item.path)) {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.color = colors.textSecondary;
                                }
                            }}
                            title={!isExpanded ? item.label : undefined}
                        >
                            <span style={{
                                fontSize: '20px',
                                minWidth: '24px',
                                textAlign: 'center',
                                filter: isActive(item.path) ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' : 'none',
                            }}>
                                {item.icon}
                            </span>
                            {isExpanded && (
                                <span style={{ fontSize: '14px' }}>{item.label}</span>
                            )}
                        </Link>
                    ))}
                </nav>

                {/* Logout Button */}
                <div style={{
                    padding: '16px 12px',
                    borderTop: `1px solid ${colors.border}`,
                }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: isExpanded ? 'flex-start' : 'center',
                            gap: '14px',
                            padding: isExpanded ? '14px 16px' : '14px',
                            borderRadius: '12px',
                            background: 'transparent',
                            border: `1px solid ${colors.danger}40`,
                            color: colors.danger,
                            fontWeight: '600',
                            fontSize: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            whiteSpace: 'nowrap',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = `${colors.danger}15`;
                            e.currentTarget.style.borderColor = colors.danger;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.borderColor = `${colors.danger}40`;
                        }}
                        title={!isExpanded ? 'Logout' : undefined}
                    >
                        <span style={{ fontSize: '18px', minWidth: '24px', textAlign: 'center' }}>⏻</span>
                        {isExpanded && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Mobile Bottom Navigation */}
            <nav
                style={{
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
                    boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.3)',
                    display: 'none',
                }}
                className="mobile-nav"
            >
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    maxWidth: '400px',
                    margin: '0 auto',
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
                                padding: '8px 16px',
                                borderRadius: '12px',
                                textDecoration: 'none',
                                color: isActive(item.path) ? colors.textPrimary : colors.textSecondary,
                                background: isActive(item.path) ? colors.gradientPrimary : 'transparent',
                                boxShadow: isActive(item.path) ? '0 4px 16px rgba(139, 92, 246, 0.4)' : 'none',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            <span style={{ fontSize: '22px' }}>{item.icon}</span>
                            <span style={{
                                fontSize: '10px',
                                fontWeight: isActive(item.path) ? '700' : '600'
                            }}>
                                {item.label}
                            </span>
                        </Link>
                    ))}
                </div>
            </nav>

            <style>{`
        @media (max-width: 768px) {
          .sidebar-desktop {
            display: none !important;
          }
          .mobile-nav {
            display: block !important;
          }
        }
      `}</style>
        </>
    );
};

export default Sidebar;
