const MilestoneBadge = require('../models/MilestoneBadge');
const UserAchievement = require('../models/UserAchievement');

/**
 * Milestone Badge Definitions
 * Similar to LeetCode's badge system
 */
const MILESTONE_BADGES = {
    // Fable Count Milestones
    fableCount: [
        {
            id: 'fables_1',
            threshold: 1,
            name: 'First Steps',
            description: 'Add your first fable',
            icon: '🌱',
            rarity: 'Common'
        },
        {
            id: 'fables_5',
            threshold: 5,
            name: 'Getting Started',
            description: 'Collect 5 fables',
            icon: '⭐',
            rarity: 'Common'
        },
        {
            id: 'fables_10',
            threshold: 10,
            name: 'Collector',
            description: 'Collect 10 fables',
            icon: '🏅',
            rarity: 'Uncommon'
        },
        {
            id: 'fables_25',
            threshold: 25,
            name: 'Achiever',
            description: 'Collect 25 fables',
            icon: '🎖️',
            rarity: 'Uncommon'
        },
        {
            id: 'fables_50',
            threshold: 50,
            name: 'Dedicated',
            description: 'Collect 50 fables',
            icon: '🏆',
            rarity: 'Rare'
        },
        {
            id: 'fables_100',
            threshold: 100,
            name: 'Centurion',
            description: 'Collect 100 fables',
            icon: '💎',
            rarity: 'Epic'
        },
        {
            id: 'fables_250',
            threshold: 250,
            name: 'Elite',
            description: 'Collect 250 fables',
            icon: '👑',
            rarity: 'Epic'
        },
        {
            id: 'fables_500',
            threshold: 500,
            name: 'Legendary',
            description: 'Collect 500 fables',
            icon: '🌟',
            rarity: 'Legendary'
        },
        {
            id: 'fables_1000',
            threshold: 1000,
            name: 'Mythic Storyteller',
            description: 'Collect 1000 fables',
            icon: '✨',
            rarity: 'Legendary'
        }
    ],

    // Streak Milestones
    streak: [
        {
            id: 'streak_3',
            threshold: 3,
            name: 'On Fire',
            description: 'Maintain a 3-day streak',
            icon: '🔥',
            rarity: 'Common'
        },
        {
            id: 'streak_7',
            threshold: 7,
            name: 'Week Warrior',
            description: 'Maintain a 7-day streak',
            icon: '🔥',
            rarity: 'Uncommon'
        },
        {
            id: 'streak_30',
            threshold: 30,
            name: 'Monthly Master',
            description: 'Maintain a 30-day streak',
            icon: '💪',
            rarity: 'Rare'
        },
        {
            id: 'streak_100',
            threshold: 100,
            name: 'Unstoppable',
            description: 'Maintain a 100-day streak',
            icon: '⚡',
            rarity: 'Epic'
        },
        {
            id: 'streak_365',
            threshold: 365,
            name: 'Year of Excellence',
            description: 'Maintain a 365-day streak',
            icon: '🏆',
            rarity: 'Legendary'
        }
    ],

    // Level Milestones
    level: [
        {
            id: 'level_10',
            threshold: 10,
            name: 'Rising Warrior',
            description: 'Reach Level 10',
            icon: '⚔️',
            rarity: 'Uncommon'
        },
        {
            id: 'level_20',
            threshold: 20,
            name: 'Champion',
            description: 'Reach Level 20',
            icon: '🛡️',
            rarity: 'Rare'
        },
        {
            id: 'level_30',
            threshold: 30,
            name: 'Master',
            description: 'Reach Level 30',
            icon: '⚜️',
            rarity: 'Rare'
        },
        {
            id: 'level_50',
            threshold: 50,
            name: 'Grandmaster',
            description: 'Reach Level 50',
            icon: '👑',
            rarity: 'Epic'
        },
        {
            id: 'level_100',
            threshold: 100,
            name: 'Legend',
            description: 'Reach Level 100',
            icon: '🌟',
            rarity: 'Legendary'
        }
    ],

    // Rarity Milestones
    legendary: [
        {
            id: 'legendary_1',
            threshold: 1,
            name: 'Legendary Hunter',
            description: 'Earn your first Legendary fable',
            icon: '💫',
            rarity: 'Rare'
        },
        {
            id: 'legendary_5',
            threshold: 5,
            name: 'Legend Seeker',
            description: 'Earn 5 Legendary fables',
            icon: '🌠',
            rarity: 'Epic'
        },
        {
            id: 'legendary_10',
            threshold: 10,
            name: 'Legend Collector',
            description: 'Earn 10 Legendary fables',
            icon: '✨',
            rarity: 'Legendary'
        }
    ]
};

