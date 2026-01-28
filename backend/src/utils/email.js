import sgMail from '@sendgrid/mail';
import dotenv from 'dotenv';

dotenv.config();

// Set the API Key from environment variables
if (process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
} else {
    // Only warn if we are in production or if needed.
}

// Helper to safely send email
const sendEmail = async (msg) => {
    try {
        if (!process.env.SENDGRID_API_KEY) {
            console.warn("⚠️ SENDGRID_API_KEY is not set. Email skipped.");
            return;
        }
        await sgMail.send(msg);
        console.log(`📧 Email sent to ${msg.to}: ${msg.subject}`);
    } catch (error) {
        console.error('❌ Error sending email:', error);
        if (error.response) {
            console.error(error.response.body);
        }
    }
};

// 1️⃣ Daily Reminder
export const sendDailyReminder = async (user) => {
    if (!user.email) return;
    const msg = {
        to: user.email,
        from: process.env.SENDGRID_FROM_EMAIL || 'habits@yourdomain.com',
        subject: `⏰ Time to log your habits, ${user.username}!`,
        html: `
      <p>Hey ${user.username}!</p>
      <p>Don’t break your streak! Log your habits now:</p>
      <a href="${process.env.CLIENT_URL}" style="padding:10px 20px;background:#3b82f6;color:white;text-decoration:none;border-radius:5px;">Track Habits Now</a>
      <p>Your current streak: <strong>${user.currentStreak || 0} days</strong></p>
    `,
    };
    await sendEmail(msg);
};

// 2️⃣ Streak Achievement
export const sendStreakAchievement = async (user, streakDays) => {
    if (!user.email) return;
    const msg = {
        to: user.email,
        from: process.env.SENDGRID_FROM_EMAIL || 'habits@yourdomain.com',
        subject: `🎉 Congratulations! You've hit a ${streakDays}-day streak!`,
        html: `
      <h1>Amazing Discipline!</h1>
      <p>You've maintained a <strong>${streakDays}-day streak</strong>! Keep going!</p>
    `,
    };
    await sendEmail(msg);
};

// 3️⃣ Missed Habit Alert
export const sendMissedHabitAlert = async (user) => {
    if (!user.email) return;
    const msg = {
        to: user.email,
        from: process.env.SENDGRID_FROM_EMAIL || 'habits@yourdomain.com',
        subject: `⚠️ You haven’t logged habits today!`,
        html: `
      <p>Hey ${user.username}, it’s 8 PM and we noticed you haven’t logged your habits yet.</p>
      <p><a href="${process.env.CLIENT_URL}">Log them now</a> to keep your streak alive!</p>
      <p>⚠️ If you miss today, your streak will reset to 0!</p>
    `,
    };
    await sendEmail(msg);
};

// 4️⃣ Weekly Summary
export const sendWeeklySummary = async (user, stats) => {
    if (!user.email) return;
    const { perfectDays, avgCompletion } = stats;
    const msg = {
        to: user.email,
        from: process.env.SENDGRID_FROM_EMAIL || 'habits@yourdomain.com',
        subject: `📊 Your Weekly Habit Report`,
        html: `
      <h1>Weekly Summary (${new Date().toLocaleDateString()})</h1>
      <p>Hey ${user.username}, here’s how you did this week:</p>
      <ul>
        <li>✅ Perfect Days: <strong>${perfectDays}/7</strong></li>
        <li>📈 Avg. Completion: <strong>${avgCompletion.toFixed(1)}%</strong></li>
        <li>🔥 Current Streak: <strong>${user.currentStreak || 0} days</strong></li>
      </ul>
      <p>Keep crushing those habits!</p>
    `,
    };
    await sendEmail(msg);
};

// 5️⃣ Pro Subscription Confirmation
export const sendProConfirmation = async (user) => {
    if (!user.email) return;
    const msg = {
        to: user.email,
        from: process.env.SENDGRID_FROM_EMAIL || 'habits@yourdomain.com',
        subject: `🚀 Welcome to Habit Tracker PRO!`,
        html: `
      <h1>Thank you, ${user.username}!</h1>
      <p>Your subscription to <strong>Habit Tracker PRO</strong> is now active!</p>
      <h3>Your PRO Benefits:</h3>
      <ul>
        <li>✅ Unlimited habits</li>
        <li>📊 Advanced analytics</li>
        <li>📤 Data exports</li>
        <li>❄️ Streak Freeze (1/month)</li>
      </ul>
      <p>Enjoy your disciplined journey!</p>
    `,
    };
    await sendEmail(msg);
};
