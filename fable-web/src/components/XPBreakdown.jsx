import React from 'react';
import { colors } from '../utils/colors';

const XPBreakdown = ({ xpByRarity, totalXp }) => {
    const rarities = [
        { name: 'Legendary', key: 'legendary', color: colors.legendary, xpPer: 250 },
        { name: 'Epic', key: 'epic', color: colors.epic, xpPer: 120 },
        { name: 'Rare', key: 'rare', color: colors.rare, xpPer: 60 },
        { name: 'Uncommon', key: 'uncommon', color: colors.uncommon, xpPer: 25 },
        { name: 'Common', key: 'common', color: colors.common, xpPer: 10 },
    ];

    const maxXp = Math.max(...Object.values(xpByRarity || {}), 1);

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
                <span style={{ color: colors.primary }}>◆</span> XP Breakdown
            </h3>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
            }}>
                {rarities.map((rarity) => {
                    const xp = xpByRarity?.[rarity.key] || 0;
                    const percentage = totalXp > 0 ? Math.round((xp / totalXp) * 100) : 0;
                    const barWidth = maxXp > 0 ? Math.round((xp / maxXp) * 100) : 0;

                    return (
                        <div key={rarity.key}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '8px',
                            }}>
                                <span style={{
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: rarity.color,
                                }}>
                                    {rarity.name}
                                </span>
                                <span style={{
                                    fontSize: '14px',
                                    fontWeight: '700',
                                    color: colors.textPrimary,
                                }}>
                                    {xp} XP
                                    <span style={{
                                        color: colors.textSecondary,
                                        fontWeight: '500',
                                        marginLeft: '6px',
                                        fontSize: '12px',
                                    }}>
                                        ({percentage}%)
                                    </span>
                                </span>
                            </div>

                            {/* Progress bar */}
                            <div style={{
                                height: '8px',
                                background: 'rgba(255, 255, 255, 0.05)',
                                borderRadius: '4px',
                                overflow: 'hidden',
                            }}>
                                <div style={{
                                    height: '100%',
                                    width: `${barWidth}%`,
                                    background: rarity.color,
                                    borderRadius: '4px',
                                    transition: 'width 1s ease-out',
                                    boxShadow: `0 0 12px ${rarity.color}60`,
                                }} />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Total */}
            <div style={{
                marginTop: '20px',
                paddingTop: '16px',
                borderTop: `1px solid ${colors.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
                <span style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    color: colors.textPrimary,
                }}>
                    Total XP
                </span>
                <span style={{
                    fontSize: '24px',
                    fontWeight: '800',
                    background: colors.gradientPrimary,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                }}>
                    {totalXp || 0}
                </span>
            </div>
        </div>
    );
};

export default XPBreakdown;
