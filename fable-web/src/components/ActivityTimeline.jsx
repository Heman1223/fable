import React from 'react';
import { colors } from '../utils/colors';

const ActivityTimeline = ({ activities }) => {
    const getRarityColor = (rarity) => {
        const rarityColors = {
            legendary: colors.legendary,
            epic: colors.epic,
            rare: colors.rare,
            uncommon: colors.uncommon,
            common: colors.common,
        };
        return rarityColors[rarity?.toLowerCase()] || colors.common;
    };

    const formatTime = (date) => {
        const now = new Date();
        const diff = now - new Date(date);
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        if (days < 7) return `${days}d ago`;
        return new Date(date).toLocaleDateString();
    };

    if (!activities || activities.length === 0) {
        return (
            <div style={{
                background: colors.glass,
                backdropFilter: 'blur(20px)',
                border: `1px solid ${colors.border}`,
                borderRadius: '20px',
                padding: '32px',
                textAlign: 'center',
            }}>
                <div style={{ fontSize: '32px', marginBottom: '12px', opacity: 0.5 }}>◇</div>
                <p style={{ color: colors.textSecondary, margin: 0 }}>
                    No recent activity yet
                </p>
            </div>
        );
    }

    return (
        <div style={{
            background: colors.glass,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${colors.border}`,
            borderRadius: '20px',
            padding: '24px',
            maxHeight: '400px',
            overflowY: 'auto',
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
                <span style={{ color: colors.primary }}>◈</span> Activity Feed
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {activities.map((activity, index) => (
                    <div
                        key={activity._id || index}
                        style={{
                            display: 'flex',
                            gap: '12px',
                            padding: '14px',
                            background: 'rgba(139, 92, 246, 0.05)',
                            borderRadius: '12px',
                            border: `1px solid ${getRarityColor(activity.globalRarity)}30`,
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                            e.currentTarget.style.borderColor = getRarityColor(activity.globalRarity);
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(139, 92, 246, 0.05)';
                            e.currentTarget.style.borderColor = `${getRarityColor(activity.globalRarity)}30`;
                        }}
                    >
                        {/* Rarity indicator */}
                        <div style={{
                            width: '8px',
                            borderRadius: '4px',
                            background: getRarityColor(activity.globalRarity),
                            boxShadow: `0 0 12px ${getRarityColor(activity.globalRarity)}60`,
                        }} />

                        <div style={{ flex: 1 }}>
                            <div style={{
                                fontSize: '14px',
                                fontWeight: '600',
                                color: colors.textPrimary,
                                marginBottom: '4px',
                            }}>
                                {activity.name}
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}>
                                <span style={{
                                    fontSize: '12px',
                                    color: colors.textSecondary,
                                }}>
                                    {activity.category}
                                </span>
                                <span style={{
                                    fontSize: '12px',
                                    fontWeight: '700',
                                    color: getRarityColor(activity.globalRarity),
                                }}>
                                    +{activity.xpEarned || 0} XP
                                </span>
                            </div>
                        </div>

                        <div style={{
                            fontSize: '11px',
                            color: colors.textSecondary,
                            whiteSpace: 'nowrap',
                        }}>
                            {formatTime(activity.createdAt)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ActivityTimeline;
