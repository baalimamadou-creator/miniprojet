import '../styles/main.css';
import { getMovieByTitle } from '../api.js';
import { createMovieCard, showStatus } from '../ui.js';
import { TRENDING_TITLES, TRENDING_PAGE_SIZE } from '../trending.js';

const grid = document.querySelector('[data-trending-grid]');
const loadMoreButton = document.querySelector('[data-load-more]');
const statusNode = document.querySelector('[data-status]');

let nextIndex = 0;

function updateButton() {
  loadMoreButton.hidden = nextIndex >= TRENDING_TITLES.length;
}

async function loadBatch() {
  const batch = TRENDING_TITLES.slice(nextIndex, nextIndex + TRENDING_PAGE_SIZE);
  if (batch.length === 0) {
    updateButton();
    return;
  }

  loadMoreButton.disabled = true;
  grid.setAttribute('aria-busy', 'true');
  showStatus(statusNode, 'Chargement des films tendance…');

  const results = await Promise.allSettled(batch.map((title) => getMovieByTitle(title)));
  const movies = results
    .filter((result) => result.status === 'fulfilled')
    .map((result) => result.value);

  movies.forEach((movie) => grid.append(createMovieCard(movie, { showPlot: true })));

  if (movies.length > 0) {
    nextIndex += batch.length;
  }

  grid.setAttribute('aria-busy', 'false');
  loadMoreButton.disabled = false;

  if (movies.length === 0) {
    showStatus(
      statusNode,
      "Impossible de charger les films. Vérifiez votre clé API OMDb puis réessayez.",
      'error',
    );
  } else if (nextIndex >= TRENDING_TITLES.length) {
    showStatus(statusNode, 'Tous les films tendance sont affichés.');
  } else {
    showStatus(statusNode, '');
  }

  updateButton();
}

loadMoreButton.addEventListener('click', loadBatch);

updateButton();
loadBatch();
