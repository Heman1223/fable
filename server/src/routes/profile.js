const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const User = require('../models/User');
const Badge = require('../models/Badge');
const UserAchievement = require('../models/UserAchievement');
const { getStreakInfo } = require('../services/streakService');
const { getAllBadgesWithStatus, getUserBadges } = require('../services/milestoneService');

const router = express.Router();

// Calculate level from XP (100 XP per level, exponentially scaling)
const calculateLevel = (totalXp) => {
  if (totalXp <= 0) return { level: 1, currentXp: 0, xpForNextLevel: 100 };

  // Level formula: level = floor(sqrt(totalXp / 50)) + 1
  const level = Math.floor(Math.sqrt(totalXp / 50)) + 1;

  // XP needed for current level = 50 * (level - 1)^2
  const xpForCurrentLevel = 50 * Math.pow(level - 1, 2);
  const xpForNextLevel = 50 * Math.pow(level, 2);
  const currentXp = totalXp - xpForCurrentLevel;
  const xpNeeded = xpForNextLevel - xpForCurrentLevel;

  return {
    level,
    currentXp,
    xpForNextLevel: xpNeeded,
    progress: Math.min(100, Math.round((currentXp / xpNeeded) * 100))
  };
};

// GET /profile/me
router.get('/me', authMiddleware, async (req, res) => {
  try {
    // Fetch user
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Fetch badges
    const badges = await Badge.find({ userId: req.userId });

    // Fetch recent achievements for timeline
    const recentAchievements = await UserAchievement.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(10)
      .select('name globalRarity xpEarned category createdAt');

    // Count by rarity and calculate XP by rarity
    const rarityCount = {
      legendary: 0,
      epic: 0,
      rare: 0,
      uncommon: 0,
      common: 0
    };

    const xpByRarity = {
      legendary: 0,
      epic: 0,
      rare: 0,
      uncommon: 0,
      common: 0
    };

    badges.forEach(badge => {
      const tier = badge.tier.toLowerCase();
      if (rarityCount.hasOwnProperty(tier)) {
        rarityCount[tier]++;
      }
    });

    // Calculate XP by rarity from achievements
    const allAchievements = await UserAchievement.find({ userId: req.userId });
    allAchievements.forEach(achievement => {
      const rarity = (achievement.globalRarity || 'common').toLowerCase();
      if (xpByRarity.hasOwnProperty(rarity)) {
        xpByRarity[rarity] += achievement.xpEarned || 0;
      }
    });

    // Calculate level
    const levelInfo = calculateLevel(user.totalXp);

    // Get streak info
    const streakInfo = await getStreakInfo(req.userId);

    res.json({
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl,
      totalXp: user.totalXp,
      level: levelInfo.level,
      currentLevelXp: levelInfo.currentXp,
      xpForNextLevel: levelInfo.xpForNextLevel,
      levelProgress: levelInfo.progress,
      totalBadges: badges.length,
      legendary: rarityCount.legendary,
      epic: rarityCount.epic,
      rare: rarityCount.rare,
      uncommon: rarityCount.uncommon,
      common: rarityCount.common,
      xpByRarity,
      streak: streakInfo,
      recentAchievements,
      memberSince: user.createdAt
    });
  } catch (error) {
    console.error('Fetch Profile Error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// PUT /profile/update - Update user profile (age, interests)
router.put('/update', authMiddleware, async (req, res) => {
  try {
    const { age, interests } = req.body;

    const updateData = {};
    if (age !== undefined) updateData.age = age;
    if (interests !== undefined) updateData.interests = interests;

    const user = await User.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'Profile updated successfully',
      user: {
        name: user.name,
        email: user.email,
        age: user.age,
        interests: user.interests
      }
    });
  } catch (error) {
    console.error('Update Profile Error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// GET /profile/badges - Get all milestone badges with unlock status
router.get('/badges', authMiddleware, async (req, res) => {
  try {
    const allBadges = await getAllBadgesWithStatus(req.userId);
    const unlockedBadges = await getUserBadges(req.userId);

    res.json({
      totalBadges: allBadges.length,
      unlockedCount: unlockedBadges.length,
      badges: allBadges
    });
  } catch (error) {
    console.error('Fetch Badges Error:', error);
    res.status(500).json({ error: 'Failed to fetch badges' });
  }
});

module.exports = router;