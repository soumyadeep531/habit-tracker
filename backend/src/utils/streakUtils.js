import DailyLog from '../models/DailyLog.js';
import { getToday, getYesterday } from './dateUtils.js';

/**
 * NO MERCY STREAK LOGIC
 * - 100% completion = streak continues
 * - Anything less = streak resets to 0
 * - No partial credit
 */
export const updateStreak = async (user, completionPercent) => {
    if (completionPercent === 100) {
        user.currentStreak += 1;
        user.bestStreak = Math.max(user.currentStreak, user.bestStreak);
    } else {
        // NO MERCY - streak resets
        user.currentStreak = 0;
    }

    await user.save();
    return user;
};

/**
 * Calculate current streak by looking back through logs
 * Used when user logs in or for streak recovery
 */
export const calculateStreak = async (userId) => {
    const logs = await DailyLog.find({ userId })
        .sort({ date: -1 })
        .limit(365); // Check last year max

    let currentStreak = 0;
    let bestStreak = 0;
    let tempStreak = 0;

    const today = getToday();
    const yesterday = getYesterday();

    // Check if today is complete
    const todayLog = logs.find(log => log.date === today);
    if (todayLog && todayLog.completionPercent === 100) {
        currentStreak = 1;
        tempStreak = 1;
    } else if (!todayLog) {
        // No log for today yet, check yesterday
        const yesterdayLog = logs.find(log => log.date === yesterday);
        if (yesterdayLog && yesterdayLog.completionPercent === 100) {
            currentStreak = 1;
            tempStreak = 1;
        }
    }

    // Calculate best streak from all logs
    for (let i = 0; i < logs.length; i++) {
        if (logs[i].completionPercent === 100) {
            tempStreak++;
            bestStreak = Math.max(bestStreak, tempStreak);
        } else {
            tempStreak = 0;
        }
    }

    // Continue counting backwards for current streak
    if (currentStreak > 0) {
        for (let i = 1; i < logs.length; i++) {
            if (logs[i].completionPercent === 100) {
                currentStreak++;
            } else {
                break;
            }
        }
    }

    return {
        currentStreak,
        bestStreak: Math.max(bestStreak, currentStreak)
    };
};

/**
 * Check if yesterday was missed (for failure visibility)
 */
export const checkMissedYesterday = async (userId) => {
    const yesterday = getYesterday();
    const yesterdayLog = await DailyLog.findOne({ userId, date: yesterday });

    if (!yesterdayLog) {
        return { missed: true, percent: 0 };
    }

    return {
        missed: yesterdayLog.completionPercent < 100,
        percent: yesterdayLog.completionPercent
    };
};
