import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post('/user/register', { email, password });
            navigate('/login'); // Redirect to login on success
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 animate-fade-in relative">
            <div className="max-w-md w-full glass-panel p-8 sm:p-10 rounded-2xl z-10 animate-slide-up hover:shadow-2xl transition-shadow duration-500">
                <div className="mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg transform -rotate-3">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
                    </div>
                    <h2 className="text-center text-3xl font-extrabold text-gray-900 tracking-tight">
                        Join Us
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Create an account and start doing
                    </p>
                </div>

                <form className="space-y-6" onSubmit={handleRegister}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 bg-white/50 border border-gray-200/60 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all duration-300"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-white/50 border border-gray-200/60 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all duration-300"
                                placeholder="Minimum 6 characters"
                                minLength="6"
                            />
                        </div>
                    </div>

                    {error && <div className="p-3 bg-red-50 text-red-600 text-sm font-medium rounded-xl text-center animate-fade-in border border-red-100">{error}</div>}

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 rounded-xl text-white font-bold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-300 shadow-md hover:shadow-lg transform active:scale-95"
                        >
                            {loading ? 'Creating...' : 'Sign Up'}
                        </button>
                    </div>

                    <div className="text-sm border-t border-gray-200/50 pt-6 text-center">
                        <span className="text-gray-500 font-medium">Already signed up?</span>{' '}
                        <Link to="/login" className="font-bold text-indigo-600 hover:text-purple-500 transition-colors">
                            Log in here
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
