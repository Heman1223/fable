import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import BadgeCard from '../components/BadgeCard';
import Button from '../components/Button';
import { colors } from '../utils/colors';

const Profile = () => {
  const { user, logout, refreshUser } = useAuth();
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    if (user) {
      setBadges(user.badges || []);
    }
  }, [user]);

  // Use API-provided values or calculate fallback
  const level = user?.level || Math.floor((user?.totalXp || 0) / 100) + 1;
  const currentLevelXP = user?.currentLevelXp ?? ((user?.totalXp || 0) % 100);
  const xpForNextLevel = user?.xpForNextLevel || 100;
  const xpProgress = user?.levelProgress ?? Math.round((currentLevelXP / xpForNextLevel) * 100);

  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: colors.background,
      padding: '20px',
      paddingBottom: '100px',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {/* Profile Header Card */}
        <div style={{
          background: colors.glass,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${colors.border}`,
          borderRadius: '24px',
          padding: '48px',
          boxShadow: '0 20px 60px rgba(139, 92, 246, 0.3)',
          marginBottom: '40px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Animated background */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            left: '-30%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(60px)',
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '32px',
              marginBottom: '40px',
              flexWrap: 'wrap',
            }}>
              {/* Avatar with glow */}
              <div style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                background: colors.gradientPrimary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '64px',
                fontWeight: '800',
                color: '#fff',
                flexShrink: 0,
                boxShadow: '0 12px 40px rgba(139, 92, 246, 0.5), 0 0 60px rgba(139, 92, 246, 0.3)',
                border: '4px solid rgba(255, 255, 255, 0.1)',
              }}>
                {getInitial(user?.name)}
              </div>

              {/* User Info */}
              <div style={{ flex: 1, minWidth: '250px' }}>
                <h1 style={{
                  margin: '0 0 8px 0',
                  fontSize: 'clamp(28px, 4vw, 42px)',
                  fontWeight: '800',
                  color: colors.textPrimary,
                }}>
                  {user?.name || 'User'}
                </h1>
                <p style={{
                  margin: '0 0 24px 0',
                  fontSize: '16px',
                  color: colors.textSecondary,
                }}>
                  {user?.email || 'user@example.com'}
                </p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                  gap: '20px',
                }}>
                  <div style={{
                    background: 'rgba(139, 92, 246, 0.1)',
                    padding: '16px',
                    borderRadius: '16px',
                    border: `1px solid ${colors.border}`,
                  }}>
                    <div style={{
                      fontSize: '32px',
                      fontWeight: '800',
                      background: colors.gradientPrimary,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>
                      {level}
                    </div>
                    <div style={{
                      fontSize: '13px',
                      color: colors.textSecondary,
                      fontWeight: '600',
                      marginTop: '4px',
                    }}>
                      Level
                    </div>
                  </div>

                  <div style={{
                    background: 'rgba(16, 185, 129, 0.1)',
                    padding: '16px',
                    borderRadius: '16px',
                    border: `1px solid rgba(16, 185, 129, 0.3)`,
                  }}>
                    <div style={{
                      fontSize: '32px',
                      fontWeight: '800',
                      color: colors.success,
                    }}>
                      {user?.totalXp || 0}
                    </div>
                    <div style={{
                      fontSize: '13px',
                      color: colors.textSecondary,
                      fontWeight: '600',
                      marginTop: '4px',
                    }}>
                      Total XP
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* XP Progress Bar */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '12px',
              }}>
                <span style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: colors.textPrimary,
                }}>
                  Progress to Level {level + 1}
                </span>
                <span style={{
                  fontSize: '14px',
                  fontWeight: '700',
                  background: colors.gradientPrimary,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  {currentLevelXP}/{xpForNextLevel} XP
                </span>
              </div>
              <div style={{
                background: 'rgba(139, 92, 246, 0.1)',
                borderRadius: '20px',
                height: '20px',
                overflow: 'hidden',
                border: `1px solid ${colors.border}`,
              }}>
                <div style={{
                  background: colors.gradientPrimary,
                  height: '100%',
                  width: `${xpProgress}%`,
                  transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
                  borderRadius: '20px',
                  boxShadow: '0 0 20px rgba(139, 92, 246, 0.6)',
                  position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                    animation: 'shine 2s infinite',
                  }} />
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <Button variant="secondary" onClick={logout} fullWidth>
              Logout
            </Button>
          </div>
        </div>

        {/* Badges Section */}
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '32px',
          }}>
            <h2 style={{
              margin: 0,
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: '800',
              background: colors.gradientWarning,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Badges & Awards
            </h2>
            <div style={{
              flex: 1,
              height: '2px',
              background: colors.gradientWarning,
              opacity: 0.3,
            }} />
          </div>

          {badges.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '24px',
            }}>
              {badges.map((badge, index) => (
                <BadgeCard key={badge._id || index} badge={badge} />
              ))}
            </div>
          ) : (
            <div style={{
              background: colors.glass,
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: `1px solid ${colors.border}`,
              borderRadius: '24px',
              padding: '80px 40px',
              textAlign: 'center',
            }}>
              <div style={{
                fontSize: '80px',
                marginBottom: '20px',
                opacity: 0.6,
              }}>
                ◇
              </div>
              <h3 style={{
                margin: '0 0 12px 0',
                fontSize: '28px',
                fontWeight: '700',
                color: colors.textPrimary,
              }}>
                No badges yet
              </h3>
              <p style={{
                margin: 0,
                color: colors.textSecondary,
                fontSize: '16px',
              }}>
                Complete achievements to earn badges and awards!
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default Profile;