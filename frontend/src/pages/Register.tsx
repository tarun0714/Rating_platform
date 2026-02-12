import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, Eye, EyeOff, User, MapPin, UserPlus, Store, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Register: React.FC = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        address: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const getPasswordStrength = (password: string) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
        return strength;
    };

    const passwordStrength = getPasswordStrength(formData.password);
    const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];
    const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (formData.name.length < 20 || formData.name.length > 60) {
            setError('Name must be between 20 and 60 characters');
            return;
        }

        if (formData.password.length < 8 || formData.password.length > 16) {
            setError('Password must be between 8 and 16 characters');
            return;
        }

        if (!/[A-Z]/.test(formData.password) || !/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
            setError('Password must contain at least one uppercase letter and one special character');
            return;
        }

        setIsLoading(true);

        try {
            await register(formData);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-light dark:bg-gradient-dark relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-[450px] max-w-[90vw] relative z-10"
            >
                <div className="glass-card p-10">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
                            <Store className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-5xl font-extrabold text-gradient mb-3 tracking-tight">StoreRate</h1>
                        <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">Create Your Account</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Join us and start rating stores</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-4 py-3 rounded-xl flex items-center gap-2"
                            >
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                <span className="font-medium text-sm">{error}</span>
                            </motion.div>
                        )}

                        <div>
                            <label className="block text-sm font-semibold mb-2.5 text-gray-700 dark:text-gray-200">
                                Full Name <span className="text-gray-500">(20-60 characters)</span>
                            </label>
                            <div className="flex items-center bg-white/90 dark:bg-slate-800/80 border-2 border-slate-200/50 dark:border-slate-700/50 rounded-xl px-4 py-3 focus-within:border-indigo-500 dark:focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all duration-300">
                                <User className="text-gray-400 dark:text-gray-500 w-5 h-5 flex-shrink-0" />
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="flex-1 bg-transparent border-none outline-none px-3 text-gray-700 dark:text-gray-200 placeholder-gray-400 text-sm font-medium"
                                    placeholder="John Doe Smith Johnson"
                                    required
                                    minLength={20}
                                    maxLength={60}
                                />
                            </div>
                            <div className="flex items-center justify-between mt-1.5">
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {formData.name.length}/60 characters
                                </p>
                                {formData.name.length > 0 && (
                                    <span className={`text-xs font-medium ${formData.name.length >= 20 && formData.name.length <= 60
                                        ? 'text-green-600 dark:text-green-400'
                                        : 'text-red-600 dark:text-red-400'
                                        }`}>
                                        {formData.name.length >= 20 && formData.name.length <= 60 ? '✓ Valid' : '✗ Invalid'}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2.5 text-gray-700 dark:text-gray-200">
                                Email Address
                            </label>
                            <div className="flex items-center bg-white/90 dark:bg-slate-800/80 border-2 border-slate-200/50 dark:border-slate-700/50 rounded-xl px-4 py-3 focus-within:border-indigo-500 dark:focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all duration-300">
                                <Mail className="text-gray-400 dark:text-gray-500 w-5 h-5 flex-shrink-0" />
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="flex-1 bg-transparent border-none outline-none px-3 text-gray-700 dark:text-gray-200 placeholder-gray-400 text-sm font-medium"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2.5 text-gray-700 dark:text-gray-200">
                                Password <span className="text-gray-500">(8-16 characters)</span>
                            </label>
                            <div className="flex items-center bg-white/90 dark:bg-slate-800/80 border-2 border-slate-200/50 dark:border-slate-700/50 rounded-xl px-4 py-3 focus-within:border-indigo-500 dark:focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all duration-300">
                                <Lock className="text-gray-400 dark:text-gray-500 w-5 h-5 flex-shrink-0" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="flex-1 bg-transparent border-none outline-none px-3 text-gray-700 dark:text-gray-200 placeholder-gray-400 text-sm font-medium"
                                    placeholder="Enter a strong password"
                                    required
                                    minLength={8}
                                    maxLength={16}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors focus:outline-none"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            {formData.password && (
                                <div className="mt-3">
                                    <div className="flex gap-1.5 mb-2">
                                        {[0, 1, 2, 3].map((i) => (
                                            <div
                                                key={i}
                                                className={`h-2 flex-1 rounded-full transition-all ${i < passwordStrength
                                                    ? strengthColors[passwordStrength - 1]
                                                    : 'bg-gray-200 dark:bg-gray-700'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                                        Password Strength: <span className={`${passwordStrength === 4 ? 'text-green-600 dark:text-green-400' :
                                            passwordStrength === 3 ? 'text-yellow-600 dark:text-yellow-400' :
                                                passwordStrength === 2 ? 'text-orange-600 dark:text-orange-400' :
                                                    'text-red-600 dark:text-red-400'
                                            }`}>
                                            {strengthLabels[passwordStrength - 1] || 'Too weak'}
                                        </span>
                                    </p>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2.5 text-gray-700 dark:text-gray-200">
                                Address <span className="text-gray-500 font-normal">(Optional)</span>
                            </label>
                            <div className="flex items-center bg-white/90 dark:bg-slate-800/80 border-2 border-slate-200/50 dark:border-slate-700/50 rounded-xl px-4 py-3 focus-within:border-indigo-500 dark:focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all duration-300">
                                <MapPin className="text-gray-400 dark:text-gray-500 w-5 h-5 flex-shrink-0" />
                                <input
                                    type="text"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="flex-1 bg-transparent border-none outline-none px-3 text-gray-700 dark:text-gray-200 placeholder-gray-400 text-sm font-medium"
                                    placeholder="123 Main Street, City, State"
                                    maxLength={400}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-gradient flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-8"
                        >
                            {isLoading ? (
                                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                            ) : (
                                <>
                                    <UserPlus className="w-5 h-5" />
                                    <span>Create Account</span>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-gray-600 dark:text-gray-400">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold transition-colors underline-offset-2 hover:underline"
                            >
                                Sign in here
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
