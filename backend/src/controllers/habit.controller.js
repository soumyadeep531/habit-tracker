import Habit from '../models/Habit.js';

const FREE_HABIT_LIMIT = 5;

/**
 * Get all habits for user
 * GET /api/habits
 */
export const getHabits = async (req, res) => {
    try {
        const habits = await Habit.find({ userId: req.user.id }).sort({ createdAt: 1 });

        res.json({
            success: true,
            habits
        });
    } catch (error) {
        console.error('Get habits error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

/**
 * Create new habit
 * POST /api/habits
 */
export const createHabit = async (req, res) => {
    try {
        const { name, category } = req.body;

        // Validation
        if (!name || !category) {
            return res.status(400).json({ message: 'Please provide name and category' });
        }

        const validCategories = ['Health', 'Mindset', 'Productivity', 'Discipline'];
        if (!validCategories.includes(category)) {
            return res.status(400).json({ message: 'Invalid category' });
        }

        // PAYWALL LOGIC - Check free tier limit
        const activeHabitsCount = await Habit.countDocuments({
            userId: req.user.id,
            active: true
        });

        if (!req.user.isPro && activeHabitsCount >= FREE_HABIT_LIMIT) {
            return res.status(403).json({
                message: `Free plan limited to ${FREE_HABIT_LIMIT} habits. Upgrade to Pro for unlimited habits.`,
                paywall: true,
                limit: FREE_HABIT_LIMIT
            });
        }

        // Create habit
        const habit = await Habit.create({
            userId: req.user.id,
            name,
            category,
            active: true
        });

        res.status(201).json({
            success: true,
            habit
        });
    } catch (error) {
        console.error('Create habit error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

/**
 * Update habit
 * PUT /api/habits/:id
 */
export const updateHabit = async (req, res) => {
    try {
        const habit = await Habit.findById(req.params.id);

        if (!habit) {
            return res.status(404).json({ message: 'Habit not found' });
        }

        // Check ownership
        if (habit.userId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        // Update fields
        if (req.body.name) habit.name = req.body.name;
        if (req.body.category) habit.category = req.body.category;
        if (typeof req.body.active !== 'undefined') habit.active = req.body.active;

        await habit.save();

        res.json({
            success: true,
            habit
        });
    } catch (error) {
        console.error('Update habit error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

/**
 * Delete habit
 * DELETE /api/habits/:id
 */
export const deleteHabit = async (req, res) => {
    try {
        const habit = await Habit.findById(req.params.id);

        if (!habit) {
            return res.status(404).json({ message: 'Habit not found' });
        }

        // Check ownership
        if (habit.userId.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        await habit.deleteOne();

        res.json({
            success: true,
            message: 'Habit deleted'
        });
    } catch (error) {
        console.error('Delete habit error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
