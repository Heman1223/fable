import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fablesAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import { colors } from '../utils/colors';

const AddFable = () => {
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { refreshUser } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        setResult(null);

        try {
            const response = await fablesAPI.submit(description);

            // Map the API response to the expected format for display
            const data = response.data;
            setResult({
                rarity: data.achievement?.globalRarity || data.badge?.tier || 'Common',
                category: data.achievement?.category || 'Personal',
                title: data.achievement?.name || 'Fable Unlocked!',
                xp: data.xpEarned || 0,
                globalRarity: data.achievement?.globalRarity || 'Common',
            });
            setDescription('');

            // Refresh user data to update XP and level
            await refreshUser();

            setTimeout(() => {
                navigate('/dashboard');
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add fable');
        } finally {
            setLoading(false);
        }
    };

    const rarityColors = {
        common: colors.common,
        rare: colors.rare,
        epic: colors.epic,
        legendary: colors.legendary,
    };

    const rarityGradients = {
        common: 'linear-gradient(135deg, #9CA3AF 0%, #6B7280 100%)',
        rare: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
        epic: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
        legendary: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: colors.background,
            padding: '20px',
            paddingBottom: '100px',
        }}>
            <div style={{
                maxWidth: '800px',
                margin: '0 auto',
            }}>
                <h1 style={{
                    margin: '0 0 12px 0',
                    fontSize: 'clamp(32px, 5vw, 48px)',
                    fontWeight: '800',
                    background: colors.gradientPrimary,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.02em',
                }}>
                    Add New Fable
                </h1>
                <p style={{
                    margin: '0 0 32px 0',
                    fontSize: '16px',
                    color: colors.textSecondary,
                }}>
                    Describe what you've accomplished and we'll analyze it for you!
                </p>

                {!result ? (
                    <div style={{
                        background: colors.glass,
                        backdropFilter: 'blur(20px)',
                        WebkitBackdropFilter: 'blur(20px)',
                        border: `1px solid ${colors.border}`,
                        borderRadius: '24px',
                        padding: '40px',
                        boxShadow: '0 20px 60px rgba(139, 92, 246, 0.2)',
                    }}>
                        {error && (
                            <div style={{
                                background: `${colors.danger}20`,
                                border: `2px solid ${colors.danger}`,
                                color: colors.danger,
                                padding: '16px',
                                borderRadius: '12px',
                                marginBottom: '24px',
                                fontSize: '14px',
                                fontWeight: '500',
                            }}>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '32px' }}>
                                <label style={{
                                    display: 'block',
                                    marginBottom: '12px',
                                    color: colors.textPrimary,
                                    fontWeight: '600',
                                    fontSize: '16px',
                                }}>
                                    Describe your fable <span style={{ color: colors.danger }}>*</span>
                                </label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="E.g., Ran my first 5K marathon, Completed a React course, Got promoted to Senior Developer..."
                                    required
                                    rows={6}
                                    style={{
                                        width: '100%',
                                        padding: '20px',
                                        background: 'rgba(139, 92, 246, 0.05)',
                                        border: `2px solid ${colors.border}`,
                                        borderRadius: '16px',
                                        fontSize: '16px',
                                        fontFamily: 'inherit',
                                        color: colors.textPrimary,
                                        resize: 'vertical',
                                        outline: 'none',
                                        transition: 'all 0.3s ease',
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
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <Button
                                    type="submit"
                                    fullWidth
                                    disabled={loading || !description.trim()}
                                >
                                    {loading ? 'Analyzing...' : 'Submit Fable'}
                                </Button>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => navigate('/dashboard')}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div style={{
                        background: colors.glass,
                        backdropFilter: 'blur(20px)',
                        WebkitBackdropFilter: 'blur(20px)',
                        border: `3px solid ${rarityColors[result.rarity?.toLowerCase()] || colors.common}`,
                        borderRadius: '24px',
                        padding: '48px',
                        boxShadow: `0 20px 60px ${rarityColors[result.rarity?.toLowerCase()]}40, 0 0 80px ${rarityColors[result.rarity?.toLowerCase()]}20`,
                        textAlign: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                    }}>
                        {/* Animated background gradient */}
                        <div style={{
                            position: 'absolute',
                            top: '-50%',
                            left: '-50%',
                            width: '200%',
                            height: '200%',
                            background: `radial-gradient(circle, ${rarityColors[result.rarity?.toLowerCase()]}20 0%, transparent 70%)`,
                            animation: 'rotate 10s linear infinite',
                        }} />

                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <div style={{
                                fontSize: '100px',
                                marginBottom: '24px',
                                animation: 'bounce 1s ease-in-out',
                            }}>
                                ◆
                            </div>

                            <div style={{
                                display: 'inline-block',
                                padding: '10px 24px',
                                background: rarityGradients[result.rarity?.toLowerCase()] || rarityGradients.common,
                                color: '#fff',
                                borderRadius: '30px',
                                fontSize: '14px',
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                marginBottom: '24px',
                                boxShadow: `0 8px 24px ${rarityColors[result.rarity?.toLowerCase()]}40`,
                                letterSpacing: '0.05em',
                            }}>
                                {result.rarity || 'Common'} Fable
                            </div>

                            <h2 style={{
                                margin: '0 0 20px 0',
                                fontSize: 'clamp(24px, 4vw, 36px)',
                                fontWeight: '800',
                                color: colors.textPrimary,
                            }}>
                                {result.title || 'Fable Unlocked!'}
                            </h2>

                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                                gap: '24px',
                                margin: '40px 0',
                            }}>
                                <div style={{
                                    background: 'rgba(139, 92, 246, 0.1)',
                                    padding: '20px',
                                    borderRadius: '16px',
                                    border: `1px solid ${colors.border}`,
                                }}>
                                    <div style={{
                                        fontSize: '14px',
                                        color: colors.textSecondary,
                                        marginBottom: '8px',
                                        fontWeight: '500',
                                    }}>
                                        Category
                                    </div>
                                    <div style={{
                                        fontSize: '20px',
                                        fontWeight: '700',
                                        color: colors.textPrimary,
                                    }}>
                                        {result.category || 'General'}
                                    </div>
                                </div>

                                <div style={{
                                    background: 'rgba(139, 92, 246, 0.1)',
                                    padding: '20px',
                                    borderRadius: '16px',
                                    border: `1px solid ${colors.border}`,
                                }}>
                                    <div style={{
                                        fontSize: '14px',
                                        color: colors.textSecondary,
                                        marginBottom: '8px',
                                        fontWeight: '500',
                                    }}>
                                        XP Gained
                                    </div>
                                    <div style={{
                                        fontSize: '20px',
                                        fontWeight: '700',
                                        background: colors.gradientPrimary,
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}>
                                        +{result.xp || 0} XP
                                    </div>
                                </div>

                                <div style={{
                                    background: 'rgba(139, 92, 246, 0.1)',
                                    padding: '20px',
                                    borderRadius: '16px',
                                    border: `1px solid ${colors.border}`,
                                }}>
                                    <div style={{
                                        fontSize: '14px',
                                        color: colors.textSecondary,
                                        marginBottom: '8px',
                                        fontWeight: '500',
                                    }}>
                                        Global Rarity
                                    </div>
                                    <div style={{
                                        fontSize: '20px',
                                        fontWeight: '700',
                                        color: colors.textPrimary,
                                    }}>
                                        {result.globalRarity || 'N/A'}
                                    </div>
                                </div>
                            </div>

                            <div style={{
                                padding: '16px',
                                background: 'rgba(139, 92, 246, 0.1)',
                                borderRadius: '12px',
                                border: `1px solid ${colors.border}`,
                            }}>
                                <p style={{
                                    color: colors.textSecondary,
                                    fontSize: '14px',
                                    margin: 0,
                                    fontWeight: '500',
                                }}>
                                    Redirecting to dashboard...
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default AddFable;
