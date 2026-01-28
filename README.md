# 🔥 Ultimate Habit Tracker - NO MERCY System

A disciplined habit tracking app with **NO MERCY** streak logic. Complete 100% of your habits daily or your streak resets to 0.

## ✨ Features

- ✅ **Daily Habit Tracking** - Check off habits as you complete them
- 📊 **Progress Calendar** - Visual history with color-coded days
- 🔥 **Streak System** - NO MERCY: 100% completion or streak resets
- 📧 **Email Notifications** - Daily reminders, missed alerts, weekly summaries
- 🎯 **Identity Statement** - Define who you're becoming
- 🔒 **Secure Authentication** - JWT-based user accounts

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally

### Installation

1. **Clone and install dependencies:**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
```

2. **Configure environment:**

Create `backend/.env`:
```env
PORT=5002
MONGO_URI=mongodb://127.0.0.1:27017/habit-maker
JWT_SECRET=your_secret_key_here
NODE_ENV=development

# Optional: Email notifications (SendGrid)
SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=your_verified_email@example.com
CLIENT_URL=http://localhost:5173
```

3. **Start the app:**

```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
npm run dev
```

4. **Open browser:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5002

## 📖 How It Works

### The Golden Rule
> A day is GREEN only when ALL habits are completed (100%)

### Checkbox System
- Click checkbox → Toggles habit completion
- Each day has separate data in MongoDB
- Progress updates in real-time

### Calendar Colors
- 🟩 **Green** - 100% completion (Perfect Day)
- 🟡 **Yellow** - Partial completion (1-99%)
- ⬜ **Red/Dark** - Missed day (0%)

### Streak Logic (NO MERCY)
```
100% completion → Streak continues ✅
<100% completion → Streak resets to 0 ❌
```

## 📧 Email Notifications (Optional)

Set up SendGrid for automated emails:

1. Sign up at [sendgrid.com](https://sendgrid.com) (free tier: 100 emails/day)
2. Verify a sender email
3. Create API key
4. Add to `backend/.env`

**Email Types:**
- ⏰ Daily Reminder (8:00 AM)
- ⚠️ Missed Alert (8:00 PM)
- 📊 Weekly Summary (Sundays 9:00 AM)
- 🎉 Streak Achievements (7, 14, 30, 60, 90, 100, 365 days)

## 🏗️ Tech Stack

**Frontend:**
- React 18
- Vite
- TailwindCSS
- React Router

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- SendGrid (emails)
- node-cron (scheduled tasks)

## 📁 Project Structure

```
habit-maker/
├── src/                    # Frontend React app
│   ├── pages/             # Dashboard, Calendar, Settings
│   ├── components/        # Reusable UI components
│   ├── contexts/          # Auth context
│   └── services/          # API service
├── backend/
│   └── src/
│       ├── server.js      # Express server + cron jobs
│       ├── controllers/   # Business logic
│       ├── models/        # MongoDB schemas
│       ├── routes/        # API endpoints
│       └── utils/         # Email, streak utils
└── README.md
```

## 🎯 Key Concepts

**DailyLog** - One document per day per user
```javascript
{
    date: "2026-01-28",
    completedHabits: ["habit_id_1", "habit_id_2"],
    completionPercent: 40  // (2/5 = 40%)
}
```

**Completion Calculation**
```javascript
completionPercent = (completedHabits / totalActiveHabits) × 100
```

**Streak Update**
```javascript
if (completionPercent === 100) {
    currentStreak += 1
} else {
    currentStreak = 0  // NO MERCY!
}
```

## � Troubleshooting

**"Network error"**
- Ensure backend is running on port 5002
- Check MongoDB is running
- Verify `MONGO_URI` in `.env`

**"Checkbox not updating"**
- Check browser console for errors
- Verify API calls complete successfully
- Check backend terminal for errors

**"Calendar not green at 100%"**
- Refresh the calendar page
- Verify all habits are actually checked
- Check database `completionPercent` value

**"Emails not sending"**
- Verify `SENDGRID_API_KEY` is set
- Ensure sender email is verified in SendGrid
- Check backend console for email errors

## � Deployment

### Backend (Railway/Render)
1. Push code to GitHub
2. Connect repository to Railway
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy `dist` folder
3. Set `VITE_API_URL` to backend URL

## 📄 License

MIT

## 🎯 Philosophy

**Discipline over motivation. Every. Single. Day.**

This app enforces accountability through:
- NO MERCY streak logic (100% or nothing)
- Visible failure tracking
- Daily email reminders
- Historical calendar showing your consistency

Build the identity you claim to have. No excuses.

---

**Made with discipline and zero tolerance for excuses** 🔥
