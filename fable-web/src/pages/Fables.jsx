import React, { useState, useEffect } from 'react';
import { fablesAPI } from '../api';
import FableCard from '../components/FableCard';
import { colors } from '../utils/colors';

const Fables = () => {
    const [fables, setFables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchFables();
    }, []);

    const fetchFables = async () => {
        try {
            const response = await fablesAPI.getMy();
            setFables(response.data.achievements || []);
        } catch (err) {
            setError('Failed to load fables');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const rarities = ['all', 'common', 'uncommon', 'rare', 'epic', 'legendary'];

    // Rarity order for sorting (higher = better)
    const rarityOrder = {
        legendary: 5,
        epic: 4,
        rare: 3,
        uncommon: 2,
        common: 1,
    };

    const filteredFables = fables
        .filter(fable => {
            const fableRarity = (fable.rarity || fable.globalRarity || 'common').toLowerCase();
            const matchesFilter = filter === 'all' || fableRarity === filter;
            const searchLower = searchTerm.toLowerCase();
            const matchesSearch = !searchTerm ||
                fable.title?.toLowerCase().includes(searchLower) ||
                fable.name?.toLowerCase().includes(searchLower) ||
                fable.description?.toLowerCase().includes(searchLower) ||
                fable.category?.toLowerCase().includes(searchLower);
            return matchesFilter && matchesSearch;
        })
        .sort((a, b) => {
            const rarityA = (a.rarity || a.globalRarity || 'common').toLowerCase();
            const rarityB = (b.rarity || b.globalRarity || 'common').toLowerCase();
            return (rarityOrder[rarityB] || 0) - (rarityOrder[rarityA] || 0);
        });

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
                {/* Header */}
                <div style={{
                    marginBottom: '32px',
                }}>
                    <h1 style={{
                        margin: '0 0 8px 0',
                        fontSize: 'clamp(32px, 5vw, 48px)',
                        fontWeight: '800',
                        background: colors.gradientPrimary,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        letterSpacing: '-0.02em',
                    }}>
                        My Fables
                    </h1>
                    <p style={{
                        margin: 0,
                        fontSize: '18px',
                        color: colors.textSecondary,
                        fontWeight: '500',
                    }}>
                        {fables.length} fable{fables.length !== 1 ? 's' : ''} unlocked
                    </p>
                </div>

                {/* Search and Filter Bar */}
                <div style={{
                    background: colors.glass,
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: `1px solid ${colors.border}`,
                    borderRadius: '20px',
                    padding: '24px',
                    marginBottom: '32px',
                }}>
                    {/* Search Input */}
                    <input
                        type="text"
                        placeholder="Search fables..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '16px 20px',
                            background: 'rgba(139, 92, 246, 0.1)',
                            border: `2px solid ${colors.border}`,
                            borderRadius: '12px',
                            fontSize: '16px',
                            color: colors.textPrimary,
                            outline: 'none',
                            transition: 'all 0.3s ease',
                            marginBottom: '20px',
                            boxSizing: 'border-box',
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = colors.primary;
                            e.target.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.3)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = colors.border;
                            e.target.style.boxShadow = 'none';
                        }}
                    />

                    {/* Filter Pills */}
                    <div style={{
                        display: 'flex',
                        gap: '12px',
                        flexWrap: 'wrap',
                    }}>
                        {rarities.map(rarity => (
                            <button
                                key={rarity}
                                onClick={() => setFilter(rarity)}
                                style={{
                                    padding: '10px 20px',
                                    background: filter === rarity ? colors.gradientPrimary : 'rgba(139, 92, 246, 0.1)',
                                    color: filter === rarity ? '#fff' : colors.textSecondary,
                                    border: `2px solid ${filter === rarity ? 'transparent' : colors.border}`,
                                    borderRadius: '30px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    textTransform: 'capitalize',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    boxShadow: filter === rarity ? '0 4px 16px rgba(139, 92, 246, 0.4)' : 'none',
                                }}
                                onMouseEnter={(e) => {
                                    if (filter !== rarity) {
                                        e.target.style.background = 'rgba(139, 92, 246, 0.2)';
                                        e.target.style.borderColor = colors.primary;
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (filter !== rarity) {
                                        e.target.style.background = 'rgba(139, 92, 246, 0.1)';
                                        e.target.style.borderColor = colors.border;
                                    }
                                }}
                            >
                                {rarity === 'all' ? 'All' : `${rarity}`}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Fables Grid */}
                {loading ? (
                    <div style={{
                        textAlign: 'center',
                        padding: '80px 20px',
                    }}>
                        <div style={{
                            width: '60px',
                            height: '60px',
                            margin: '0 auto 20px',
                            border: `4px solid ${colors.border}`,
                            borderTop: `4px solid ${colors.primary}`,
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite',
                        }} />
                        <p style={{ color: colors.textSecondary, fontSize: '16px' }}>
                            Loading your fables...
                        </p>
                    </div>
                ) : error ? (
                    <div style={{
                        background: colors.glass,
                        backdropFilter: 'blur(20px)',
                        border: `2px solid ${colors.danger}`,
                        color: colors.danger,
                        padding: '24px',
                        borderRadius: '20px',
                        textAlign: 'center',
                        fontSize: '16px',
                    }}>
                        {error}
                    </div>
                ) : filteredFables.length > 0 ? (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '24px',
                    }}>
                        {filteredFables.map((fable, index) => (
                            <FableCard
                                key={fable._id || index}
                                fable={fable}
                                onDelete={(deletedId) => {
                                    setFables(prev => prev.filter(a => a._id !== deletedId));
                                }}
                            />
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
                        }}>
                            {searchTerm ? '◎' : '◇'}
                        </div>
                        <h3 style={{
                            margin: '0 0 12px 0',
                            fontSize: '28px',
                            fontWeight: '700',
                            color: colors.textPrimary,
                        }}>
                            {searchTerm ? 'No matches found' : 'No fables yet'}
                        </h3>
                        <p style={{
                            margin: 0,
                            color: colors.textSecondary,
                            fontSize: '16px',
                        }}>
                            {searchTerm ? 'Try adjusting your search or filters' : 'Start your journey by adding your first fable!'}
                        </p>
                    </div>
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

export default Fables;
