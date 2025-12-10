import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fablesAPI } from '../api';
import Button from '../components/Button';
import AvatarWithProgress from '../components/AvatarWithProgress';
import ActivityTimeline from '../components/ActivityTimeline';
import XPBreakdown from '../components/XPBreakdown';
import StreakDisplay from '../components/StreakDisplay';
import QuestCard from '../components/QuestCard';
import CategoryStrength from '../components/CategoryStrength';
import UserTitle from '../components/UserTitle';
import MotivationWidget from '../components/MotivationWidget';
import { colors } from '../utils/colors';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch fables for category strength
      const fablesRes = await fablesAPI.getMy();
      setAchievements(fablesRes.data.achievements || []);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Use API-provided values or calculate fallback
  const level = user?.level || Math.floor((user?.totalXp || 0) / 100) + 1;
  const currentLevelXP = user?.currentLevelXp ?? ((user?.totalXp || 0) % 100);
  const xpForNextLevel = user?.xpForNextLevel || 100;

  // Rarity stats from user profile
  const rarityStats = [
    { name: 'Legendary', count: user?.legendary || 0, color: colors.legendary },
    { name: 'Epic', count: user?.epic || 0, color: colors.epic },
    { name: 'Rare', count: user?.rare || 0, color: colors.rare },
    { name: 'Uncommon', count: user?.uncommon || 0, color: colors.uncommon },
    { name: 'Common', count: user?.common || 0, color: colors.common },
  ];

  const totalAchievements = user?.totalBadges || rarityStats.reduce((sum, r) => sum + r.count, 0);

  return (
    <div style={{
      minHeight: '100vh',
      background: colors.background,
      padding: '20px',
      paddingBottom: '100px',
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        {/* Hero Section */}
        <div style={{
          background: colors.glass,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${colors.border}`,
          borderRadius: '24px',
          padding: '32px',
          marginBottom: '24px',
          boxShadow: '0 20px 60px rgba(139, 92, 246, 0.2)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Animated background gradient */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-20%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(60px)',
          }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '32px',
              flexWrap: 'wrap',
            }}>
              {/* Avatar with Progress Ring */}
              <AvatarWithProgress
                name={user?.name}
                level={level}
                currentXp={currentLevelXP}
                xpForNextLevel={xpForNextLevel}
                size={120}
              />

              <div style={{ flex: 1, minWidth: '250px' }}>
                <div style={{ marginBottom: '8px' }}>
                  <UserTitle level={level} totalXp={user?.totalXp} achievements={achievements} />
                </div>
                <h1 style={{
                  margin: '0 0 8px 0',
                  fontSize: 'clamp(24px, 4vw, 36px)',
                  fontWeight: '800',
                  background: colors.gradientPrimary,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  Welcome back, {user?.name || 'Adventurer'}
                </h1>
                <p style={{
                  margin: '0 0 16px 0',
                  fontSize: '14px',
                  color: colors.textSecondary,
                }}>
                  Level {level} ◆ {user?.totalXp || 0} XP ◆ {totalAchievements} Fables
                </p>

                {/* Quick Action Buttons */}
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Button onClick={() => navigate('/add-fable')} size="md">
                    + Add Fable
                  </Button>
                  <Button onClick={() => navigate('/fables')} variant="secondary" size="md">
                    View All
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '24px',
        }}>
          {/* Left Column - Quests & Streak */}
          <div style={{ gridColumn: 'span 12', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            <QuestCard streak={user?.streak} onNavigate={navigate} />
            <StreakDisplay streak={user?.streak} />
          </div>

          {/* Middle - Rarity Cards */}
          <div style={{ gridColumn: 'span 12' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '12px',
            }}>
              {/* Total Card */}
              <div style={{
                background: colors.glass,
                backdropFilter: 'blur(20px)',
                border: `1px solid ${colors.border}`,
                borderRadius: '16px',
                padding: '16px',
                textAlign: 'center',
              }}>
                <div style={{
                  fontSize: '28px',
                  fontWeight: '800',
                  background: colors.gradientPrimary,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  {totalAchievements}
                </div>
                <div style={{
                  fontSize: '11px',
                  color: colors.textSecondary,
                  fontWeight: '600',
                  textTransform: 'uppercase',
                }}>
                  Total
                </div>
              </div>

              {rarityStats.map((rarity) => (
                <div
                  key={rarity.name}
                  style={{
                    background: colors.glass,
                    backdropFilter: 'blur(20px)',
                    border: `2px solid ${rarity.color}30`,
                    borderRadius: '16px',
                    padding: '16px',
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = rarity.color;
                    e.currentTarget.style.boxShadow = `0 4px 16px ${rarity.color}30`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${rarity.color}30`;
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{
                    fontSize: '28px',
                    fontWeight: '800',
                    color: rarity.color,
                  }}>
                    {rarity.count}
                  </div>
                  <div style={{
                    fontSize: '11px',
                    color: colors.textSecondary,
                    fontWeight: '600',
                    textTransform: 'uppercase',
                  }}>
                    {rarity.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline & XP Breakdown */}
          <div style={{ gridColumn: 'span 12', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            <ActivityTimeline activities={user?.recentAchievements} />
            <XPBreakdown xpByRarity={user?.xpByRarity} totalXp={user?.totalXp} />
          </div>

          {/* Category Strength & Motivation */}
          <div style={{ gridColumn: 'span 12', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            <CategoryStrength achievements={achievements} />
            <MotivationWidget streak={user?.streak} level={level} name={user?.name} />
          </div>
        </div>

        {/* Floating Action Button */}
        <div style={{
          position: 'fixed',
          bottom: '90px',
          right: '20px',
          zIndex: 50,
        }}>
          <button
            onClick={() => navigate('/add-fable')}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: colors.gradientPrimary,
              border: 'none',
              fontSize: '28px',
              cursor: 'pointer',
              boxShadow: '0 8px 32px rgba(139, 92, 246, 0.5)',
              transition: 'all 0.3s ease',
              color: '#fff',
              fontWeight: '300',
              animation: 'pulseButton 2s ease-in-out infinite',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.1) rotate(90deg)';
              e.target.style.boxShadow = '0 12px 40px rgba(139, 92, 246, 0.7)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1) rotate(0deg)';
              e.target.style.boxShadow = '0 8px 32px rgba(139, 92, 246, 0.5)';
            }}
          >
            +
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulseButton {
          0%, 100% { box-shadow: 0 8px 32px rgba(139, 92, 246, 0.5); }
          50% { box-shadow: 0 8px 48px rgba(139, 92, 246, 0.8), 0 0 60px rgba(139, 92, 246, 0.4); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;