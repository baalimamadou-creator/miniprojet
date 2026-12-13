import '../styles/main.css';
import { searchMovies } from '../api.js';
import { createMovieCard, showStatus } from '../ui.js';

const form = document.querySelector('[data-search-form]');
const input = document.querySelector('[data-search-input]');
const grid = document.querySelector('[data-results-grid]');
const loadMoreButton = document.querySelector('[data-load-more]');
const statusNode = document.querySelector('[data-status]');
const countNode = document.querySelector('[data-results-count]');

const DEBOUNCE_DELAY = 400;
const MIN_QUERY_LENGTH = 2;

let currentQuery = '';
let currentPage = 0;
let totalPages = 0;
let controller = null;

function debounce(fn, delay) {
  let timer = null;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
}

function resetResults() {
  grid.replaceChildren();
  countNode.textContent = '';
  currentPage = 0;
  totalPages = 0;
  loadMoreButton.hidden = true;
}

function updateLoadMore() {
  loadMoreButton.hidden = currentPage >= totalPages || !currentQuery;
}

async function runSearch(query, page, append) {
  if (controller) controller.abort();
  controller = new AbortController();

  grid.setAttribute('aria-busy', 'true');
  showStatus(statusNode, 'Recherche en cours…');

  if (!append) resetResults();

  try {
    const data = await searchMovies(query, page, controller.signal);
    const movies = data.Search ?? [];

    totalPages = Math.ceil(Number(data.totalResults || 0) / 10);
    currentPage = page;

    movies.forEach((movie) => grid.append(createMovieCard(movie)));

    if (!append) {
      countNode.textContent = `${data.totalResults} résultat(s) pour « ${query} »`;
    }

    showStatus(statusNode, '', 'info');
    updateLoadMore();
  } catch (error) {
    if (error.name === 'AbortError') return;

    if (!append) resetResults();
    showStatus(statusNode, error.message || 'Aucun résultat.', 'error');
    updateLoadMore();
  } finally {
    grid.setAttribute('aria-busy', 'false');
  }
}

const handleInput = debounce(() => {
  const query = input.value.trim();

  if (query.length < MIN_QUERY_LENGTH) {
    if (controller) controller.abort();
    currentQuery = '';
    resetResults();
    showStatus(
      statusNode,
      query ? `Saisissez au moins ${MIN_QUERY_LENGTH} caractères.` : '',
    );
    return;
  }

  currentQuery = query;
  runSearch(query, 1, false);
}, DEBOUNCE_DELAY);

input.addEventListener('input', handleInput);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = input.value.trim();

  if (query.length >= MIN_QUERY_LENGTH) {
    currentQuery = query;
    runSearch(query, 1, false);
  }
});

loadMoreButton.addEventListener('click', () => {
  if (!currentQuery || currentPage >= totalPages) return;
  runSearch(currentQuery, currentPage + 1, true);
});
