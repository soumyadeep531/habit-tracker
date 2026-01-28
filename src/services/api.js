const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

/**
 * API service for Ultimate Habit Tracker backend
 */
class ApiService {
    constructor() {
        this.baseURL = API_URL;
        this.token = localStorage.getItem('token');

        // Log API configuration for debugging
        console.log('🔌 API Service initialized');
        console.log('📍 Base URL:', this.baseURL);
        console.log('🔑 Token present:', !!this.token);
    }

    setToken(token) {
        this.token = token;
        if (token) {
            localStorage.setItem('token', token);
        } else {
            localStorage.removeItem('token');
        }
    }

    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        return headers;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            ...options,
            headers: this.getHeaders(),
        };

        // Log request details for debugging
        console.log(`📤 API Request: ${options.method || 'GET'} ${url}`);

        try {
            const response = await fetch(url, config);

            // Handle network errors
            if (!response) {
                console.error('❌ No response received from server');
                throw new Error('Network error: Unable to reach the server');
            }

            console.log(`📥 Response status: ${response.status} ${response.statusText}`);

            let data;
            try {
                data = await response.json();
            } catch (jsonError) {
                console.error('❌ Failed to parse JSON response:', jsonError);
                // If response is not JSON, create a generic error
                throw new Error(`Server error: ${response.statusText || 'Invalid response'}`);
            }

            if (!response.ok) {
                console.error('❌ API Error:', data);
                // Provide more specific error messages based on status code
                if (response.status === 401) {
                    throw new Error(data.message || 'Invalid credentials');
                } else if (response.status === 409) {
                    throw new Error(data.message || 'Resource already exists');
                } else if (response.status === 404) {
                    throw new Error(data.message || 'Resource not found');
                } else if (response.status >= 500) {
                    throw new Error('Server error: Please try again later');
                } else {
                    throw new Error(data.message || 'API request failed');
                }
            }

            console.log('✅ Request successful');
            return data;
        } catch (error) {
            // Distinguish between network errors and API errors
            if (error.message.includes('fetch') || error.name === 'TypeError') {
                console.error('❌ Network Error:', error);
                console.error('💡 Troubleshooting:');
                console.error('   1. Is the backend server running on port 5002?');
                console.error('   2. Is MongoDB connected?');
                console.error('   3. Check backend terminal for errors');
                throw new Error('Network error: Please check your internet connection');
            }

            console.error('❌ API Error:', error);
            throw error;
        }
    }

    // Auth endpoints
    async register(email, password) {
        const data = await this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
        this.setToken(data.token);
        return data;
    }

    async login(email, password) {
        const data = await this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
        this.setToken(data.token);
        return data;
    }

    async getMe() {
        return this.request('/auth/me');
    }

    logout() {
        this.setToken(null);
    }

    // Habit endpoints
    async getHabits() {
        return this.request('/habits');
    }

    async createHabit(name, category) {
        return this.request('/habits', {
            method: 'POST',
            body: JSON.stringify({ name, category }),
        });
    }

    async updateHabit(id, updates) {
        return this.request(`/habits/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates),
        });
    }

    async deleteHabit(id) {
        return this.request(`/habits/${id}`, {
            method: 'DELETE',
        });
    }

    // Log endpoints
    async getTodayLog() {
        return this.request('/logs/today');
    }

    async toggleHabit(habitId) {
        return this.request('/logs/toggle', {
            method: 'POST',
            body: JSON.stringify({ habitId }),
        });
    }

    async getLogByDate(date) {
        return this.request(`/logs/${date}`);
    }

    async getLogRange(start, end) {
        return this.request(`/logs/range?start=${start}&end=${end}`);
    }

    async updateIdentity(identityStatement) {
        return this.request('/logs/identity', {
            method: 'PUT',
            body: JSON.stringify({ identityStatement }),
        });
    }

    async recalculateStreak() {
        return this.request('/logs/recalculate-streak', {
            method: 'POST',
        });
    }
}

export default new ApiService();
