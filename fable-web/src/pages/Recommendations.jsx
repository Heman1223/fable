import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { discoverAPI } from '../api';
import RecommendationCard from '../components/RecommendationCard';
import Button from '../components/Button';
import { colors } from '../utils/colors';

const Recommendations = () => {
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [addedCount, setAddedCount] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        fetchRecommendations();
    }, []);

    const fetchRecommendations = async () => {
        try {
            const response = await discoverAPI.getRecommendations();
            setRecommendations(response.data.recommendations || []);
        } catch (err) {
            setError('Failed to load recommendations');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = (fable) => {
        setAddedCount(prev => prev + 1);
    };

    const handleDone = () => {
        navigate('/dashboard');
    };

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
                    textAlign: 'center',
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
                        Recommended for You
                    </h1>
                    <p style={{
                        margin: '0 0 24px 0',
                        fontSize: '18px',
                        color: colors.textSecondary,
                        fontWeight: '500',
                    }}>
                        Based on your age and interests - add fables to start your journey!
                    </p>

                    {addedCount > 0 && (
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '12px',
                            background: colors.glass,
                            backdropFilter: 'blur(20px)',
                            border: `1px solid ${colors.success}40`,
                            borderRadius: '30px',
                            padding: '12px 24px',
                            marginBottom: '16px',
                        }}>
                            <span style={{
                                color: colors.success,
                                fontWeight: '700',
                                fontSize: '16px',
                            }}>
                                ✓ {addedCount} fable{addedCount !== 1 ? 's' : ''} added!
                            </span>
                            <Button onClick={handleDone} size="sm">
                                Go to Dashboard
                            </Button>
                        </div>
                    )}
                </div>

                {/* Recommendations Grid */}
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
                            Finding perfect fables for you...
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
                ) : recommendations.length > 0 ? (
                    <>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                            gap: '24px',
                            marginBottom: '48px',
                        }}>
                            {recommendations.map((fable, index) => (
                                <RecommendationCard
                                    key={fable.name + index}
                                    fable={fable}
                                    onAdd={handleAdd}
                                    alreadyOwned={fable.alreadyOwned}
                                />
                            ))}
                        </div>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '16px',
                        }}>
                            <Button
                                variant="secondary"
                                onClick={() => navigate('/dashboard')}
                            >
                                Skip to Dashboard
                            </Button>
                        </div>
                    </>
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
                            ◎
                        </div>
                        <h3 style={{
                            margin: '0 0 12px 0',
                            fontSize: '28px',
                            fontWeight: '700',
                            color: colors.textPrimary,
                        }}>
                            No recommendations available
                        </h3>
                        <p style={{
                            margin: '0 0 24px 0',
                            color: colors.textSecondary,
                            fontSize: '16px',
                        }}>
                            Complete your profile to get personalized fable suggestions
                        </p>
                        <Button onClick={() => navigate('/onboarding')}>
                            Update Preferences
                        </Button>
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

export default Recommendations;
