const crypto = require('crypto');
const Badge = require('../models/Badge');

/**
 * Badge Service
 * Generates badges with unique properties for achievements
 */

const generateBadgeSeed = () => {
  return crypto.randomBytes(16).toString('hex');
};

const generateUniqueTitle = (achievementName, category) => {
  const titles = [
    `${category} Legend`,
    `Master of ${category}`,
    `${category} Champion`,
    `Supreme ${category} Achiever`,
    `${category} Grandmaster`,
    `Legendary ${category} Hero`
  ];
  
  return titles[Math.floor(Math.random() * titles.length)];
};

const generateBadgeCode = () => {
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `LG-${randomPart}`;
};

const createBadge = async (userId, achievementId, rarity, achievementName, category) => {
  try {
    const badgeSeed = generateBadgeSeed();
    
    let uniqueTitle = null;
    let badgeCode = null;
    
    // Only Legendary badges get unique title and code
    if (rarity === 'Legendary') {
      uniqueTitle = generateUniqueTitle(achievementName, category);
      badgeCode = generateBadgeCode();
    }
    
    const badge = new Badge({
      userId,
      achievementId,
      tier: rarity,
      uniqueTitle,
      badgeSeed,
      badgeCode
    });
    
    await badge.save();
    
    return badge;
  } catch (error) {
    console.error('Badge Creation Error:', error);
    throw new Error('Failed to create badge');
  }
};

module.exports = {
  createBadge,
  generateBadgeSeed,
  generateUniqueTitle,
  generateBadgeCode
};