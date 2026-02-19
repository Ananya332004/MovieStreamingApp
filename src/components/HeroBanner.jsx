import { useState, useEffect } from 'react';
import { FiPlay, FiInfo } from 'react-icons/fi';
import { getTrending } from '../services/tmdbService';
import { IMG_BASE } from '../config/api';

export default function HeroBanner() {
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHero = async () => {
            try {
                const data = await getTrending('day');
                if (data.results?.length > 0) {
                    // Pick a random movie from top 5
                    const top = data.results.slice(0, 5);
                    setMovie(top[Math.floor(Math.random() * top.length)]);
                }
            } catch (err) {
                console.error('Failed to load hero banner:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchHero();
    }, []);

    if (loading) {
        return (
            <div className="w-full h-[85vh] skeleton" />
        );
    }

    if (!movie) return null;

    const backdropUrl = movie.backdrop_path
        ? `${IMG_BASE}/original${movie.backdrop_path}`
        : '';

    return (
        <div className="relative w-full h-[85vh] mb-4" id="hero-banner">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backdropUrl})` }}
            />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 hero-gradient" />
            <div className="absolute inset-0 hero-gradient-left" />

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-end h-full px-4 md:px-12 pb-32 max-w-2xl animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight drop-shadow-lg">
                    {movie.title || movie.name}
                </h1>

                <p className="text-sm md:text-base text-gray-200 mb-6 line-clamp-3 leading-relaxed drop-shadow-md">
                    {movie.overview}
                </p>

                <div className="flex items-center gap-2 mb-4">
                    <span className="text-green-400 font-bold text-sm">
                        {Math.round((movie.vote_average || 0) * 10)}% Match
                    </span>
                    <span className="text-gray-400 text-sm">
                        {movie.release_date?.split('-')[0] || ''}
                    </span>
                    <span className="border border-gray-500 text-gray-400 text-[10px] px-1.5 py-0.5 rounded">
                        HD
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        className="flex items-center gap-2 bg-white text-black font-bold px-6 md:px-8 py-2.5 rounded text-sm hover:bg-gray-200 transition-colors"
                        id="hero-play-btn"
                    >
                        <FiPlay size={20} fill="black" />
                        Play
                    </button>
                    <button
                        className="flex items-center gap-2 bg-gray-500/60 text-white font-semibold px-6 md:px-8 py-2.5 rounded text-sm hover:bg-gray-500/40 transition-colors backdrop-blur-sm"
                        id="hero-info-btn"
                    >
                        <FiInfo size={20} />
                        More Info
                    </button>
                </div>
            </div>
        </div>
    );
}
