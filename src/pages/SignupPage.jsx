import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/authService';
import { FiCheck } from 'react-icons/fi';

export default function SignupPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            register({
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });

            setSuccess(true);

            // Redirect to login after 2 seconds
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen auth-bg flex flex-col" id="signup-page">
            {/* Header */}
            <header className="px-6 md:px-12 py-6">
                <Link to="/" id="signup-logo">
                    <span className="text-[#e50914] font-black text-3xl md:text-4xl tracking-tighter">
                        CINEVAULT
                    </span>
                </Link>
            </header>

            {/* Signup Form */}
            <div className="flex-1 flex items-center justify-center px-4 pb-20">
                <div className="w-full max-w-md bg-black/75 rounded-md px-8 md:px-16 py-12 md:py-16 animate-fade-in-up">
                    <h1 className="text-white text-3xl font-bold mb-2">Sign Up</h1>
                    <p className="text-gray-400 text-sm mb-7">
                        Create your account to start streaming
                    </p>

                    {/* Success Message */}
                    {success && (
                        <div className="bg-green-500/20 border border-green-500 text-green-400 text-sm rounded px-4 py-3 mb-5 flex items-center gap-2 animate-fade-in" id="signup-success">
                            <FiCheck size={18} />
                            Registration successful! Redirecting to login...
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="bg-[#e87c03]/20 border border-[#e87c03] text-[#e87c03] text-sm rounded px-4 py-3 mb-5" id="signup-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full bg-[#333] text-white rounded px-4 py-3.5 text-sm outline-none border border-transparent focus:border-white/30 placeholder-gray-400 transition-colors"
                                id="signup-name"
                            />
                        </div>

                        <div>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-[#333] text-white rounded px-4 py-3.5 text-sm outline-none border border-transparent focus:border-white/30 placeholder-gray-400 transition-colors"
                                id="signup-email"
                            />
                        </div>

                        <div>
                            <input
                                type="password"
                                name="password"
                                placeholder="Password (min. 6 characters)"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength={6}
                                className="w-full bg-[#333] text-white rounded px-4 py-3.5 text-sm outline-none border border-transparent focus:border-white/30 placeholder-gray-400 transition-colors"
                                id="signup-password"
                            />
                        </div>

                        <div>
                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                className="w-full bg-[#333] text-white rounded px-4 py-3.5 text-sm outline-none border border-transparent focus:border-white/30 placeholder-gray-400 transition-colors"
                                id="signup-confirm-password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || success}
                            className="w-full bg-[#e50914] hover:bg-[#f40612] text-white font-bold py-3.5 rounded text-base transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                            id="signup-submit"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25" />
                                        <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" opacity="0.75" />
                                    </svg>
                                    Creating account...
                                </span>
                            ) : (
                                'Sign Up'
                            )}
                        </button>
                    </form>

                    <div className="mt-8">
                        <p className="text-gray-400">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-white hover:underline font-medium"
                                id="signup-login-link"
                            >
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
