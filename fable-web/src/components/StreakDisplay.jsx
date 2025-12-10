import React from 'react';
import { colors } from '../utils/colors';

const StreakDisplay = ({ streak }) => {
    const currentStreak = streak?.currentStreak || 0;
    const longestStreak = streak?.longestStreak || 0;
    const achievementsToday = streak?.achievementsToday || 0;
    const achievementsThisWeek = streak?.achievementsThisWeek || 0;
    const isActive = streak?.isActive || false;

    return (
        <div style={{
            background: colors.glass,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${currentStreak > 0 ? colors.warning : colors.border}`,
            borderRadius: '20px',
            padding: '24px',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Fire glow effect for active streak */}
            {currentStreak > 0 && (
                <div style={{
                    position: 'absolute',
                    top: '-30%',
                    right: '-20%',
                    width: '150px',
                    height: '150px',
                    background: `radial-gradient(circle, ${colors.warning}30 0%, transparent 70%)`,
                    borderRadius: '50%',
                    filter: 'blur(20px)',
                    animation: 'flicker 2s ease-in-out infinite',
                }} />
            )}

            <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '20px',
                }}>
                    <div>
                        <h3 style={{
                            margin: '0 0 4px 0',
                            fontSize: '18px',
                            fontWeight: '700',
                            color: colors.textPrimary,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                        }}>
                            <span style={{ color: colors.warning }}>◈</span> Streak
                        </h3>
                        <p style={{
                            margin: 0,
                            fontSize: '12px',
                            color: colors.textSecondary,
                        }}>
                            {isActive ? "Keep it going!" : "Add an achievement today!"}
                        </p>
                    </div>

                    {/* Streak flame icon */}
                    <div style={{
                        fontSize: '36px',
                        fontWeight: '900',
                        color: currentStreak > 0 ? colors.warning : colors.textSecondary,
                        textShadow: currentStreak > 0 ? `0 0 20px ${colors.warning}` : 'none',
                        animation: currentStreak > 0 ? 'pulse 1.5s ease-in-out infinite' : 'none',
                    }}>
                        {currentStreak}
                    </div>
                </div>

                {/* Stats grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                }}>
                    <div style={{
                        background: 'rgba(139, 92, 246, 0.1)',
                        padding: '12px',
                        borderRadius: '12px',
                        textAlign: 'center',
                    }}>
                        <div style={{
                            fontSize: '20px',
                            fontWeight: '800',
                            color: colors.textPrimary,
                        }}>
                            {longestStreak}
                        </div>
                        <div style={{
                            fontSize: '11px',
                            color: colors.textSecondary,
                            fontWeight: '600',
                            textTransform: 'uppercase',
                        }}>
                            Best Streak
                        </div>
                    </div>

                    <div style={{
                        background: 'rgba(139, 92, 246, 0.1)',
                        padding: '12px',
                        borderRadius: '12px',
                        textAlign: 'center',
                    }}>
                        <div style={{
                            fontSize: '20px',
                            fontWeight: '800',
                            color: colors.textPrimary,
                        }}>
                            {achievementsToday}
                        </div>
                        <div style={{
                            fontSize: '11px',
                            color: colors.textSecondary,
                            fontWeight: '600',
                            textTransform: 'uppercase',
                        }}>
                            Today
                        </div>
                    </div>
                </div>

                {/* Weekly progress */}
                <div style={{ marginTop: '16px' }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '8px',
                    }}>
                        <span style={{
                            fontSize: '12px',
                            color: colors.textSecondary,
                            fontWeight: '600',
                        }}>
                            This Week
                        </span>
                        <span style={{
                            fontSize: '12px',
                            color: colors.textPrimary,
                            fontWeight: '700',
                        }}>
                            {achievementsThisWeek} achievements
                        </span>
                    </div>
                    <div style={{
                        height: '6px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '3px',
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            height: '100%',
                            width: `${Math.min(100, (achievementsThisWeek / 7) * 100)}%`,
                            background: colors.gradientWarning,
                            borderRadius: '3px',
                            transition: 'width 0.5s ease-out',
                        }} />
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes flicker {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>
        </div>
    );
};

export default StreakDisplay;
