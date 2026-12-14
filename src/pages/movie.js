import '../styles/main.css';
import { getMovie } from '../api.js';
import { el, formatFrenchDate, showStatus, POSTER_PLACEHOLDER } from '../ui.js';

const statusNode = document.querySelector('[data-status]');
const container = document.querySelector('[data-movie]');

const params = new URLSearchParams(window.location.search);
const imdbID = params.get('id');

function addFact(list, label, value) {
  if (!value || value === 'N/A') return;
  list.append(el('dt', 'facts__label', label), el('dd', 'facts__value', value));
}

function buildDetail(movie) {
  const article = el('article', 'movie-detail');

  const poster = el('div', 'movie-detail__poster');
  const img = el('img');
  img.src = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : POSTER_PLACEHOLDER;
  img.alt = `Affiche de ${movie.Title}`;
  img.decoding = 'async';
  poster.append(img);

  const info = el('div', 'movie-detail__info');
  info.append(el('h1', 'movie-detail__title', movie.Title));

  const facts = el('dl', 'facts');
  addFact(facts, 'Genre', movie.Genre);
  addFact(facts, 'Acteurs', movie.Actors);
  addFact(facts, 'Réalisateur', movie.Director);
  addFact(facts, 'Durée', movie.Runtime);
  addFact(facts, 'Sortie', movie.Released);
  info.append(facts);

  const bonus = el('ul', 'movie-detail__bonus');

  const ratings = Array.isArray(movie.Ratings) ? movie.Ratings : [];
  ratings.forEach((rating) => {
    if (rating && rating.Source && rating.Value) {
      bonus.append(el('li', null, `${rating.Source} : ${rating.Value}`));
    }
  });

  const dvdDate = movie.DVD && movie.DVD !== 'N/A' ? movie.DVD : null;
  const releaseDate = movie.Released && movie.Released !== 'N/A' ? movie.Released : null;

  if (dvdDate) {
    bonus.append(el('li', null, `Sortie DVD : ${formatFrenchDate(dvdDate)}`));
  } else if (releaseDate) {
    bonus.append(el('li', null, `Date de sortie : ${formatFrenchDate(releaseDate)}`));
  }

  if (bonus.childElementCount > 0) info.append(bonus);

  info.append(el('h2', 'movie-detail__subtitle', 'Résumé'));
  info.append(el('p', 'movie-detail__plot', movie.Plot || 'Résumé indisponible.'));

  article.append(poster, info);
  return article;
}

function renderMovie(movie) {
  container.replaceChildren(buildDetail(movie));
  document.title = `${movie.Title} — Ciné Village`;
}

async function init() {
  if (!imdbID) {
    showStatus(
      statusNode,
      "Aucun film sélectionné. Retournez à l'accueil ou utilisez la recherche.",
      'error',
    );
    return;
  }

  container.setAttribute('aria-busy', 'true');
  showStatus(statusNode, 'Chargement du film…');

  try {
    const movie = await getMovie(imdbID);
    renderMovie(movie);
    showStatus(statusNode, '');
  } catch (error) {
    showStatus(statusNode, error.message || 'Film introuvable.', 'error');
  } finally {
    container.setAttribute('aria-busy', 'false');
  }
}

init();
