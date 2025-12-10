const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const User = require('../models/User');
const UserAchievement = require('../models/UserAchievement');
const AchievementMaster = require('../models/AchievementMaster');
const { classifyAchievement } = require('../services/aiClassifier');
const { createBadge } = require('../services/badgeService');
const { calculateXP, addXPToUser } = require('../services/xpService');
const { updateStreak } = require('../services/streakService');
const { checkAndAwardMilestones } = require('../services/milestoneService');

const router = express.Router();

// Helper function to get stats for milestone checking
const getUserStats = async (userId) => {
  const fableCount = await UserAchievement.countDocuments({ userId });
  const legendaryCount = await UserAchievement.countDocuments({ userId, globalRarity: 'Legendary' });
  const user = await User.findById(userId);
  const level = user ? Math.floor(Math.sqrt(user.totalXp / 50)) + 1 : 1;
  return { fableCount, legendaryCount, level };
};

// POST /achievements/submit
router.post('/submit', authMiddleware, async (req, res) => {
  try {
    let { achievementText, proofUrl } = req.body;

    if (!achievementText) {
      return res.status(400).json({ error: 'Achievement text is required' });
    }

    achievementText = String(achievementText);

    // Step 1: AI Classification
    const classification = await classifyAchievement(achievementText);
    console.log('Route received classification:', JSON.stringify(classification));

    // Step 2: Calculate XP based on rarity
    const xpEarned = calculateXP(classification.global_rarity);

    const userAchievement = new UserAchievement({
      userId: req.userId,
      name: classification.normalized_achievement,
      category: classification.category,
      globalRarity: classification.global_rarity,
      difficulty: classification.difficulty_score,
      proofUrl: proofUrl || null,
      isCustom: true,
      xpEarned: xpEarned
    });

    await userAchievement.save();

    // Step 3: Create Badge
    const badge = await createBadge(
      req.userId,
      userAchievement._id,
      classification.global_rarity,
      userAchievement.name,
      classification.category
    );

    // Step 4: Add XP to user's total
    const totalXp = await addXPToUser(User, req.userId, xpEarned);

    // Step 5: Update streak
    const streakInfo = await updateStreak(req.userId);

    // Step 6: Check for milestone badges
    const stats = await getUserStats(req.userId);
    stats.currentStreak = streakInfo.currentStreak;
    const newMilestoneBadges = await checkAndAwardMilestones(req.userId, stats);

    res.status(201).json({
      message: 'Achievement submitted successfully',
      achievement: userAchievement,
      badge: badge,
      xpEarned,
      totalXp,
      streak: streakInfo.currentStreak,
      newMilestoneBadges: newMilestoneBadges
    });
  } catch (error) {
    console.error('Submit Achievement Error:', error);
    res.status(500).json({ error: 'Failed to submit achievement' });
  }
});

// POST /achievements/quick-add - Add fable from recommendations
router.post('/quick-add', authMiddleware, async (req, res) => {
  try {
    const { title, description, category, rarity, proofUrl } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    // Calculate XP based on rarity
    const xpEarned = calculateXP(rarity || 'Common');

    // Determine difficulty from rarity
    const rarityToDifficulty = {
      'Common': 1,
      'Uncommon': 2,
      'Rare': 3,
      'Epic': 4,
      'Legendary': 5
    };

    // Create UserAchievement
    const userAchievement = new UserAchievement({
      userId: req.userId,
      name: title,
      title: title,
      description: description || title,
      category: category || 'General',
      globalRarity: rarity || 'Common',
      difficulty: rarityToDifficulty[rarity] || 2,
      proofUrl: proofUrl || null,
      isCustom: false,
      xpEarned: xpEarned
    });

    await userAchievement.save();

    // Create Badge
    const badge = await createBadge(
      req.userId,
      userAchievement._id,
      rarity || 'Common',
      title,
      category || 'General'
    );

    // Add XP to user
    const totalXp = await addXPToUser(User, req.userId, xpEarned);

    // Update streak
    const streakInfo = await updateStreak(req.userId);

    // Check for milestone badges
    const stats = await getUserStats(req.userId);
    stats.currentStreak = streakInfo.currentStreak;
    const newMilestoneBadges = await checkAndAwardMilestones(req.userId, stats);

    res.status(201).json({
      message: 'Fable added successfully',
      achievement: userAchievement,
      badge: badge,
      xpEarned,
      totalXp,
      streak: streakInfo.currentStreak,
      newMilestoneBadges: newMilestoneBadges
    });
  } catch (error) {
    console.error('Quick Add Achievement Error:', error);
    res.status(500).json({ error: 'Failed to add fable' });
  }
});

// GET /achievements/my
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const achievements = await UserAchievement.find({ userId: req.userId })
      .sort({ createdAt: -1 });

    res.json({
      count: achievements.length,
      achievements
    });
  } catch (error) {
    console.error('Fetch Achievements Error:', error);
    res.status(500).json({ error: 'Failed to fetch achievements' });
  }
});

// DELETE /achievements/:id
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    // Find the achievement and verify ownership
    const achievement = await UserAchievement.findById(id);

    if (!achievement) {
      return res.status(404).json({ error: 'Achievement not found' });
    }

    // Ensure the achievement belongs to the requesting user
    if (achievement.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to delete this achievement' });
    }

    // Delete associated badge
    const Badge = require('../models/Badge');
    await Badge.deleteOne({ achievementId: id });

    // Delete the achievement
    await UserAchievement.findByIdAndDelete(id);

    // Optionally: Deduct XP (you can remove this if you want to keep XP)
    const xpToDeduct = calculateXP(achievement.globalRarity);
    await User.findByIdAndUpdate(req.userId, { $inc: { xp: -xpToDeduct } });

    res.json({
      message: 'Achievement deleted successfully',
      deletedId: id
    });
  } catch (error) {
    console.error('Delete Achievement Error:', error);
    res.status(500).json({ error: 'Failed to delete achievement' });
  }
});

module.exports = router;