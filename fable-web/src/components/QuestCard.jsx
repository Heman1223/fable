import React from 'react';
import { colors } from '../utils/colors';

const QuestCard = ({ streak, onNavigate }) => {
    const achievementsToday = streak?.achievementsToday || 0;
    const achievementsThisWeek = streak?.achievementsThisWeek || 0;

    // Daily quest: Add at least 1 achievement
    const dailyTarget = 1;
    const dailyProgress = Math.min(100, (achievementsToday / dailyTarget) * 100);
    const dailyComplete = achievementsToday >= dailyTarget;

    // Weekly quest: Add 5 achievements
    const weeklyTarget = 5;
    const weeklyProgress = Math.min(100, (achievementsThisWeek / weeklyTarget) * 100);
    const weeklyComplete = achievementsThisWeek >= weeklyTarget;

    // Weekly bonus quest: Add 10 achievements for extra XP
    const bonusTarget = 10;
    const bonusProgress = Math.min(100, (achievementsThisWeek / bonusTarget) * 100);
    const bonusComplete = achievementsThisWeek >= bonusTarget;

    const quests = [
        {
            title: 'Daily Goal',
            description: 'Add 1 achievement today',
            progress: dailyProgress,
            current: achievementsToday,
            target: dailyTarget,
            xpReward: 25,
            complete: dailyComplete,
            color: colors.success,
        },
        {
            title: 'Weekly Challenge',
            description: 'Add 5 achievements this week',
            progress: weeklyProgress,
            current: achievementsThisWeek,
            target: weeklyTarget,
            xpReward: 100,
            complete: weeklyComplete,
            color: colors.primary,
        },
        {
            title: 'XP Boost',
            description: 'Add 10 achievements this week',
            progress: bonusProgress,
            current: achievementsThisWeek,
            target: bonusTarget,
            xpReward: 250,
            complete: bonusComplete,
            color: colors.legendary,
        },
    ];

    return (
        <div style={{
            background: colors.glass,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${colors.border}`,
            borderRadius: '20px',
            padding: '24px',
        }}>
            <h3 style={{
                margin: '0 0 20px 0',
                fontSize: '18px',
                fontWeight: '700',
                color: colors.textPrimary,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
            }}>
                <span style={{ color: colors.success }}>◎</span> Active Quests
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {quests.map((quest, index) => (
                    <div
                        key={index}
                        style={{
                            padding: '16px',
                            background: quest.complete
                                ? `${quest.color}15`
                                : 'rgba(255, 255, 255, 0.02)',
                            borderRadius: '14px',
                            border: `2px solid ${quest.complete ? quest.color : colors.border}`,
                            position: 'relative',
                            overflow: 'hidden',
                            cursor: quest.complete ? 'default' : 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                        onClick={() => !quest.complete && onNavigate && onNavigate('/add-achievement')}
                        onMouseEnter={(e) => {
                            if (!quest.complete) {
                                e.currentTarget.style.borderColor = quest.color;
                                e.currentTarget.style.background = `${quest.color}10`;
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!quest.complete) {
                                e.currentTarget.style.borderColor = colors.border;
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                            }
                        }}
                    >
                        {/* Completion glow */}
                        {quest.complete && (
                            <div style={{
                                position: 'absolute',
                                top: '-50%',
                                right: '-50%',
                                width: '100%',
                                height: '100%',
                                background: `radial-gradient(circle, ${quest.color}20 0%, transparent 70%)`,
                                pointerEvents: 'none',
                            }} />
                        )}

                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                marginBottom: '10px',
                            }}>
                                <div>
                                    <div style={{
                                        fontSize: '15px',
                                        fontWeight: '700',
                                        color: quest.complete ? quest.color : colors.textPrimary,
                                        marginBottom: '2px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                    }}>
                                        {quest.title}
                                        {quest.complete && (
                                            <span style={{
                                                fontSize: '12px',
                                                background: quest.color,
                                                color: '#fff',
                                                padding: '2px 8px',
                                                borderRadius: '10px',
                                            }}>
                                                Complete
                                            </span>
                                        )}
                                    </div>
                                    <div style={{
                                        fontSize: '12px',
                                        color: colors.textSecondary,
                                    }}>
                                        {quest.description}
                                    </div>
                                </div>
                                <div style={{
                                    fontSize: '14px',
                                    fontWeight: '700',
                                    color: quest.color,
                                    whiteSpace: 'nowrap',
                                }}>
                                    +{quest.xpReward} XP
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                            }}>
                                <div style={{
                                    flex: 1,
                                    height: '6px',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    borderRadius: '3px',
                                    overflow: 'hidden',
                                }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${quest.progress}%`,
                                        background: quest.color,
                                        borderRadius: '3px',
                                        transition: 'width 0.5s ease-out',
                                        boxShadow: `0 0 8px ${quest.color}60`,
                                    }} />
                                </div>
                                <span style={{
                                    fontSize: '12px',
                                    fontWeight: '600',
                                    color: colors.textSecondary,
                                }}>
                                    {quest.current}/{quest.target}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuestCard;
