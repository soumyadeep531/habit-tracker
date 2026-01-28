import DailyLog from '../models/DailyLog.js';
import Habit from '../models/Habit.js';
import User from '../models/User.js';
import { getToday, isPastDate } from '../utils/dateUtils.js';
import { calculateStreak, checkMissedYesterday, updateStreak } from '../utils/streakUtils.js';

const STREAK_MILESTONES = [7, 14, 30, 60, 90, 100, 365];

/**
 * Get today's log with all dashboard data
 * GET /api/logs/today
 */
export const getTodayLog = async (req, res) => {
    try {
        const today = getToday();
        const userId = req.user.id;

        // Get or create today's log
        let log = await DailyLog.findOne({ userId, date: today });

        if (!log) {
            log = await DailyLog.create({
                userId,
                date: today,
                completedHabits: [],
                completionPercent: 0
            });
        }

        // Get all habits
        const habits = await Habit.find({ userId }).sort({ category: 1, createdAt: 1 });

        // Get user data (for streaks)
        const user = await User.findById(userId).select('-password');

        // Check if yesterday was missed
        const yesterdayStatus = await checkMissedYesterday(userId);

        res.json({
            success: true,
            log,
            habits,
            user: {
                identityStatement: user.identityStatement,
                currentStreak: user.currentStreak,
                bestStreak: user.bestStreak,
                isPro: user.isPro
            },
            yesterdayMissed: yesterdayStatus.missed,
            yesterdayPercent: yesterdayStatus.percent
        });
    } catch (error) {
        console.error('Get today log error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

/**
 * Toggle habit completion
 * POST /api/logs/toggle
 */
export const toggleHabit = async (req, res) => {
    try {
        const { habitId } = req.body;
        const today = getToday();
        const userId = req.user.id;

        // Validation
        if (!habitId) {
            return res.status(400).json({ message: 'Habit ID required' });
        }

        // Verify habit belongs to user
        const habit = await Habit.findById(habitId);
        if (!habit || habit.userId.toString() !== userId) {
            return res.status(404).json({ message: 'Habit not found' });
        }

        // Get or create today's log
        let log = await DailyLog.findOne({ userId, date: today });

        if (!log) {
            log = await DailyLog.create({
                userId,
                date: today,
                completedHabits: [],
                completionPercent: 0
            });
        }

        // Toggle habit
        const habitIndex = log.completedHabits.indexOf(habitId);
        if (habitIndex > -1) {
            // Remove habit
            log.completedHabits.splice(habitIndex, 1);
        } else {
            // Add habit
            log.completedHabits.push(habitId);
        }

        // Calculate completion percentage
        const activeHabitsCount = await Habit.countDocuments({ userId, active: true });
        log.completionPercent = activeHabitsCount > 0
            ? Math.round((log.completedHabits.length / activeHabitsCount) * 100)
            : 0;

        await log.save();

        // Update streak (NO MERCY logic)
        const user = await User.findById(userId);
        await updateStreak(user, log.completionPercent);

        // Check for streak milestone
        if (STREAK_MILESTONES.includes(user.currentStreak) && user.email) {
            await sendStreakAchievement(user, user.currentStreak);
        }

        res.json({
            success: true,
            log,
            currentStreak: user.currentStreak,
            bestStreak: user.bestStreak
        });
    } catch (error) {
        console.error('Toggle habit error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

/**
 * Get log for specific date (read-only for past dates)
 * GET /api/logs/:date
 */
export const getLogByDate = async (req, res) => {
    try {
        const { date } = req.params;
        const userId = req.user.id;

        const log = await DailyLog.findOne({ userId, date });

        if (!log) {
            return res.status(404).json({ message: 'No log found for this date' });
        }

        // Check if date is in the past
        const isLocked = isPastDate(date);

        res.json({
            success: true,
            log,
            locked: isLocked
        });
    } catch (error) {
        console.error('Get log by date error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

/**
 * Get logs for date range (for analytics/history)
 * GET /api/logs/range?start=YYYY-MM-DD&end=YYYY-MM-DD
 */
export const getLogRange = async (req, res) => {
    try {
        const { start, end } = req.query;
        const userId = req.user.id;

        if (!start || !end) {
            return res.status(400).json({ message: 'Start and end dates required' });
        }

        const logs = await DailyLog.find({
            userId,
            date: { $gte: start, $lte: end }
        }).sort({ date: -1 });

        res.json({
            success: true,
            logs
        });
    } catch (error) {
        console.error('Get log range error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

/**
 * Recalculate streak (admin/recovery function)
 * POST /api/logs/recalculate-streak
 */
export const recalculateStreak = async (req, res) => {
    try {
        const userId = req.user.id;

        const streakData = await calculateStreak(userId);

        const user = await User.findById(userId);
        user.currentStreak = streakData.currentStreak;
        user.bestStreak = streakData.bestStreak;
        await user.save();

        if (STREAK_MILESTONES.includes(user.currentStreak) && user.email) {
            await sendStreakAchievement(user, user.currentStreak);
        }

        res.json({
            success: true,
            currentStreak: user.currentStreak,
            bestStreak: user.bestStreak
        });
    } catch (error) {
        console.error('Recalculate streak error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

/**
 * Update identity statement
 * PUT /api/logs/identity
 */
export const updateIdentity = async (req, res) => {
    try {
        const { identityStatement } = req.body;
        const userId = req.user.id;

        if (!identityStatement) {
            return res.status(400).json({ message: 'Identity statement required' });
        }

        const user = await User.findById(userId);
        user.identityStatement = identityStatement;
        await user.save();

        res.json({
            success: true,
            identityStatement: user.identityStatement
        });
    } catch (error) {
        console.error('Update identity error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
