export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

export const POSTER_PLACEHOLDER = `${import.meta.env.BASE_URL}poster-placeholder.svg`;

export function movieDetailUrl(imdbID) {
  return `movie.html?id=${encodeURIComponent(imdbID)}`;
}

export function showStatus(node, message, type = 'info') {
  if (!node) return;
  node.textContent = message || '';
  node.dataset.state = message ? type : '';
  node.hidden = !message;
}

export function createMovieCard(movie, { showPlot = false } = {}) {
  const card = el('article', 'movie-card');

  const posterLink = el('a', 'movie-card__poster-link');
  posterLink.href = movieDetailUrl(movie.imdbID);
  posterLink.tabIndex = -1;
  posterLink.setAttribute('aria-hidden', 'true');

  const img = el('img', 'movie-card__poster');
  img.src = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : POSTER_PLACEHOLDER;
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  posterLink.append(img);

  const body = el('div', 'movie-card__body');
  body.append(el('h3', 'movie-card__title', movie.Title));

  const metaParts = [movie.Year];
  if (movie.Genre && movie.Genre !== 'N/A') {
    metaParts.push(movie.Genre.split(',')[0].trim());
  }
  body.append(el('p', 'movie-card__meta', metaParts.filter(Boolean).join(' • ')));

  if (showPlot && movie.Plot && movie.Plot !== 'N/A') {
    body.append(el('p', 'movie-card__plot', movie.Plot));
  }

  const link = el('a', 'movie-card__link', 'En savoir plus');
  link.href = movieDetailUrl(movie.imdbID);
  link.setAttribute('aria-label', `En savoir plus sur ${movie.Title}`);
  body.append(link);

  card.append(posterLink, body);
  return card;
}

const MONTHS = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};

export function formatFrenchDate(value) {
  if (!value || value === 'N/A') return 'Non disponible';

  const match = /^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/.exec(value.trim());
  if (!match) return value;

  const [, day, monthName, year] = match;
  const month = MONTHS[monthName];
  if (!month) return value;

  return `${day.padStart(2, '0')}/${month}/${year}`;
}