/**
 * Check and award milestone badges for a user
 */
const checkAndAwardMilestones = async (userId, stats) => {
    const { fableCount, currentStreak, level, legendaryCount } = stats;
    const newBadges = [];

    // Check fable count milestones
    for (const badge of MILESTONE_BADGES.fableCount) {
        if (fableCount >= badge.threshold) {
            const awarded = await awardBadgeIfNew(userId, 'fable_count', badge);
            if (awarded) newBadges.push(awarded);
        }
    }

    // Check streak milestones
    if (currentStreak) {
        for (const badge of MILESTONE_BADGES.streak) {
            if (currentStreak >= badge.threshold) {
                const awarded = await awardBadgeIfNew(userId, 'streak', badge);
                if (awarded) newBadges.push(awarded);
            }
        }
    }

    // Check level milestones
    if (level) {
        for (const badge of MILESTONE_BADGES.level) {
            if (level >= badge.threshold) {
                const awarded = await awardBadgeIfNew(userId, 'level', badge);
                if (awarded) newBadges.push(awarded);
            }
        }
    }

    // Check legendary count milestones
    if (legendaryCount) {
        for (const badge of MILESTONE_BADGES.legendary) {
            if (legendaryCount >= badge.threshold) {
                const awarded = await awardBadgeIfNew(userId, 'legendary', badge);
                if (awarded) newBadges.push(awarded);
            }
        }
    }

    return newBadges;
};

/**
 * Award a badge if user doesn't already have it
 */
const awardBadgeIfNew = async (userId, badgeType, badgeInfo) => {
    try {
        // Check if user already has this badge
        const existing = await MilestoneBadge.findOne({
            userId,
            badgeId: badgeInfo.id
        });

        if (existing) {
            return null; // Already has this badge
        }

        // Award new badge
        const newBadge = new MilestoneBadge({
            userId,
            badgeType,
            badgeId: badgeInfo.id,
            name: badgeInfo.name,
            description: badgeInfo.description,
            icon: badgeInfo.icon,
            rarity: badgeInfo.rarity
        });

        await newBadge.save();
        console.log(`🏆 Awarded badge "${badgeInfo.name}" to user ${userId}`);
        return newBadge;
    } catch (error) {
        // Ignore duplicate key errors (race condition prevention)
        if (error.code === 11000) {
            return null;
        }
        console.error('Award Badge Error:', error);
        return null;
    }
};

/**
 * Get all badges for a user
 */
const getUserBadges = async (userId) => {
    return MilestoneBadge.find({ userId }).sort({ unlockedAt: -1 });
};

/**
 * Get all possible badges with unlock status for a user
 */
const getAllBadgesWithStatus = async (userId) => {
    const userBadges = await MilestoneBadge.find({ userId });
    const unlockedIds = new Set(userBadges.map(b => b.badgeId));

    const allBadges = [];

    // Flatten all badge categories
    for (const [category, badges] of Object.entries(MILESTONE_BADGES)) {
        for (const badge of badges) {
            allBadges.push({
                ...badge,
                category,
                unlocked: unlockedIds.has(badge.id),
                unlockedAt: userBadges.find(b => b.badgeId === badge.id)?.unlockedAt || null
            });
        }
    }

    return allBadges;
};

module.exports = {
    MILESTONE_BADGES,
    checkAndAwardMilestones,
    awardBadgeIfNew,
    getUserBadges,
    getAllBadgesWithStatus
};
