const mongoose = require('mongoose');

const BadgeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  achievementId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'UserAchievement',
    required: true
  },
  tier: {
    type: String,
    enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'],
    required: true
  },
  uniqueTitle: {
    type: String,
    default: null
  },
  badgeSeed: {
    type: String,
    required: true
  },
  badgeCode: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Badge', BadgeSchema);