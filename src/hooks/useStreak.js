import { useEffect, useState } from 'react';
import api from '../services/api';

/**
 * Hook to fetch and calculate streaks from backend
 * Note: Backend now handles all streak logic
 */
export const useStreak = (userId) => {
    const [currentStreak, setCurrentStreak] = useState(0);
    const [bestStreak, setBestStreak] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStreaks = async () => {
            if (!userId) return;

            try {
                // Get today's data which includes streak info
                const data = await api.getTodayLog();
                setCurrentStreak(data.user.currentStreak);
                setBestStreak(data.user.bestStreak);
            } catch (error) {
                console.error('Error fetching streaks:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStreaks();
    }, [userId]);

    return { currentStreak, bestStreak, loading };
};
