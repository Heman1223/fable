const UserStreak = require('../models/UserStreak');

/**
 * Get or create user streak record
 */
const getOrCreateStreak = async (userId) => {
    let streak = await UserStreak.findOne({ userId });
    if (!streak) {
        streak = new UserStreak({ userId });
        await streak.save();
    }
    return streak;
};

/**
 * Check if two dates are on the same day
 */
const isSameDay = (date1, date2) => {
    return date1.toDateString() === date2.toDateString();
};

/**
 * Check if date1 is exactly one day before date2
 */
const isYesterday = (date1, date2) => {
    const yesterday = new Date(date2);
    yesterday.setDate(yesterday.getDate() - 1);
    return isSameDay(date1, yesterday);
};

/**
 * Get the start of the current week (Monday)
 */
const getWeekStart = () => {
    const now = new Date();
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const weekStart = new Date(now.setDate(diff));
    weekStart.setHours(0, 0, 0, 0);
    return weekStart;
};

/**
 * Update streak when user adds an achievement
 */
const updateStreak = async (userId) => {
    const streak = await getOrCreateStreak(userId);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastActivity = streak.lastActivityDate ? new Date(streak.lastActivityDate) : null;

    // Reset week counts if it's a new week
    const weekStart = getWeekStart();
    if (!streak.weekStartDate || new Date(streak.weekStartDate) < weekStart) {
        streak.weekStartDate = weekStart;
        streak.achievementsThisWeek = 0;
    }

    // Check if this is the first activity today
    if (!lastActivity || !isSameDay(lastActivity, today)) {
        // Reset daily count
        streak.achievementsToday = 0;

        // Update streak
        if (lastActivity && isYesterday(lastActivity, today)) {
            // Consecutive day - increase streak
            streak.currentStreak += 1;
        } else if (!lastActivity || lastActivity < today) {
            // Streak broken or first time
            streak.currentStreak = 1;
        }

        // Update longest streak
        if (streak.currentStreak > streak.longestStreak) {
            streak.longestStreak = streak.currentStreak;
        }
    }

    // Increment daily and weekly counts
    streak.achievementsToday += 1;
    streak.achievementsThisWeek += 1;
    streak.lastActivityDate = new Date();

    await streak.save();
    return streak;
};

/**
 * Get user streak info
 */
const getStreakInfo = async (userId) => {
    const streak = await getOrCreateStreak(userId);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastActivity = streak.lastActivityDate ? new Date(streak.lastActivityDate) : null;

    // Check if streak is still active (activity today or yesterday)
    let isActive = false;
    if (lastActivity) {
        const lastActivityDay = new Date(lastActivity);
        lastActivityDay.setHours(0, 0, 0, 0);
        isActive = isSameDay(lastActivityDay, today) || isYesterday(lastActivityDay, today);
    }

    // Reset week counts if needed
    const weekStart = getWeekStart();
    let weeklyCount = streak.achievementsThisWeek;
    if (!streak.weekStartDate || new Date(streak.weekStartDate) < weekStart) {
        weeklyCount = 0;
    }

    return {
        currentStreak: isActive ? streak.currentStreak : 0,
        longestStreak: streak.longestStreak,
        achievementsToday: isSameDay(lastActivity || new Date(0), today) ? streak.achievementsToday : 0,
        achievementsThisWeek: weeklyCount,
        lastActivityDate: streak.lastActivityDate,
        isActive
    };
};

module.exports = {
    getOrCreateStreak,
    updateStreak,
    getStreakInfo
};
