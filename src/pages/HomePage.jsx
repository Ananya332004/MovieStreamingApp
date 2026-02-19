import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import { getTrending, getPopular, getTopRated, getUpcoming } from '../services/tmdbService';

export default function HomePage() {
    return (
        <div className="min-h-screen bg-[#141414]" id="home-page">
            <Navbar />

            {/* Hero Banner */}
            <HeroBanner />

            {/* Movie Rows */}
            <div className="-mt-24 relative z-10 pb-20">
                <MovieRow
                    title="🔥 Trending This Week"
                    fetchFunction={getTrending}
                    id="row-trending"
                />
                <MovieRow
                    title="🎬 Popular on CineVault"
                    fetchFunction={getPopular}
                    id="row-popular"
                />
                <MovieRow
                    title="⭐ Top Rated"
                    fetchFunction={getTopRated}
                    id="row-top-rated"
                />
                <MovieRow
                    title="🍿 Upcoming"
                    fetchFunction={getUpcoming}
                    id="row-upcoming"
                />
            </div>

            {/* Footer */}
            <footer className="px-4 md:px-12 py-12 border-t border-gray-800">
                <div className="max-w-[1000px] mx-auto">
                    <p className="text-gray-500 text-sm mb-6">
                        Questions? Call 000-800-919-1694
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-gray-500 mb-8">
                        <a href="#" className="hover:underline">FAQ</a>
                        <a href="#" className="hover:underline">Help Center</a>
                        <a href="#" className="hover:underline">Account</a>
                        <a href="#" className="hover:underline">Media Center</a>
                        <a href="#" className="hover:underline">Investor Relations</a>
                        <a href="#" className="hover:underline">Jobs</a>
                        <a href="#" className="hover:underline">Ways to Watch</a>
                        <a href="#" className="hover:underline">Terms of Use</a>
                        <a href="#" className="hover:underline">Privacy</a>
                        <a href="#" className="hover:underline">Cookie Preferences</a>
                        <a href="#" className="hover:underline">Corporate Information</a>
                        <a href="#" className="hover:underline">Contact Us</a>
                    </div>
                    <p className="text-gray-600 text-xs">
                        © 2026 CineVault. Powered by TMDb API. Not affiliated with Netflix.
                    </p>
                </div>
            </footer>
        </div>
    );
}
