import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressCalendar from '../components/ProgressCalendar';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

/**
 * CalendarPage - View historical habit completion data
 */
const CalendarPage = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [historicalData, setHistoricalData] = useState({});
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const loadHistoricalData = async () => {
            if (!currentUser) {
                navigate('/auth');
                return;
            }

            try {
                // Get last 90 days of data
                const endDate = new Date();
                const startDate = new Date();
                startDate.setDate(startDate.getDate() - 90);

                const startStr = startDate.toISOString().split('T')[0];
                const endStr = endDate.toISOString().split('T')[0];

                const data = await api.getLogRange(startStr, endStr);

                // Transform data into calendar format
                const calendarData = {};
                let perfectDays = 0;
                let totalDays = 0;
                let totalCompletion = 0;

                data.logs.forEach(log => {
                    const dateKey = log.date.split('T')[0];
                    const completedCount = log.completedHabits.length;
                    const totalCount = data.habits.filter(h => h.active).length;
                    const completionPercent = totalCount > 0
                        ? Math.round((completedCount / totalCount) * 100)
                        : 0;

                    calendarData[dateKey] = {
                        completionPercent,
                        completedCount,
                        totalCount,
                        date: log.date
                    };

                    if (completionPercent === 100) perfectDays++;
                    totalDays++;
                    totalCompletion += completionPercent;
                });

                setHistoricalData(calendarData);
                setStats({
                    perfectDays,
                    totalDays,
                    averageCompletion: totalDays > 0 ? Math.round(totalCompletion / totalDays) : 0
                });
            } catch (error) {
                console.error('Error loading historical data:', error);
            } finally {
                setLoading(false);
            }
        };

        loadHistoricalData();
    }, [currentUser, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
                <div className="text-white text-xl">Loading calendar...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f0f0f] font-inter">
            <div className="max-w-4xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Progress Calendar</h1>
                        <p className="text-gray-400 text-sm mt-1">
                            View your habit completion history
                        </p>
                    </div>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="px-4 py-2 bg-[#161616] text-white rounded-lg border border-gray-800 
                            hover:bg-gray-900 transition-all text-sm font-semibold"
                    >
                        ← Back to Dashboard
                    </button>
                </div>

                {/* Stats Overview */}
                {stats && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="bg-[#161616] border border-gray-800 rounded-xl p-6">
                            <div className="text-gray-400 text-sm mb-2">Perfect Days</div>
                            <div className="text-3xl font-bold text-green-500">
                                {stats.perfectDays}
                            </div>
                            <div className="text-gray-500 text-xs mt-1">
                                100% completion
                            </div>
                        </div>

                        <div className="bg-[#161616] border border-gray-800 rounded-xl p-6">
                            <div className="text-gray-400 text-sm mb-2">Days Tracked</div>
                            <div className="text-3xl font-bold text-white">
                                {stats.totalDays}
                            </div>
                            <div className="text-gray-500 text-xs mt-1">
                                Last 90 days
                            </div>
                        </div>

                        <div className="bg-[#161616] border border-gray-800 rounded-xl p-6">
                            <div className="text-gray-400 text-sm mb-2">Average Completion</div>
                            <div className="text-3xl font-bold text-blue-500">
                                {stats.averageCompletion}%
                            </div>
                            <div className="text-gray-500 text-xs mt-1">
                                Overall performance
                            </div>
                        </div>
                    </div>
                )}

                {/* Calendar Component */}
                <ProgressCalendar historicalData={historicalData} />

                {/* Insights */}
                <div className="mt-6 bg-[#161616] border border-gray-800 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">
                        💡 Calendar Insights
                    </h3>
                    <div className="space-y-3 text-sm">
                        <div className="flex items-start gap-3">
                            <span className="text-green-500 text-lg">✓</span>
                            <div>
                                <div className="text-white font-semibold">Green Days</div>
                                <div className="text-gray-400">
                                    You completed 100% of your habits. Perfect execution.
                                </div>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-yellow-500 text-lg">◐</span>
                            <div>
                                <div className="text-white font-semibold">Yellow Days</div>
                                <div className="text-gray-400">
                                    Partial completion. You did some habits but not all.
                                </div>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-red-500 text-lg">✗</span>
                            <div>
                                <div className="text-white font-semibold">Red Days</div>
                                <div className="text-gray-400">
                                    Missed day. No habits completed. This resets your streak.
                                </div>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-blue-500 text-lg">●</span>
                            <div>
                                <div className="text-white font-semibold">Blue Border</div>
                                <div className="text-gray-400">
                                    Today's date. Your current progress for the day.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Motivation Message */}
                <div className="mt-6 bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-xl p-6 text-center">
                    <p className="text-white font-semibold text-lg mb-2">
                        🔥 Consistency is Everything
                    </p>
                    <p className="text-gray-300 text-sm">
                        Every green day is a step toward becoming who you said you'd be.
                        <br />
                        Keep the streak alive. No excuses.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CalendarPage;
