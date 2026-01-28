import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in on mount
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');

            if (token) {
                try {
                    const data = await api.getMe();
                    setCurrentUser(data.user);
                } catch (error) {
                    console.error('Auth check failed:', error);
                    api.logout();
                }
            }

            setLoading(false);
        };

        checkAuth();
    }, []);

    // Sign up new user
    const signup = async (email, password) => {
        const data = await api.register(email, password);
        setCurrentUser(data.user);
        return data;
    };

    // Log in existing user
    const login = async (email, password) => {
        const data = await api.login(email, password);
        setCurrentUser(data.user);
        return data;
    };

    // Log out
    const logout = () => {
        api.logout();
        setCurrentUser(null);
    };

    const value = {
        currentUser,
        signup,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
