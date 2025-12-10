const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const AchievementMaster = require('../models/AchievementMaster');
const UserAchievement = require('../models/UserAchievement');
const User = require('../models/User');
const { getRecommendations } = require('../data/recommendationData');

const router = express.Router();

// GET /discover/categories
router.get('/categories', authMiddleware, async (req, res) => {
  try {
    // Get all unique categories from AchievementMaster
    const categories = await AchievementMaster.distinct('category');

    // Get count for each category
    const categoryStats = await Promise.all(
      categories.map(async (category) => {
        const count = await AchievementMaster.countDocuments({ category });
        return { category, count };
      })
    );

    res.json({
      categories: categoryStats.sort((a, b) => b.count - a.count)
    });
  } catch (error) {
    console.error('Fetch Categories Error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// GET /discover/category/:cat
router.get('/category/:cat', authMiddleware, async (req, res) => {
  try {
    const category = req.params.cat;

    const achievements = await AchievementMaster.find({ category })
      .sort({ globalRarity: -1, difficulty: -1 });

    res.json({
      category,
      count: achievements.length,
      achievements
    });
  } catch (error) {
    console.error('Fetch Category Achievements Error:', error);
    res.status(500).json({ error: 'Failed to fetch achievements for category' });
  }
});

// GET /discover/suggestions/:userId
router.get('/suggestions/:userId', authMiddleware, async (req, res) => {
  try {
    const userId = req.params.userId;

    // Placeholder AI recommendation logic
    // In production, this would use collaborative filtering or ML model

    // Get user's completed achievements
    const userAchievements = await UserAchievement.find({ userId })
      .select('category');

    // Get user's favorite categories
    const categoryCounts = {};
    userAchievements.forEach(ach => {
      categoryCounts[ach.category] = (categoryCounts[ach.category] || 0) + 1;
    });

    // Sort categories by frequency
    const topCategories = Object.entries(categoryCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(entry => entry[0]);

    // Recommend achievements from top categories
    let suggestions = [];
    if (topCategories.length > 0) {
      suggestions = await AchievementMaster.find({
        category: { $in: topCategories }
      })
        .limit(10)
        .sort({ globalRarity: -1 });
    } else {
      // Fallback: suggest popular achievements
      suggestions = await AchievementMaster.find()
        .limit(10)
        .sort({ difficulty: -1 });
    }

    res.json({
      message: 'AI-powered suggestions (placeholder)',
      topCategories,
      suggestions
    });
  } catch (error) {
    console.error('Fetch Suggestions Error:', error);
    res.status(500).json({ error: 'Failed to fetch suggestions' });
  }
});

// GET /discover/recommendations - Age and interest-based recommendations
router.get('/recommendations', authMiddleware, async (req, res) => {
  try {
    // Fetch user's age and interests
    const user = await User.findById(req.userId).select('age interests');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Get age from user profile or localStorage (passed as query param)
    const age = user.age || parseInt(req.query.age) || 25;
    const interests = user.interests?.length > 0
      ? user.interests
      : (req.query.interests ? req.query.interests.split(',') : []);

    // Get personalized recommendations
    const recommendations = getRecommendations(age, interests, 12);

    // Also check which ones user already has
    const userAchievements = await UserAchievement.find({ userId: req.userId })
      .select('title name');

    const userFableNames = userAchievements.map(a =>
      (a.title || a.name || '').toLowerCase()
    );

    // Mark recommendations as already owned or not
    const enrichedRecommendations = recommendations.map(rec => ({
      ...rec,
      alreadyOwned: userFableNames.includes(rec.name.toLowerCase())
    }));

    res.json({
      message: 'Personalized recommendations based on age and interests',
      userAge: age,
      userInterests: interests,
      recommendations: enrichedRecommendations
    });
  } catch (error) {
    console.error('Fetch Recommendations Error:', error);
    res.status(500).json({ error: 'Failed to fetch recommendations' });
  }
});

module.exports = router;
