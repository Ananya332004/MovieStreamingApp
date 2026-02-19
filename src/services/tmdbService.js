import { API_KEY, BASE_URL } from '../config/api';

async function tmdbFetch(endpoint) {
    const separator = endpoint.includes('?') ? '&' : '?';
    const url = `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}`;

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`TMDb API error: ${response.status}`);
    }
    return response.json();
}

export async function getTrending(timeWindow = 'week') {
    return tmdbFetch(`/trending/movie/${timeWindow}`);
}

export async function getPopular(page = 1) {
    return tmdbFetch(`/movie/popular?page=${page}`);
}

export async function getTopRated(page = 1) {
    return tmdbFetch(`/movie/top_rated?page=${page}`);
}

export async function getUpcoming(page = 1) {
    return tmdbFetch(`/movie/upcoming?page=${page}`);
}

export async function getMovieDetails(movieId) {
    return tmdbFetch(`/movie/${movieId}?append_to_response=videos,credits,similar`);
}

export async function searchMovies(query, page = 1) {
    return tmdbFetch(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
}

export async function getGenres() {
    return tmdbFetch('/genre/movie/list');
}
