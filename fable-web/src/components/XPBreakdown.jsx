import React from 'react';
import { colors } from '../utils/colors';

const XPBreakdown = ({ xpByRarity, totalXp }) => {
    const rarities = [
        { name: 'Legendary', key: 'legendary', color: colors.legendary },
        { name: 'Epic', key: 'epic', color: colors.epic },
        { name: 'Rare', key: 'rare', color: colors.rare },
        { name: 'Uncommon', key: 'uncommon', color: colors.uncommon },
        { name: 'Common', key: 'common', color: colors.common },
    ];

    // Calculate sum of XP from all rarities for ring chart proportions
    const rarityXpSum = Object.values(xpByRarity || {}).reduce((sum, xp) => sum + xp, 0);
    const displayTotal = rarityXpSum > 0 ? rarityXpSum : totalXp;

    // Calculate percentages for each rarity - use rarityXpSum so ring is always 100% filled
    const segments = rarities.map(rarity => {
        const xp = xpByRarity?.[rarity.key] || 0;
        const percentage = displayTotal > 0 ? (xp / displayTotal) * 100 : 0;
        return { ...rarity, xp, percentage };
    }).filter(s => s.percentage > 0);

    // SVG Ring Chart dimensions
    const size = 180;
    const strokeWidth = 24;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const center = size / 2;

    // Calculate stroke dash arrays for each segment
    let currentOffset = 0;
    const ringSegments = segments.map(segment => {
        const dashLength = (segment.percentage / 100) * circumference;
        const offset = currentOffset;
        currentOffset += dashLength;
        return { ...segment, dashLength, offset };
    });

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
                alignItems: 'center',
                gap: '24px',
            }}>
                {/* Ring Chart */}
                <div style={{ position: 'relative', width: size, height: size }}>
                    <svg
                        width={size}
                        height={size}
                        style={{ transform: 'rotate(-90deg)' }}
                    >
                        {/* Background ring */}
                        <circle
                            cx={center}
                            cy={center}
                            r={radius}
                            fill="none"
                            stroke="rgba(255, 255, 255, 0.05)"
                            strokeWidth={strokeWidth}
                        />

                        {/* Colored segments */}
                        {ringSegments.map((segment, index) => (
                            <circle
                                key={segment.key}
                                cx={center}
                                cy={center}
                                r={radius}
                                fill="none"
                                stroke={segment.color}
                                strokeWidth={strokeWidth}
                                strokeDasharray={`${segment.dashLength} ${circumference - segment.dashLength}`}
                                strokeDashoffset={-segment.offset}
                                style={{
                                    transition: 'stroke-dasharray 1s ease-out, stroke-dashoffset 1s ease-out',
                                    filter: `drop-shadow(0 0 6px ${segment.color}60)`,
                                }}
                            />
                        ))}
                    </svg>

                    {/* Center text */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center',
                    }}>
                        <div style={{
                            fontSize: '28px',
                            fontWeight: '800',
                            background: colors.gradientPrimary,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            {totalXp || 0}
                        </div>
                        <div style={{
                            fontSize: '12px',
                            color: colors.textSecondary,
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                        }}>
                            Total XP
                        </div>
                    </div>
                </div>

                {/* Legend */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '12px',
                    width: '100%',
                }}>
                    {rarities.map((rarity) => {
                        const xp = xpByRarity?.[rarity.key] || 0;
                        const percentage = displayTotal > 0 ? Math.round((xp / displayTotal) * 100) : 0;

                        return (
                            <div
                                key={rarity.key}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '6px 10px',
                                    background: `${rarity.color}15`,
                                    borderRadius: '8px',
                                    border: `1px solid ${rarity.color}30`,
                                }}
                            >
                                <div style={{
                                    width: '10px',
                                    height: '10px',
                                    borderRadius: '50%',
                                    background: rarity.color,
                                    boxShadow: `0 0 8px ${rarity.color}60`,
                                }} />
                                <span style={{
                                    fontSize: '12px',
                                    fontWeight: '600',
                                    color: rarity.color,
                                }}>
                                    {rarity.name}
                                </span>
                                <span style={{
                                    fontSize: '11px',
                                    color: colors.textSecondary,
                                    fontWeight: '500',
                                }}>
                                    {xp > 0 ? `${percentage}%` : '—'}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default XPBreakdown;
