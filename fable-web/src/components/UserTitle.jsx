import React from 'react';
import { colors } from '../utils/colors';

const UserTitle = ({ level, totalXp, achievements }) => {
    // Title system based on level and achievements
    const getTitleInfo = () => {
        const achievementCount = achievements?.length || 0;

        // Special titles based on achievements
        if (achievementCount >= 100) {
            return { title: 'Legend', color: colors.legendary, icon: '◆' };
        }
        if (achievementCount >= 50) {
            return { title: 'Elite Achiever', color: colors.epic, icon: '◈' };
        }
        if (achievementCount >= 25) {
            return { title: 'Rising Star', color: colors.rare, icon: '★' };
        }

        // Titles based on level
        if (level >= 20) {
            return { title: 'Master', color: colors.legendary, icon: '◆' };
        }
        if (level >= 15) {
            return { title: 'Expert', color: colors.epic, icon: '◈' };
        }
        if (level >= 10) {
            return { title: 'Veteran', color: colors.rare, icon: '◇' };
        }
        if (level >= 5) {
            return { title: 'Apprentice', color: colors.uncommon, icon: '○' };
        }
        if (level >= 2) {
            return { title: 'Beginner', color: colors.common, icon: '•' };
        }

        return { title: 'Newcomer', color: colors.textSecondary, icon: '◦' };
    };

    const titleInfo = getTitleInfo();

    return (
        <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            background: `${titleInfo.color}15`,
            border: `1px solid ${titleInfo.color}40`,
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            color: titleInfo.color,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
        }}>
            <span>{titleInfo.icon}</span>
            <span>{titleInfo.title}</span>
        </div>
    );
};

export default UserTitle;
