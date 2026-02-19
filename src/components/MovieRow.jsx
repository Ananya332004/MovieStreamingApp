import { useState, useEffect, useRef } from 'react';
import { FiChevronLeft, FiChevronRight, FiPlay, FiStar } from 'react-icons/fi';
import { IMG_BASE } from '../config/api';

export default function MovieRow({ title, fetchFunction, id }) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hoveredMovie, setHoveredMovie] = useState(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await fetchFunction();
                setMovies(data.results || []);
            } catch (err) {
                console.error(`Failed to load ${title}:`, err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [fetchFunction, title]);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const amount = scrollRef.current.clientWidth * 0.75;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -amount : amount,
                behavior: 'smooth',
            });
        }
    };

    if (loading) {
        return (
            <div className="mb-10 px-4 md:px-12" id={id}>
                <div className="h-6 w-48 skeleton rounded mb-4" />
                <div className="flex gap-2">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="flex-shrink-0 w-[160px] md:w-[200px] h-[240px] md:h-[300px] skeleton rounded" />
                    ))}
                </div>
            </div>
        );
    }

    if (movies.length === 0) return null;

    return (
        <div className="mb-10 movie-row-container group" id={id}>
            {/* Title */}
            <h2 className="text-lg md:text-xl font-bold text-white px-4 md:px-12 mb-3 flex items-center gap-2">
                {title}
                <span className="text-[#e50914] text-sm font-normal opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    Explore All →
                </span>
            </h2>

            {/* Scroll Container */}
            <div className="relative">
                {/* Left Arrow */}
                <button
                    onClick={() => scroll('left')}
                    className="row-arrow absolute left-0 top-0 bottom-0 w-12 md:w-14 bg-black/60 hover:bg-black/80 z-20 flex items-center justify-center text-white transition-all rounded-r"
                    id={`${id}-scroll-left`}
                >
                    <FiChevronLeft size={28} />
                </button>

                {/* Movies */}
                <div
                    ref={scrollRef}
                    className="flex gap-1.5 md:gap-2 overflow-x-auto scrollbar-hide px-4 md:px-12 py-2"
                >
                    {movies.map((movie) => (
                        <div
                            key={movie.id}
                            className="flex-shrink-0 w-[140px] md:w-[185px] relative movie-card rounded overflow-hidden cursor-pointer group/card"
                            onMouseEnter={() => setHoveredMovie(movie.id)}
                            onMouseLeave={() => setHoveredMovie(null)}
                            id={`movie-${movie.id}`}
                        >
                            {/* Poster */}
                            <img
                                src={
                                    movie.poster_path
                                        ? `${IMG_BASE}/w342${movie.poster_path}`
                                        : 'https://via.placeholder.com/342x513/1a1a1a/666666?text=No+Image'
                                }
                                alt={movie.title || movie.name}
                                className="w-full h-[210px] md:h-[278px] object-cover"
                                loading="lazy"
                            />

                            {/* Hover Overlay */}
                            {hoveredMovie === movie.id && (
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent flex flex-col justify-end p-3 animate-fade-in">
                                    <h3 className="text-white text-sm font-bold leading-tight mb-1 line-clamp-2">
                                        {movie.title || movie.name}
                                    </h3>

                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-green-400 text-xs font-bold">
                                            {Math.round((movie.vote_average || 0) * 10)}%
                                        </span>
                                        <span className="text-gray-400 text-xs">
                                            {movie.release_date?.split('-')[0] || ''}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors">
                                            <FiPlay size={12} fill="black" className="text-black ml-0.5" />
                                        </button>
                                        <div className="flex items-center gap-1 text-yellow-400 text-xs">
                                            <FiStar size={12} fill="currentColor" />
                                            {movie.vote_average?.toFixed(1)}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Right Arrow */}
                <button
                    onClick={() => scroll('right')}
                    className="row-arrow absolute right-0 top-0 bottom-0 w-12 md:w-14 bg-black/60 hover:bg-black/80 z-20 flex items-center justify-center text-white transition-all rounded-l"
                    id={`${id}-scroll-right`}
                >
                    <FiChevronRight size={28} />
                </button>
            </div>
        </div>
    );
}
