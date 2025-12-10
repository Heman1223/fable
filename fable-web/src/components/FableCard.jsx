import React, { useState } from 'react';
import { colors } from '../utils/colors';
import { fablesAPI } from '../api';

const FableCard = ({ fable, onDelete }) => {
    const [isDeleting, setIsDeleting] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const rarityColors = {
        common: colors.common,
        uncommon: colors.uncommon,
        rare: colors.rare,
        epic: colors.epic,
        legendary: colors.legendary,
    };

    // Support both 'rarity' and 'globalRarity' field names
    const rarity = fable.rarity || fable.globalRarity || 'Common';
    const rarityColor = rarityColors[rarity?.toLowerCase()] || colors.common;

    const categoryIcons = {
        'Fitness': '◈',
        'Athletic': '◈',
        'Learning': '◇',
        'Academic': '◇',
        'Career': '◆',
        'Professional': '◆',
        'Creative': '○',
        'Adventure': '◎',
        'Social': '●',
        'Travel': '◎',
        'Finance': '◆',
        'Health': '♡',
        'Gaming': '◈',
        'Technical': '⬡',
        'Personal': '★',
    };

    const handleDelete = async () => {
        if (!fable._id) return;

        setIsDeleting(true);
        try {
            await fablesAPI.delete(fable._id);
            if (onDelete) {
                onDelete(fable._id);
            }
        } catch (error) {
            console.error('Failed to delete fable:', error);
            alert('Failed to delete fable. Please try again.');
        } finally {
            setIsDeleting(false);
            setShowConfirm(false);
        }
    };

    return (
        <div style={{
            background: colors.glass,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: '20px',
            padding: '24px',
            border: `2px solid ${rarityColor}`,
            boxShadow: `0 8px 32px ${rarityColor}30, 0 0 60px ${rarityColor}10`,
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
            overflow: 'hidden',
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = `0 16px 48px ${rarityColor}40, 0 0 80px ${rarityColor}20`;
                e.currentTarget.style.borderColor = rarityColor;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = `0 8px 32px ${rarityColor}30, 0 0 60px ${rarityColor}10`;
            }}
        >
            {/* Delete Confirmation Modal */}
            {showConfirm && (
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(10, 10, 15, 0.95)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10,
                    borderRadius: '18px',
                    padding: '20px',
                }}>
                    <p style={{
                        color: colors.textPrimary,
                        fontSize: '16px',
                        fontWeight: '600',
                        marginBottom: '20px',
                        textAlign: 'center',
                    }}>
                        Delete this fable?
                    </p>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            style={{
                                padding: '10px 20px',
                                background: colors.danger,
                                color: 'white',
                                border: 'none',
                                borderRadius: '10px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: isDeleting ? 'not-allowed' : 'pointer',
                                opacity: isDeleting ? 0.7 : 1,
                            }}
                        >
                            {isDeleting ? '...' : 'Delete'}
                        </button>
                        <button
                            onClick={() => setShowConfirm(false)}
                            disabled={isDeleting}
                            style={{
                                padding: '10px 20px',
                                background: 'rgba(255, 255, 255, 0.1)',
                                color: colors.textSecondary,
                                border: `1px solid ${colors.border}`,
                                borderRadius: '10px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: 'pointer',
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Delete Button */}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    setShowConfirm(true);
                }}
                style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    width: '32px',
                    height: '32px',
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: `1px solid ${colors.danger}30`,
                    borderRadius: '8px',
                    color: colors.danger,
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0.6,
                    transition: 'all 0.2s ease',
                    zIndex: 5,
                    padding: 0,
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '1';
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = '0.6';
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                }}
                title="Delete fable"
            >
                ×
            </button>

            {/* Glow effect */}
            <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '100%',
                height: '100%',
                background: `radial-gradient(circle, ${rarityColor}15 0%, transparent 70%)`,
                pointerEvents: 'none',
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '16px',
                    paddingRight: '36px', // Space for delete button
                }}>
                    <div>
                        <span style={{
                            display: 'inline-block',
                            padding: '6px 14px',
                            background: `${rarityColor}25`,
                            color: rarityColor,
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            marginBottom: '8px',
                            letterSpacing: '0.05em',
                            boxShadow: `0 4px 12px ${rarityColor}20`,
                        }}>
                            {rarity}
                        </span>
                    </div>
                    <span style={{
                        fontSize: '32px',
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                    }}>
                        {categoryIcons[fable.category] || '⭐'}
                    </span>
                </div>

                <h3 style={{
                    margin: '0 0 12px 0',
                    fontSize: '20px',
                    color: colors.textPrimary,
                    fontWeight: '700',
                    lineHeight: '1.3',
                }}>
                    {fable.title || fable.name || fable.description}
                </h3>

                <p style={{
                    margin: '0 0 16px 0',
                    fontSize: '14px',
                    color: colors.textSecondary,
                    fontWeight: '500',
                }}>
                    {fable.category || 'General'}
                </p>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '16px',
                    borderTop: `1px solid ${colors.border}`,
                }}>
                    <span style={{
                        fontSize: '13px',
                        color: colors.textSecondary,
                        fontWeight: '500',
                    }}>
                        {fable.date || fable.createdAt ? new Date(fable.date || fable.createdAt).toLocaleDateString() : 'Recently'}
                    </span>
                    <span style={{
                        fontSize: '18px',
                        fontWeight: '800',
                        background: colors.gradientPrimary,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        +{fable.xpEarned || fable.xp || 0} XP
                    </span>
                </div>
            </div>
        </div>
    );
};

export default FableCard;
