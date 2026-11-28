// NEXPLAY game loader
// Resolve data and artwork from this website folder, even when the homepage is nested.
const scriptUrl = document.currentScript ? document.currentScript.src : window.location.href;
const APP_BASE = new URL('.', scriptUrl);
const grid = document.getElementById('games-grid');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('game-search');
const filterButtons = [...document.querySelectorAll('.filter-pill')];
let games = [];
let activeFilter = 'all';

function safeText(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[char]));
}

function showLoadError(message) {
  grid.hidden = false;
  grid.innerHTML = `<div class="empty-state">${safeText(message)}</div>`;
  emptyState.hidden = true;
}

async function loadGames() {
  try {
    const gamesUrl = new URL('games.json', APP_BASE);
    // Cache-busting helps ensure an updated games.json is picked up after deployment.
    gamesUrl.searchParams.set('v', Date.now().toString());
    const response = await fetch(gamesUrl.toString(), { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`games.json returned HTTP ${response.status}. Check that it is uploaded beside index.html.`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('games.json must contain a JSON array: [ { ... } ].');
    games = data.filter(game => game && typeof game === 'object' && game.title && game.playUrl);
    document.getElementById('game-count').textContent = String(games.length).padStart(2, '0');
    if (games.length === 0) {
      showLoadError('No valid games found. Each game needs a title and playUrl in games.json.');
      return;
    }
    renderGames();
  } catch (error) {
    console.error('NEXPLAY game loading error:', error);
    showLoadError(`Could not load games: ${error.message} Open the website through Live Server or your web host, then check that games.json is in the same folder as index.html.`);
  }
}

function renderGames() {
  const query = searchInput.value.trim().toLowerCase();
  const shown = games.filter(game => {
    const matchesFilter = activeFilter === 'all' || (game.category || '').toLowerCase() === activeFilter;
    const haystack = `${game.title || ''} ${game.description || ''} ${game.category || ''}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });

  grid.innerHTML = shown.map(game => {
    const imageUrl = game.image ? new URL(game.image, APP_BASE).href : '';
    const art = imageUrl
      ? `<img src="${safeText(imageUrl)}" alt="${safeText(game.title)} game artwork"
             onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
         <span class="art-placeholder" style="display:none">${safeText((game.symbol || game.title || 'G').slice(0,1).toUpperCase())}</span>`
      : `<span class="art-placeholder">${safeText((game.symbol || game.title || 'G').slice(0,1).toUpperCase())}</span>`;

    return `<article class="game-card">
      <div class="game-art">${art}
        <span class="game-tag">${safeText(game.category || 'Game')}</span>
        <span class="game-number">#${String(games.indexOf(game)+1).padStart(2,'0')}</span>
      </div>
      <div class="game-info">
        <div class="game-meta">${safeText(game.tagline || 'READY TO PLAY')}</div>
        <h3>${safeText(game.title || 'Untitled game')}</h3>
        <p>${safeText(game.description || 'Jump in and start playing.')}</p>
        <div class="game-actions">
          <span class="game-type">${safeText(game.platform || 'Browser game')}</span>
          <button class="game-open" data-game-index="${games.indexOf(game)}">Play now <span>↗</span></button>
        </div>
      </div>
    </article>`;
  }).join('');

  emptyState.hidden = shown.length > 0;
  grid.hidden = shown.length === 0;
}

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-game-index]');
  if (!button) return;
  const game = games[Number(button.dataset.gameIndex)];
  if (!game || !game.playUrl) return;
  let target;
  try {
    target = new URL(game.playUrl);
    if (!['http:', 'https:'].includes(target.protocol)) throw new Error('Invalid URL protocol');
  } catch {
    alert('Please enter a valid full game URL beginning with https:// in games.json.');
    return;
  }
  window.open(target.href, '_blank', 'noopener,noreferrer');
});

searchInput.addEventListener('input', renderGames);
filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  renderGames();
}));

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
loadGames();
