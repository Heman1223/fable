import React from 'react';
import { colors } from '../utils/colors';

const UserTitle = ({ level, totalXp, achievements }) => {
    // Title system based on level and achievements
    const getTitleInfo = () => {
        const achievementCount = achievements?.length || 0;

        // Special titles based on achievements
        if (achievementCount >= 100) {
            return { title: 'Mythic', color: colors.legendary, icon: '✦' };
        }
        if (achievementCount >= 50) {
            return { title: 'Elite Achiever', color: colors.epic, icon: '◈' };
        }
        if (achievementCount >= 25) {
            return { title: 'Rising Star', color: colors.rare, icon: '★' };
        }

        // Titles based on level milestones (10, 20, 30, 40, 50)
        if (level >= 50) {
            return { title: 'Legend', color: colors.legendary, icon: '◆' };
        }
        if (level >= 40) {
            return { title: 'Grandmaster', color: colors.legendary, icon: '◆' };
        }
        if (level >= 30) {
            return { title: 'Master', color: colors.epic, icon: '◈' };
        }
        if (level >= 20) {
            return { title: 'Champion', color: colors.epic, icon: '◈' };
        }
        if (level >= 10) {
            return { title: 'Warrior', color: colors.rare, icon: '◇' };
        }

        return { title: 'Apprentice', color: colors.uncommon, icon: '○' };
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
