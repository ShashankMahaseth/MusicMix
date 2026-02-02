import axios from 'axios';
import { getAccessToken } from './spotifyAuth';

const BASE_URL = 'https://api.spotify.com/v1';

const api = axios.create({
    baseURL: BASE_URL,
});

// Interceptor to inject token on every request
api.interceptors.request.use(async (config) => {
    const token = await getAccessToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const fetchSearchData = async (query: string = 'Top Hits') => {
    try {
        // If query is empty, default to 'Top Hits' or a generic term to show something
        const q = query.trim() || 'Top Hits';

        const response = await api.get('/search', {
            params: {
                q: q,
                type: 'track',
                limit: 20,
            },
        });

        return response.data; // Structure: { tracks: { items: [...] } }
    } catch (error) {
        console.error('Spotify API Error:', error);
        throw error;
    }
};
