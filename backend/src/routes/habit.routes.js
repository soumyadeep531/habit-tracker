import express from 'express';
import {
    createHabit,
    deleteHabit,
    getHabits,
    updateHabit
} from '../controllers/habit.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.route('/')
    .get(getHabits)
    .post(createHabit);

router.route('/:id')
    .put(updateHabit)
    .delete(deleteHabit);

export default router;
