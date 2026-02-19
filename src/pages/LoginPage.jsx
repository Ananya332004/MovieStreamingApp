import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/authService';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            login({ email, password });
            navigate('/home');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen auth-bg flex flex-col" id="login-page">
            {/* Header */}
            <header className="px-6 md:px-12 py-6">
                <Link to="/" id="login-logo">
                    <span className="text-[#e50914] font-black text-3xl md:text-4xl tracking-tighter">
                        CINEVAULT
                    </span>
                </Link>
            </header>

            {/* Login Form */}
            <div className="flex-1 flex items-center justify-center px-4 pb-20">
                <div className="w-full max-w-md bg-black/75 rounded-md px-8 md:px-16 py-12 md:py-16 animate-fade-in-up">
                    <h1 className="text-white text-3xl font-bold mb-7">Sign In</h1>

                    {error && (
                        <div className="bg-[#e87c03]/20 border border-[#e87c03] text-[#e87c03] text-sm rounded px-4 py-3 mb-5" id="login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full bg-[#333] text-white rounded px-4 py-3.5 text-sm outline-none border border-transparent focus:border-white/30 placeholder-gray-400 transition-colors"
                                id="login-email"
                            />
                        </div>

                        <div>
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-[#333] text-white rounded px-4 py-3.5 text-sm outline-none border border-transparent focus:border-white/30 placeholder-gray-400 transition-colors"
                                id="login-password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#e50914] hover:bg-[#f40612] text-white font-bold py-3.5 rounded text-base transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                            id="login-submit"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25" />
                                        <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" opacity="0.75" />
                                    </svg>
                                    Signing in...
                                </span>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>

                    <div className="flex items-center justify-between mt-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="accent-[#e50914] w-4 h-4" />
                            <span className="text-gray-400 text-sm">Remember me</span>
                        </label>
                        <a href="#" className="text-gray-400 text-sm hover:underline">
                            Need help?
                        </a>
                    </div>

                    <div className="mt-12">
                        <p className="text-gray-400">
                            New to CineVault?{' '}
                            <Link
                                to="/signup"
                                className="text-white hover:underline font-medium"
                                id="login-signup-link"
                            >
                                Sign up now
                            </Link>
                        </p>

                        <p className="text-gray-500 text-xs mt-4 leading-relaxed">
                            This page is protected by Google reCAPTCHA to ensure you're not a
                            bot.{' '}
                            <a href="#" className="text-blue-500 hover:underline">
                                Learn more.
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
