import React from 'react';
import { colors } from '../utils/colors';

const CategoryStrength = ({ achievements }) => {
    // Calculate category stats from achievements
    const categoryStats = {};

    if (achievements && achievements.length > 0) {
        achievements.forEach(achievement => {
            const category = achievement.category || 'Personal';
            if (!categoryStats[category]) {
                categoryStats[category] = { count: 0, xp: 0 };
            }
            categoryStats[category].count += 1;
            categoryStats[category].xp += achievement.xpEarned || 0;
        });
    }

    // Convert to array and calculate percentages
    const totalCount = Object.values(categoryStats).reduce((sum, cat) => sum + cat.count, 0) || 1;
    const categories = Object.entries(categoryStats)
        .map(([name, data]) => ({
            name,
            count: data.count,
            xp: data.xp,
            percentage: Math.round((data.count / totalCount) * 100),
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 6); // Top 6 categories

    const categoryColors = {
        'Fitness': '#06B6D4',
        'Athletic': '#06B6D4',
        'Learning': '#8B5CF6',
        'Academic': '#8B5CF6',
        'Career': '#EC4899',
        'Professional': '#EC4899',
        'Creative': '#F59E0B',
        'Adventure': '#10B981',
        'Social': '#3B82F6',
        'Travel': '#10B981',
        'Finance': '#F59E0B',
        'Health': '#EF4444',
        'Gaming': '#8B5CF6',
        'Technical': '#06B6D4',
        'Personal': '#A855F7',
    };

    const getColor = (category) => categoryColors[category] || colors.primary;

    if (categories.length === 0) {
        return (
            <div style={{
                background: colors.glass,
                backdropFilter: 'blur(20px)',
                border: `1px solid ${colors.border}`,
                borderRadius: '20px',
                padding: '24px',
                textAlign: 'center',
            }}>
                <div style={{ fontSize: '32px', marginBottom: '12px', opacity: 0.5 }}>◎</div>
                <p style={{ color: colors.textSecondary, margin: 0, fontSize: '14px' }}>
                    Add achievements to see your category strengths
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
                <span style={{ color: colors.epic }}>◈</span> Category Strengths
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {categories.map((category) => (
                    <div key={category.name}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '6px',
                        }}>
                            <span style={{
                                fontSize: '14px',
                                fontWeight: '600',
                                color: colors.textPrimary,
                            }}>
                                {category.name}
                            </span>
                            <span style={{
                                fontSize: '13px',
                                fontWeight: '700',
                                color: getColor(category.name),
                            }}>
                                {category.percentage}%
                            </span>
                        </div>

                        {/* Progress bar */}
                        <div style={{
                            height: '10px',
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderRadius: '5px',
                            overflow: 'hidden',
                            position: 'relative',
                        }}>
                            <div style={{
                                height: '100%',
                                width: `${category.percentage}%`,
                                background: `linear-gradient(90deg, ${getColor(category.name)}80, ${getColor(category.name)})`,
                                borderRadius: '5px',
                                transition: 'width 1s ease-out',
                                boxShadow: `0 0 12px ${getColor(category.name)}40`,
                            }} />
                        </div>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '4px',
                        }}>
                            <span style={{ fontSize: '11px', color: colors.textSecondary }}>
                                {category.count} achievements
                            </span>
                            <span style={{ fontSize: '11px', color: colors.textSecondary }}>
                                {category.xp} XP
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoryStrength;
