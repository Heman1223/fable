import React, { useState } from 'react';
import { colors } from '../utils/colors';
import { fablesAPI } from '../api';
import Button from './Button';

const RecommendationCard = ({ fable, onAdd, alreadyOwned }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [added, setAdded] = useState(alreadyOwned || false);

    const rarityColors = {
        common: colors.common,
        uncommon: colors.uncommon,
        rare: colors.rare,
        epic: colors.epic,
        legendary: colors.legendary,
    };

    const rarity = fable.globalRarity || 'Common';
    const rarityColor = rarityColors[rarity?.toLowerCase()] || colors.common;

    const categoryIcons = {
        'Fitness': '◈',
        'Learning': '◇',
        'Career': '◆',
        'Creative': '○',
        'Adventure': '◎',
        'Social': '●',
        'Travel': '◎',
        'Finance': '◆',
        'Health': '♡',
        'Gaming': '◈',
    };

    const handleAdd = async () => {
        if (added || isAdding) return;

        setIsAdding(true);
        try {
            await fablesAPI.quickAdd({
                title: fable.name,
                description: fable.description,
                category: fable.category,
                rarity: fable.globalRarity,
            });
            setAdded(true);
            if (onAdd) onAdd(fable);
        } catch (error) {
            console.error('Failed to add fable:', error);
            alert('Failed to add fable. Please try again.');
        } finally {
            setIsAdding(false);
        }
    };

    return (
        <div style={{
            background: colors.glass,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: '20px',
            padding: '24px',
            border: `2px solid ${added ? colors.success : rarityColor}40`,
            boxShadow: `0 8px 32px ${rarityColor}20`,
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
            overflow: 'hidden',
            opacity: added ? 0.7 : 1,
        }}
            onMouseEnter={(e) => {
                if (!added) {
                    e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                    e.currentTarget.style.boxShadow = `0 16px 48px ${rarityColor}30`;
                    e.currentTarget.style.borderColor = rarityColor;
                }
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = `0 8px 32px ${rarityColor}20`;
                e.currentTarget.style.borderColor = added ? colors.success + '40' : rarityColor + '40';
            }}
        >
            {/* Glow effect */}
            <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '100%',
                height: '100%',
                background: `radial-gradient(circle, ${rarityColor}10 0%, transparent 70%)`,
                pointerEvents: 'none',
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '16px',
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
                    margin: '0 0 8px 0',
                    fontSize: '20px',
                    color: colors.textPrimary,
                    fontWeight: '700',
                    lineHeight: '1.3',
                }}>
                    {fable.name}
                </h3>

                <p style={{
                    margin: '0 0 12px 0',
                    fontSize: '14px',
                    color: colors.textSecondary,
                    lineHeight: '1.5',
                }}>
                    {fable.description}
                </p>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px',
                }}>
                    <span style={{
                        fontSize: '13px',
                        color: colors.textSecondary,
                        fontWeight: '500',
                    }}>
                        {fable.category}
                    </span>
                    <span style={{
                        fontSize: '16px',
                        fontWeight: '800',
                        background: colors.gradientPrimary,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        +{fable.xp || 0} XP
                    </span>
                </div>

                <Button
                    onClick={handleAdd}
                    disabled={added || isAdding}
                    fullWidth
                    size="sm"
                    variant={added ? 'secondary' : 'primary'}
                >
                    {added ? '✓ Added' : isAdding ? 'Adding...' : '+ Add to My Fables'}
                </Button>
            </div>
        </div>
    );
};

export default RecommendationCard;
