import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

const Settings = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const [habits, setHabits] = useState([]);
    const [newHabitName, setNewHabitName] = useState('');
    const [newHabitCategory, setNewHabitCategory] = useState('Health');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const categories = ['Health', 'Mindset', 'Productivity', 'Discipline'];

    useEffect(() => {
        const loadHabits = async () => {
            if (!currentUser) {
                navigate('/auth');
                return;
            }

            try {
                const data = await api.getHabits();
                setHabits(data.habits);
            } catch (error) {
                console.error('Error loading habits:', error);
            } finally {
                setLoading(false);
            }
        };

        loadHabits();
    }, [currentUser, navigate]);

    const addHabit = async () => {
        if (!newHabitName.trim()) return;

        setError('');

        try {
            const data = await api.createHabit(newHabitName, newHabitCategory);
            setHabits([...habits, data.habit]);
            setNewHabitName('');
        } catch (error) {
            // Check if it's a paywall error
            if (error.message.includes('Free plan limited')) {
                setError(error.message);
            } else {
                console.error('Error creating habit:', error);
                setError('Failed to create habit');
            }
        }
    };

    const toggleHabitActive = async (habitId) => {
        const habit = habits.find(h => h._id === habitId);

        try {
            const data = await api.updateHabit(habitId, { active: !habit.active });
            setHabits(habits.map(h => h._id === habitId ? data.habit : h));
        } catch (error) {
            console.error('Error updating habit:', error);
        }
    };

    const deleteHabit = async (habitId) => {
        if (!confirm('Are you sure you want to delete this habit?')) return;

        try {
            await api.deleteHabit(habitId);
            setHabits(habits.filter(h => h._id !== habitId));
        } catch (error) {
            console.error('Error deleting habit:', error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    const activeHabitsCount = habits.filter(h => h.active).length;
    const isPro = currentUser?.isPro || false;

    return (
        <div className="min-h-screen bg-[#0f0f0f] font-inter">
            <div className="max-w-4xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-3xl font-bold text-white">Settings</h1>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="px-4 py-2 bg-[#161616] text-white rounded-lg border border-gray-800 
                     hover:bg-gray-900 transition-all font-semibold"
                    >
                        ← Back to Dashboard
                    </button>
                </div>

                {/* Free Tier Warning */}
                {!isPro && activeHabitsCount >= 5 && (
                    <div className="bg-yellow-900/10 border border-yellow-600 rounded-xl p-4 mb-8">
                        <p className="text-yellow-500 font-semibold">
                            ⚠ Free plan limit reached ({activeHabitsCount}/5 habits)
                        </p>
                        <p className="text-gray-400 text-sm mt-1">
                            Upgrade to Pro for unlimited habits, analytics, and more.
                        </p>
                    </div>
                )}

                {/* Add New Habit */}
                <div className="bg-[#161616] rounded-2xl p-6 border border-gray-800 mb-8">
                    <h2 className="text-2xl font-bold mb-6 text-white">Add New Habit</h2>

                    {error && (
                        <div className="bg-red-900/10 border border-red-600 rounded-lg p-3 mb-4">
                            <p className="text-red-500 text-sm">{error}</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-400">
                                Habit Name
                            </label>
                            <input
                                type="text"
                                value={newHabitName}
                                onChange={(e) => setNewHabitName(e.target.value)}
                                className="w-full px-4 py-3 bg-[#0f0f0f] border border-gray-800 rounded-lg 
                         text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                         focus:ring-white transition-all"
                                placeholder="e.g., Morning Run"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-400">
                                Category
                            </label>
                            <select
                                value={newHabitCategory}
                                onChange={(e) => setNewHabitCategory(e.target.value)}
                                className="w-full px-4 py-3 bg-[#0f0f0f] border border-gray-800 rounded-lg 
                         text-white focus:outline-none focus:ring-2 focus:ring-white transition-all"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <button
                            onClick={addHabit}
                            className="px-6 py-3 bg-white text-black font-bold rounded-lg 
                       hover:bg-gray-200 transition-all"
                        >
                            Add Habit
                        </button>
                    </div>
                </div>

                {/* Manage Habits */}
                <div className="bg-[#161616] rounded-2xl p-6 border border-gray-800">
                    <h2 className="text-2xl font-bold mb-6 text-white">Manage Habits</h2>
                    <div className="space-y-3">
                        {habits.map((habit) => (
                            <div
                                key={habit._id}
                                className={`flex items-center justify-between p-4 rounded-lg border ${habit.active
                                        ? 'bg-[#0f0f0f] border-gray-800'
                                        : 'bg-[#0f0f0f] border-gray-900 opacity-50'
                                    }`}
                            >
                                <div>
                                    <h4 className="text-lg font-semibold text-white">
                                        {habit.name}
                                    </h4>
                                    <p className="text-sm text-gray-500">{habit.category}</p>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => toggleHabitActive(habit._id)}
                                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${habit.active
                                                ? 'bg-[#161616] text-white border border-gray-800 hover:bg-gray-900'
                                                : 'bg-white text-black hover:bg-gray-200'
                                            }`}
                                    >
                                        {habit.active ? 'Deactivate' : 'Activate'}
                                    </button>
                                    <button
                                        onClick={() => deleteHabit(habit._id)}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold 
                             hover:bg-red-700 transition-all"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {habits.length === 0 && (
                        <p className="text-center text-gray-500 py-8">
                            No habits yet. Add your first habit above.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
