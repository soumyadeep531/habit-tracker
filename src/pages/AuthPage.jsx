import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Field-level validation states
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [touched, setTouched] = useState({ email: false, password: false });
    const [isFormValid, setIsFormValid] = useState(false);

    const { signup, login } = useAuth();
    const navigate = useNavigate();

    // Email validation regex
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(String(email).toLowerCase());
    };

    // Password validation
    const validatePassword = (password) => {
        if (password.length === 0) {
            return { valid: false, message: '' };
        }
        if (password.length < 8) {
            return { valid: false, message: 'Password must be at least 8 characters' };
        }
        if (!/(?=.*[a-z])/.test(password)) {
            return { valid: false, message: 'Password must contain a lowercase letter' };
        }
        if (!/(?=.*[A-Z])/.test(password)) {
            return { valid: false, message: 'Password must contain an uppercase letter' };
        }
        if (!/(?=.*\d)/.test(password)) {
            return { valid: false, message: 'Password must contain a number' };
        }
        return { valid: true, message: '' };
    };

    // Real-time validation
    useEffect(() => {
        // Email validation
        if (touched.email) {
            if (!email) {
                setEmailError('Email is required');
            } else if (!validateEmail(email)) {
                setEmailError('Please enter a valid email address');
            } else {
                setEmailError('');
            }
        }

        // Password validation (only for signup)
        if (touched.password) {
            if (!password) {
                setPasswordError('Password is required');
            } else if (!isLogin) {
                const validation = validatePassword(password);
                setPasswordError(validation.message);
            } else {
                // For login, just check if password is not empty
                setPasswordError('');
            }
        }

        // Check overall form validity
        const emailValid = email && validateEmail(email);
        const passwordValid = isLogin
            ? password.length > 0
            : validatePassword(password).valid;

        setIsFormValid(emailValid && passwordValid);
    }, [email, password, touched, isLogin]);

    // Handle field blur (mark as touched)
    const handleBlur = (field) => {
        setTouched(prev => ({ ...prev, [field]: true }));
    };

    // Handle tab switch
    const handleTabSwitch = (loginMode) => {
        setIsLogin(loginMode);
        setError('');
        setEmailError('');
        setPasswordError('');
        // Reset form when switching tabs
        setEmail('');
        setPassword('');
        setTouched({ email: false, password: false });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Mark all fields as touched
        setTouched({ email: true, password: true });

        // Clear previous errors
        setError('');

        // Final validation before submission
        if (!validateEmail(email)) {
            setError('Please enter a valid email address');
            return;
        }

        if (!password) {
            setError('Password cannot be empty');
            return;
        }

        if (!isLogin && !validatePassword(password).valid) {
            setError('Please meet all password requirements');
            return;
        }

        setLoading(true);

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await signup(email, password);
            }
            navigate('/dashboard');
        } catch (err) {
            // User-friendly error messages
            const errorMessage = err.message || 'An error occurred';

            if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
                setError('Network error. Please check your connection and try again.');
            } else if (errorMessage.includes('401') || errorMessage.includes('Invalid')) {
                setError('Invalid email or password. Please try again.');
            } else if (errorMessage.includes('already exists')) {
                setError('An account with this email already exists. Please log in.');
            } else {
                setError(errorMessage);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f0f0f] font-inter flex items-center justify-center px-6">
            <div className="max-w-md w-full">
                {/* Logo/Title */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Ultimate Habit Tracker
                    </h1>
                    <p className="text-gray-400">
                        {isLogin ? 'Welcome back' : 'Start building discipline'}
                    </p>
                </div>

                {/* Auth Card */}
                <div className="bg-[#161616] rounded-2xl p-8 border border-gray-800">
                    <div className="flex mb-6 gap-2">
                        <button
                            onClick={() => handleTabSwitch(true)}
                            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${isLogin
                                ? 'bg-white text-black'
                                : 'bg-[#0f0f0f] text-gray-400 border border-gray-800'
                                }`}
                            type="button"
                        >
                            Log In
                        </button>
                        <button
                            onClick={() => handleTabSwitch(false)}
                            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${!isLogin
                                ? 'bg-white text-black'
                                : 'bg-[#0f0f0f] text-gray-400 border border-gray-800'
                                }`}
                            type="button"
                        >
                            Sign Up
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-400">
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onBlur={() => handleBlur('email')}
                                className={`w-full px-4 py-3 bg-[#0f0f0f] border rounded-lg 
                                    text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                                    transition-all ${emailError && touched.email
                                        ? 'border-red-500 focus:ring-red-500'
                                        : 'border-gray-800 focus:ring-white'
                                    }`}
                                placeholder="your@email.com"
                                required
                                autoComplete="email"
                            />
                            {emailError && touched.email && (
                                <p className="mt-1 text-sm text-red-500">{emailError}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-400">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onBlur={() => handleBlur('password')}
                                className={`w-full px-4 py-3 bg-[#0f0f0f] border rounded-lg 
                                    text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                                    transition-all ${passwordError && touched.password
                                        ? 'border-red-500 focus:ring-red-500'
                                        : 'border-gray-800 focus:ring-white'
                                    }`}
                                placeholder="••••••••"
                                required
                                autoComplete={isLogin ? 'current-password' : 'new-password'}
                            />
                            {passwordError && touched.password && (
                                <p className="mt-1 text-sm text-red-500">{passwordError}</p>
                            )}

                            {/* Password requirements for signup */}
                            {!isLogin && (
                                <div className="mt-2 space-y-1">
                                    <p className="text-xs text-gray-500">Password must contain:</p>
                                    <ul className="text-xs space-y-0.5">
                                        <li className={password.length >= 8 ? 'text-green-500' : 'text-gray-500'}>
                                            ✓ At least 8 characters
                                        </li>
                                        <li className={/(?=.*[a-z])/.test(password) ? 'text-green-500' : 'text-gray-500'}>
                                            ✓ One lowercase letter
                                        </li>
                                        <li className={/(?=.*[A-Z])/.test(password) ? 'text-green-500' : 'text-gray-500'}>
                                            ✓ One uppercase letter
                                        </li>
                                        <li className={/(?=.*\d)/.test(password) ? 'text-green-500' : 'text-gray-500'}>
                                            ✓ One number
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>

                        {error && (
                            <div className="bg-red-900/10 border border-red-600 text-red-500 px-4 py-3 rounded-lg text-sm flex items-start gap-2">
                                <span className="text-lg">⚠️</span>
                                <span>{error}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading || !isFormValid}
                            className="w-full py-3 bg-white text-black font-bold rounded-lg 
                                hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed
                                flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>{isLogin ? 'Logging in...' : 'Signing up...'}</span>
                                </>
                            ) : (
                                isLogin ? 'Log In' : 'Sign Up'
                            )}
                        </button>
                    </form>

                    {!isLogin && (
                        <div className="mt-6 p-4 bg-[#0f0f0f] rounded-lg border border-gray-800">
                            <p className="text-sm text-gray-400">
                                By signing up, you commit to tracking your habits daily.
                                <br />
                                <span className="text-white font-semibold">No excuses.</span>
                            </p>
                        </div>
                    )}
                </div>

                {/* Back to Home */}
                <div className="text-center mt-6">
                    <button
                        onClick={() => navigate('/')}
                        className="text-gray-400 hover:text-white transition-colors"
                        type="button"
                    >
                        ← Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
