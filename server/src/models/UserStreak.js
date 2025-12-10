const mongoose = require('mongoose');

const UserStreakSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    currentStreak: {
        type: Number,
        default: 0
    },
    longestStreak: {
        type: Number,
        default: 0
    },
    lastActivityDate: {
        type: Date,
        default: null
    },
    // Track achievements added per day for quests
    achievementsToday: {
        type: Number,
        default: 0
    },
    achievementsThisWeek: {
        type: Number,
        default: 0
    },
    weekStartDate: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('UserStreak', UserStreakSchema);
