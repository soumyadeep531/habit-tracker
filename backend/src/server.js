import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';

// Import routes
import cron from 'node-cron';
import DailyLog from './models/DailyLog.js';
import User from './models/User.js';
import authRoutes from './routes/auth.routes.js';
import habitRoutes from './routes/habit.routes.js';
import logRoutes from './routes/log.routes.js';
import { sendDailyReminder, sendMissedHabitAlert, sendWeeklySummary } from './utils/email.js';

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

// Initialize Express app
const app = express();

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging (development)
if (process.env.NODE_ENV === 'development') {
    app.use((req, res, next) => {
        console.log(`${req.method} ${req.path}`);
        next();
    });
}

// API Routes (must come before static files)
app.use('/api/auth', authRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/logs', logRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Ultimate Habit Tracker API - NO MERCY System',
        timestamp: new Date().toISOString()
    });
});

// Serve static files from React build (production only)
if (process.env.NODE_ENV === 'production') {
    const frontendPath = path.join(__dirname, '../../dist');
    app.use(express.static(frontendPath));

    // Handle React Router - send all non-API requests to index.html
    app.get('*', (req, res) => {
        res.sendFile(path.join(frontendPath, 'index.html'));
    });
} else {
    // Development mode - frontend runs separately on Vite
    app.use((req, res) => {
        res.status(404).json({ message: 'Route not found' });
    });
}

// Error handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// -----------------------------------------------------------------------------
// CRON JOBS (Scheduled Tasks)
// -----------------------------------------------------------------------------

// 1. Daily Reminder (Every day at 8:00 AM)
cron.schedule('0 8 * * *', async () => {
    try {
        console.log('⏰ Running Daily Reminder Cron...');
        const users = await User.find({});
        let count = 0;
        for (const user of users) {
            // Future: Check user.emailPreferences.dailyReminders
            if (user.email) {
                await sendDailyReminder(user);
                count++;
            }
        }
        console.log(`✅ Sent daily reminders to ${count} users.`);
    } catch (error) {
        console.error('❌ Error in Daily Reminder Cron:', error);
    }
});

// 2. Missed Habit Alert (Every day at 8:00 PM)
cron.schedule('0 20 * * *', async () => {
    try {
        console.log('⚠️ Running Missed Habit Alert Cron...');
        const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        const users = await User.find({});
        let count = 0;

        for (const user of users) {
            // Check if user logged habits TODAY
            const todayLog = await DailyLog.findOne({
                userId: user._id,
                date: today
            });

            // If NO log exists → send alert
            if (!todayLog && user.email) {
                await sendMissedHabitAlert(user);
                count++;
            }
        }
        console.log(`✅ Sent missed habit alerts to ${count} users.`);
    } catch (error) {
        console.error('❌ Error in Missed Habit Cron:', error);
    }
});

// 3. Weekly Summary (Sundays at 9:00 AM)
cron.schedule('0 9 * * 0', async () => {
    try {
        console.log('📊 Running Weekly Summary Cron...');
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const users = await User.find({});
        let count = 0;

        for (const user of users) {
            if (user.email) {
                // Get logs from last 7 days
                const logs = await DailyLog.find({
                    userId: user._id,
                    date: { $gte: oneWeekAgo.toISOString().split('T')[0] }
                });

                // Calculate stats
                const perfectDays = logs.filter(l => l.completionPercent === 100).length;
                const avgCompletion = logs.length > 0
                    ? logs.reduce((sum, l) => sum + l.completionPercent, 0) / logs.length
                    : 0;

                await sendWeeklySummary(user, { perfectDays, avgCompletion });
                count++;
            }
        }
        console.log(`✅ Sent weekly summaries to ${count} users.`);
    } catch (error) {
        console.error('❌ Error in Weekly Summary Cron:', error);
    }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`
  ╔═══════════════════════════════════════════════════════╗
  ║                                                       ║
  ║   🔥 ULTIMATE HABIT TRACKER API - NO MERCY SYSTEM    ║
  ║                                                       ║
  ║   Server running on port ${PORT}                        ║
  ║   Environment: ${process.env.NODE_ENV || 'development'}                            ║
  ║                                                       ║
  ║   Discipline over motivation. Every. Single. Day.    ║
  ║                                                       ║
  ╚═══════════════════════════════════════════════════════╝
  `);
});

export default app;
