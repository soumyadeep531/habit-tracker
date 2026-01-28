import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HabitGroup from '../components/HabitGroup';
import IdentityCard from '../components/IdentityCard';
import ProgressBar from '../components/ProgressBar';
import StatsBar from '../components/StatsBar';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { formatDate } from '../utils/dateUtils';

const Dashboard = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load dashboard data
    useEffect(() => {
        const loadDashboard = async () => {
            if (!currentUser) {
                navigate('/auth');
                return;
            }

            try {
                const data = await api.getTodayLog();
                setDashboardData(data);
            } catch (error) {
                console.error('Error loading dashboard:', error);
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, [currentUser, navigate]);

    // Toggle habit completion
    const toggleHabit = async (habitId) => {
        try {
            const data = await api.toggleHabit(habitId);

            // Update local state
            setDashboardData(prev => ({
                ...prev,
                log: data.log,
                user: {
                    ...prev.user,
                    currentStreak: data.currentStreak,
                    bestStreak: data.bestStreak
                }
            }));
        } catch (error) {
            console.error('Error toggling habit:', error);
        }
    };

    // Save identity statement
    const saveIdentity = async (newStatement) => {
        try {
            await api.updateIdentity(newStatement);
            setDashboardData(prev => ({
                ...prev,
                user: {
                    ...prev.user,
                    identityStatement: newStatement
                }
            }));
        } catch (error) {
            console.error('Error saving identity:', error);
        }
    };

    // Handle logout
    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    if (!dashboardData) return null;

    const { log, habits, user, yesterdayMissed, yesterdayPercent } = dashboardData;
    const activeHabits = habits.filter(h => h.active);
    const completionPercent = log.completionPercent || 0;
    const categories = ['Health', 'Mindset', 'Productivity', 'Discipline'];

    return (
        <div className="min-h-screen bg-[#0f0f0f] font-inter">
            <div className="max-w-4xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-white">Daily Tracker</h1>
                    <div className="flex gap-3">
                        <button
                            onClick={() => navigate('/calendar')}
                            className="px-4 py-2 bg-[#161616] text-white rounded-lg border border-gray-800 
                       hover:bg-gray-900 transition-all text-sm font-semibold"
                        >
                            📅 Calendar
                        </button>
                        <button
                            onClick={() => navigate('/settings')}
                            className="px-4 py-2 bg-[#161616] text-white rounded-lg border border-gray-800 
                       hover:bg-gray-900 transition-all text-sm font-semibold"
                        >
                            Settings
                        </button>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-[#161616] text-white rounded-lg border border-gray-800 
                       hover:bg-gray-900 transition-all text-sm font-semibold"
                        >
                            Log Out
                        </button>
                    </div>
                </div>

                {/* Identity Card */}
                <IdentityCard
                    identityStatement={user.identityStatement}
                    onSave={saveIdentity}
                    userId={currentUser.id}
                />

                {/* Stats Bar */}
                <StatsBar
                    todayPercent={completionPercent}
                    currentStreak={user.currentStreak}
                    bestStreak={user.bestStreak}
                />

                {/* Failure Visibility - NO HIDING */}
                {yesterdayMissed && (
                    <div className="mt-6 bg-red-900/10 border border-red-600 rounded-xl p-4">
                        <p className="text-sm text-red-500">
                            ⚠ Missed Yesterday ({yesterdayPercent}%) — Streak Reset
                        </p>
                    </div>
                )}

                {/* Today's Date */}
                <div className="mt-8 mb-4">
                    <h2 className="text-lg font-semibold text-gray-400">
                        {formatDate(log.date)}
                    </h2>
                </div>

                {/* Progress Bar */}
                <ProgressBar percent={completionPercent} />

                {/* Habit Groups by Category */}
                <div className="mt-8 space-y-4">
                    {categories.map(category => (
                        <HabitGroup
                            key={category}
                            category={category}
                            habits={activeHabits}
                            completedHabits={log.completedHabits.map(id => id.toString())}
                            onToggle={toggleHabit}
                            isLocked={false}
                        />
                    ))}
                </div>

                {/* Accountability Message */}
                <div className="mt-8">
                    {completionPercent === 100 ? (
                        <div className="bg-green-900/10 border border-green-600 rounded-xl p-6 text-center">
                            <p className="text-lg font-bold text-green-500">
                                ✓ Perfect Day. You are becoming who you said you'd be.
                            </p>
                        </div>
                    ) : (
                        <div className="bg-[#161616] border border-gray-800 rounded-xl p-6 text-center">
                            <p className="text-gray-400">
                                {log.completedHabits.length} of {activeHabits.length} habits completed.
                                <br />
                                <span className="text-white font-semibold">Keep going. No excuses.</span>
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
