const mongoose = require('mongoose');

const MilestoneBadgeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    badgeType: {
        type: String,
        required: true,
        // e.g., 'fable_count', 'streak', 'level', 'category_master'
    },
    badgeId: {
        type: String,
        required: true,
        // e.g., 'fables_5', 'fables_50', 'streak_7', 'level_10'
    },
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    icon: {
        type: String,
        required: true
    },
    rarity: {
        type: String,
        enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'],
        required: true
    },
    unlockedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Compound index to prevent duplicate badges
MilestoneBadgeSchema.index({ userId: 1, badgeId: 1 }, { unique: true });

module.exports = mongoose.model('MilestoneBadge', MilestoneBadgeSchema);
