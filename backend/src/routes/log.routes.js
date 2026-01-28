import express from 'express';
import {
    getLogByDate,
    getLogRange,
    getTodayLog,
    recalculateStreak,
    toggleHabit,
    updateIdentity
} from '../controllers/log.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.get('/today', getTodayLog);
router.post('/toggle', toggleHabit);
router.get('/range', getLogRange);
router.post('/recalculate-streak', recalculateStreak);
router.put('/identity', updateIdentity);
router.get('/:date', getLogByDate);

export default router;
