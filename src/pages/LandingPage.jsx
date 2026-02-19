import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import { isAuthenticated } from '../services/authService';
import { Navigate } from 'react-router-dom';

export default function LandingPage() {
    // If already logged in, go to home
    if (isAuthenticated()) {
        return <Navigate to="/home" replace />;
    }

    return (
        <div className="min-h-screen auth-bg" id="landing-page">
            {/* Header */}
            <header className="flex items-center justify-between px-6 md:px-12 py-6">
                <span className="text-[#e50914] font-black text-3xl md:text-4xl tracking-tighter">
                    CINEVAULT
                </span>
                <Link
                    to="/login"
                    className="bg-[#e50914] hover:bg-[#f40612] text-white font-semibold px-5 py-2 rounded text-sm transition-colors"
                    id="landing-signin"
                >
                    Sign In
                </Link>
            </header>

            {/* Hero */}
            <div className="flex flex-col items-center justify-center text-center px-6 py-20 md:py-32 max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-5xl font-black text-white mb-5 leading-tight animate-fade-in-up">
                    Unlimited movies, TV shows, and more
                </h1>
                <p className="text-lg md:text-xl text-gray-200 mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    Starts at ₹149. Cancel anytime.
                </p>
                <p className="text-base text-gray-300 mb-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    Ready to watch? Enter your email to create or restart your membership.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xl animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <input
                        type="email"
                        placeholder="Email address"
                        className="flex-1 w-full bg-black/60 border border-gray-600 text-white rounded px-5 py-3.5 text-base outline-none focus:border-white/50 placeholder-gray-400 transition-colors"
                        id="landing-email"
                    />
                    <Link
                        to="/signup"
                        className="flex items-center gap-1 bg-[#e50914] hover:bg-[#f40612] text-white font-bold px-7 py-3.5 rounded text-lg whitespace-nowrap transition-colors"
                        id="landing-get-started"
                    >
                        Get Started
                        <FiChevronRight size={22} />
                    </Link>
                </div>
            </div>

            {/* Divider */}
            <div className="h-2 bg-[#232323]" />

            {/* Features */}
            <div className="py-16 md:py-20 px-6">
                <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 text-center">
                    <div className="animate-fade-in-up">
                        <div className="text-4xl mb-4">📺</div>
                        <h3 className="text-white text-xl font-bold mb-2">
                            Watch everywhere
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Stream unlimited movies and TV shows on your phone, tablet,
                            laptop, and TV.
                        </p>
                    </div>
                    <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <div className="text-4xl mb-4">⬇️</div>
                        <h3 className="text-white text-xl font-bold mb-2">
                            Download your shows
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Save your favourites easily and always have something to watch
                            offline.
                        </p>
                    </div>
                    <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="text-4xl mb-4">🎭</div>
                        <h3 className="text-white text-xl font-bold mb-2">
                            Create profiles for kids
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Send children on adventures with their favourite characters in a
                            space made just for them — included in your membership.
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-gray-800 px-6 md:px-12 py-10">
                <p className="text-gray-500 text-xs text-center">
                    © 2026 CineVault. Powered by TMDb API. This product uses the TMDb API but is not endorsed or certified by TMDb.
                </p>
            </footer>
        </div>
    );
}
