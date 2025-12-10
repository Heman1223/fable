import React, { useState, useEffect } from 'react';
import { profileAPI } from '../api';
import { colors } from '../utils/colors';

const Badges = () => {
    const [badges, setBadges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('all');
    const [stats, setStats] = useState({ total: 0, unlocked: 0 });

    useEffect(() => {
        fetchBadges();
    }, []);

    const fetchBadges = async () => {
        try {
            const response = await profileAPI.getBadges();
            setBadges(response.data.badges || []);
            setStats({
                total: response.data.totalBadges || 0,
                unlocked: response.data.unlockedCount || 0
            });
        } catch (err) {
            setError('Failed to load badges');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const rarityColors = {
        Common: colors.common,
        Uncommon: colors.uncommon,
        Rare: colors.rare,
        Epic: colors.epic,
        Legendary: colors.legendary,
    };

    const categories = ['all', 'fableCount', 'streak', 'level', 'legendary'];
    const categoryLabels = {
        all: 'All',
        fableCount: 'Fables',
        streak: 'Streaks',
        level: 'Levels',
        legendary: 'Legendary'
    };

    const filteredBadges = filter === 'all'
        ? badges
        : badges.filter(b => b.category === filter);

    const unlockedBadges = filteredBadges.filter(b => b.unlocked);
    const lockedBadges = filteredBadges.filter(b => !b.unlocked);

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
                {/* Header */}
                <div style={{ marginBottom: '32px', textAlign: 'center' }}>
                    <h1 style={{
                        margin: '0 0 8px 0',
                        fontSize: 'clamp(32px, 5vw, 48px)',
                        fontWeight: '800',
                        background: colors.gradientPrimary,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        🏆 Badges
                    </h1>
                    <p style={{
                        margin: '0 0 16px 0',
                        fontSize: '18px',
                        color: colors.textSecondary,
                    }}>
                        Unlock badges by reaching milestones
                    </p>

                    {/* Progress */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: colors.glass,
                        backdropFilter: 'blur(20px)',
                        padding: '12px 24px',
                        borderRadius: '30px',
                        border: `1px solid ${colors.border}`,
                    }}>
                        <span style={{
                            fontSize: '24px',
                            fontWeight: '800',
                            background: colors.gradientPrimary,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            {stats.unlocked}
                        </span>
                        <span style={{ color: colors.textSecondary }}>
                            / {stats.total} unlocked
                        </span>
                    </div>
                </div>

                {/* Category Filter */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    marginBottom: '32px',
                }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            style={{
                                padding: '10px 20px',
                                background: filter === cat ? colors.gradientPrimary : 'rgba(139, 92, 246, 0.1)',
                                color: filter === cat ? '#fff' : colors.textSecondary,
                                border: `2px solid ${filter === cat ? 'transparent' : colors.border}`,
                                borderRadius: '30px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                            }}
                        >
                            {categoryLabels[cat]}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                        <div style={{
                            width: '50px',
                            height: '50px',
                            margin: '0 auto 16px',
                            border: `3px solid ${colors.border}`,
                            borderTop: `3px solid ${colors.primary}`,
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite',
                        }} />
                        <p style={{ color: colors.textSecondary }}>Loading badges...</p>
                    </div>
                ) : error ? (
                    <div style={{
                        background: colors.glass,
                        border: `2px solid ${colors.danger}`,
                        color: colors.danger,
                        padding: '24px',
                        borderRadius: '20px',
                        textAlign: 'center',
                    }}>
                        {error}
                    </div>
                ) : (
                    <>
                        {/* Unlocked Badges */}
                        {unlockedBadges.length > 0 && (
                            <div style={{ marginBottom: '48px' }}>
                                <h2 style={{
                                    fontSize: '20px',
                                    fontWeight: '700',
                                    color: colors.textPrimary,
                                    marginBottom: '20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                }}>
                                    <span style={{ color: colors.success }}>✓</span>
                                    Unlocked ({unlockedBadges.length})
                                </h2>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                                    gap: '16px',
                                }}>
                                    {unlockedBadges.map(badge => (
                                        <BadgeCard key={badge.id} badge={badge} unlocked={true} rarityColors={rarityColors} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Locked Badges */}
                        {lockedBadges.length > 0 && (
                            <div>
                                <h2 style={{
                                    fontSize: '20px',
                                    fontWeight: '700',
                                    color: colors.textSecondary,
                                    marginBottom: '20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                }}>
                                    🔒 Locked ({lockedBadges.length})
                                </h2>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                                    gap: '16px',
                                }}>
                                    {lockedBadges.map(badge => (
                                        <BadgeCard key={badge.id} badge={badge} unlocked={false} rarityColors={rarityColors} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            <style>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

// Badge Card Component
const BadgeCard = ({ badge, unlocked, rarityColors }) => {
    const rarityColor = rarityColors[badge.rarity] || colors.common;

    return (
        <div style={{
            background: unlocked ? colors.glass : 'rgba(20, 20, 30, 0.5)',
            backdropFilter: 'blur(20px)',
            borderRadius: '16px',
            padding: '20px',
            border: `2px solid ${unlocked ? rarityColor : colors.border}`,
            boxShadow: unlocked ? `0 4px 20px ${rarityColor}30` : 'none',
            opacity: unlocked ? 1 : 0.5,
            transition: 'all 0.3s ease',
            textAlign: 'center',
        }}>
            {/* Icon */}
            <div style={{
                fontSize: '48px',
                marginBottom: '12px',
                filter: unlocked ? 'none' : 'grayscale(100%)',
            }}>
                {badge.icon}
            </div>

            {/* Name */}
            <h3 style={{
                margin: '0 0 8px 0',
                fontSize: '16px',
                fontWeight: '700',
                color: unlocked ? colors.textPrimary : colors.textSecondary,
            }}>
                {badge.name}
            </h3>

            {/* Description */}
            <p style={{
                margin: '0 0 12px 0',
                fontSize: '12px',
                color: colors.textSecondary,
                lineHeight: '1.4',
            }}>
                {badge.description}
            </p>

            {/* Rarity Badge */}
            <span style={{
                display: 'inline-block',
                padding: '4px 10px',
                background: unlocked ? `${rarityColor}25` : 'rgba(255,255,255,0.05)',
                color: unlocked ? rarityColor : colors.textSecondary,
                borderRadius: '12px',
                fontSize: '10px',
                fontWeight: '700',
                textTransform: 'uppercase',
            }}>
                {badge.rarity}
            </span>

            {/* Unlock Date */}
            {unlocked && badge.unlockedAt && (
                <div style={{
                    marginTop: '8px',
                    fontSize: '10px',
                    color: colors.textSecondary,
                }}>
                    {new Date(badge.unlockedAt).toLocaleDateString()}
                </div>
            )}
        </div>
    );
};

export default Badges;
