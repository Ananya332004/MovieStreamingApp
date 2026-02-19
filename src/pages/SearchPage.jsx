import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiStar, FiPlay } from 'react-icons/fi';
import { searchMovies } from '../services/tmdbService';
import { IMG_BASE } from '../config/api';
import Navbar from '../components/Navbar';

export default function SearchPage() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!query) return;
        const doSearch = async () => {
            setLoading(true);
            try {
                const data = await searchMovies(query);
                setResults(data.results || []);
            } catch (err) {
                console.error('Search failed:', err);
            } finally {
                setLoading(false);
            }
        };
        doSearch();
    }, [query]);

    return (
        <div className="min-h-screen bg-[#141414]" id="search-page">
            <Navbar />

            <div className="pt-24 px-4 md:px-12 pb-20">
                <h1 className="text-white text-2xl font-bold mb-6">
                    {query ? (
                        <>
                            Search results for:{' '}
                            <span className="text-gray-400">"{query}"</span>
                        </>
                    ) : (
                        'Search'
                    )}
                </h1>

                {loading && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="skeleton rounded h-[240px] md:h-[280px]" />
                        ))}
                    </div>
                )}

                {!loading && results.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 animate-fade-in">
                        {results.map((movie) => (
                            <div
                                key={movie.id}
                                className="movie-card rounded overflow-hidden cursor-pointer relative group"
                                id={`search-movie-${movie.id}`}
                            >
                                <img
                                    src={
                                        movie.poster_path
                                            ? `${IMG_BASE}/w342${movie.poster_path}`
                                            : 'https://via.placeholder.com/342x513/1a1a1a/666666?text=No+Image'
                                    }
                                    alt={movie.title}
                                    className="w-full h-[240px] md:h-[280px] object-cover"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                                    <h3 className="text-white text-sm font-bold line-clamp-2 mb-1">
                                        {movie.title}
                                    </h3>
                                    <div className="flex items-center gap-2 text-xs">
                                        <span className="text-green-400 font-bold">
                                            {Math.round((movie.vote_average || 0) * 10)}%
                                        </span>
                                        <span className="text-gray-400">
                                            {movie.release_date?.split('-')[0]}
                                        </span>
                                        <FiStar size={10} className="text-yellow-400" fill="currentColor" />
                                        <span className="text-yellow-400">{movie.vote_average?.toFixed(1)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && query && results.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-5xl mb-4">🎬</p>
                        <p className="text-gray-400 text-lg">
                            No results found for "{query}"
                        </p>
                        <p className="text-gray-500 text-sm mt-2">
                            Try different keywords or check the spelling
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
