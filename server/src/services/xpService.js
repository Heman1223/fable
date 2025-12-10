/**
 * XP Service
 * Calculates XP based on achievement rarity
 */

const XP_VALUES = {
  Common: 10,
  Uncommon: 25,
  Rare: 60,
  Epic: 120,
  Legendary: 250
};

const calculateXP = (rarity) => {
  return XP_VALUES[rarity] || 10;
};

const addXPToUser = async (User, userId, xpAmount) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    
    user.totalXp += xpAmount;
    await user.save();
    
    return user.totalXp;
  } catch (error) {
    console.error('XP Addition Error:', error);
    throw error;
  }
};

module.exports = {
  calculateXP,
  addXPToUser,
  XP_VALUES
};