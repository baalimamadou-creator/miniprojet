const rawKey = import.meta.env.VITE_OMDB_KEY;

export const OMDB_API_KEY = typeof rawKey === 'string' ? rawKey.trim() : '';
export const OMDB_BASE_URL = 'https://www.omdbapi.com/';
