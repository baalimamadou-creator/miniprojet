import { OMDB_API_KEY, OMDB_BASE_URL } from './config.js';

export class OmdbError extends Error {
  constructor(message) {
    super(message);
    this.name = 'OmdbError';
  }
}

function buildUrl(params) {
  if (!OMDB_API_KEY) {
    throw new OmdbError(
      "Clé API OMDb manquante. Renseignez VITE_OMDB_KEY dans le fichier .env.",
    );
  }

  const url = new URL(OMDB_BASE_URL);
  url.searchParams.set('apikey', OMDB_API_KEY);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}

async function request(params, signal) {
  const response = await fetch(buildUrl(params), { signal });

  if (!response.ok) {
    throw new OmdbError(`Erreur réseau (${response.status}). Réessayez plus tard.`);
  }

  const data = await response.json();

  if (data.Response === 'False') {
    throw new OmdbError(data.Error || 'Aucun résultat trouvé.');
  }

  return data;
}

export function searchMovies(query, page = 1, signal) {
  return request({ s: query, page, type: 'movie' }, signal);
}

export function getMovie(imdbID, signal) {
  return request({ i: imdbID, plot: 'full' }, signal);
}

export function getMovieByTitle(title, signal) {
  return request({ t: title, plot: 'short', type: 'movie' }, signal);
}
