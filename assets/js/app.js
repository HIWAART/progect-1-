// MovieScope frontend interactions.
// Demo catalogue is intentionally local until the Python/API layer is connected.
const catalogue = [
  {id:1,title:'Dune: Part Two',year:2024,genre:'Science Fiction',type:'movie',rating:'8.5',poster:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85'},
  {id:2,title:'The Grand Budapest Hotel',year:2014,genre:'Comedy',type:'movie',rating:'8.1',poster:'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=700&q=85'},
  {id:3,title:'Dark',year:2017,genre:'Thriller',type:'series',rating:'8.7',poster:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85'},
  {id:4,title:'Blade Runner 2049',year:2017,genre:'Science Fiction',type:'movie',rating:'8.0',poster:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85'},
  {id:5,title:'The Bear',year:2022,genre:'Drama',type:'series',rating:'8.6',poster:'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=85'},
  {id:6,title:'Into the Wild',year:2007,genre:'Adventure',type:'movie',rating:'8.0',poster:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=85'},
  {id:7,title:'Severance',year:2022,genre:'Thriller',type:'series',rating:'8.7',poster:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85'},
  {id:8,title:'Everything Everywhere All at Once',year:2022,genre:'Science Fiction',type:'movie',rating:'7.8',poster:'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=700&q=85'}
];

// Initial demo state makes the dashboard feel populated on first launch.
const state = {
  watchlist: new Set([1,4,7]),
  watched: new Set([2,3,5,6,8]),
  favorites: new Set([2,3]),
  filter: 'all',
  query: ''
};
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

function notify(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(notify.timer);
  notify.timer = window.setTimeout(() => toast.classList.remove('show'), 2200);
}

// Render a reusable movie card; action buttons carry the catalogue ID.
function movieCard(movie) {
  const favorite = state.favorites.has(movie.id);
  const watched = state.watched.has(movie.id);
  return \`<article class="movie-card">
    <div class="poster-wrap">
      <img src="\${movie.poster}" alt="\${movie.title} poster" loading="lazy" onerror="this.style.opacity='.15'">
      <span class="poster-rating"><i data-lucide="star"></i> \${movie.rating}</span>
      <div class="card-actions">
        <button class="round-action \${favorite?'selected':''}" data-action="favorite" data-id="\${movie.id}" aria-label="Toggle favorite"><i data-lucide="heart"></i></button>
        <button class="round-action \${watched?'selected':''}" data-action="watched" data-id="\${movie.id}" aria-label="Mark watched"><i data-lucide="check"></i></button>
      </div>
    </div>
    <div class="movie-info"><h3>\${movie.title}</h3><p>\${movie.year}<span>•</span>\${movie.genre}</p></div>
  </article>\`;
}

function emptyState(icon, title, copy) {
  return \`<div class="empty-state"><i data-lucide="\${icon}"></i><strong>\${title}</strong><p>\${copy}</p></div>\`;
}

function renderGrid(target, movies, emptyMessage) {
  const element = $(target);
  if (!element) return;
  element.innerHTML = movies.length ? movies.map(movieCard).join('') : emptyState('popcorn', emptyMessage, 'Save a title from Discover to see it here.');
  if (window.lucide) window.lucide.createIcons();
}

function updateCounts() {
  $('#stat-total').textContent = String(new Set([...state.watchlist,...state.watched,...state.favorites]).size).padStart(2,'0');
  $('#stat-watched').textContent = String(state.watched.size).padStart(2,'0');
  $('#stat-watchlist').textContent = String(state.watchlist.size).padStart(2,'0');
  $('#watchlist-count').textContent = state.watchlist.size;
  // Keep the featured-title action label in sync with its current watchlist state.
  $('#feature-save').lastChild.textContent = state.watchlist.has(1) ? ' Remove from watchlist' : ' Add to watchlist';
  const total = new Set([...state.watchlist,...state.watched,...state.favorites]).size;
  const progress = total ? Math.round(state.watched.size/total*100) : 0;
  $('#insight-progress').textContent = progress + '%';
  $('#progress-fill').style.width = progress + '%';
}

function renderAll() {
  const popular = catalogue.filter(movie => state.filter==='all' || movie.type===state.filter);
  renderGrid('#popular-grid', popular, 'Nothing to show yet');
  const q = state.query.trim().toLowerCase();
  const genre = $('#genre-filter')?.value || 'all';
  const discovered = catalogue.filter(movie => (!q || movie.title.toLowerCase().includes(q) || movie.genre.toLowerCase().includes(q)) && (genre==='all' || movie.genre===genre));
  renderGrid('#discover-grid', discovered, 'No matching titles');
  renderGrid('#watchlist-grid', catalogue.filter(movie=>state.watchlist.has(movie.id)), 'Your watchlist is clear');
  renderGrid('#favorites-grid', catalogue.filter(movie=>state.favorites.has(movie.id)), 'No favorites yet');
  renderGrid('#watched-grid', catalogue.filter(movie=>state.watched.has(movie.id)), 'No watched titles yet');
  updateCounts();
}

// Navigation swaps sections without reloading the page.
function navigate(section) {
  const target = document.getElementById(section);
  if (!target) return;
  $$('.page-section').forEach(page=>page.classList.toggle('active-section',page.id===section));
  $$('.nav-link').forEach(link=>link.classList.toggle('active',link.dataset.section===section));
  const activeLink = $(\`.nav-link[data-section="\${section}"]\`);
  $('#current-page').textContent = activeLink ? activeLink.textContent.trim() : 'Overview';
  $('#sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}

document.addEventListener('click', event => {
  const nav = event.target.closest('[data-section]');
  const go = event.target.closest('[data-go]');
  const action = event.target.closest('[data-action]');
  if (nav) { event.preventDefault(); navigate(nav.dataset.section); }
  if (go) navigate(go.dataset.go);
  if (action) {
    const id = Number(action.dataset.id);
    const kind = action.dataset.action;
    const set = kind==='favorite' ? state.favorites : state.watched;
    if (set.has(id)) set.delete(id); else set.add(id);
    if (kind==='watched' && state.watchlist.has(id)) state.watchlist.delete(id);
    renderAll();
    const movie = catalogue.find(item=>item.id===id);
    notify(kind==='favorite' ? (set.has(id)?'Added to favorites':'Removed from favorites') : (set.has(id)?movie.title+' marked as watched':'Removed from watched'));
  }
});

// Popular-title filters and discover search are independent controls.
$$('.filter-chip').forEach(button=>button.addEventListener('click',()=>{
  $$('.filter-chip').forEach(chip=>chip.classList.toggle('active',chip===button));
  state.filter=button.dataset.filter;
  renderGrid('#popular-grid',catalogue.filter(movie=>state.filter==='all'||movie.type===state.filter),'Nothing to show yet');
}));
$('#discover-search').addEventListener('input',event=>{state.query=event.target.value;renderAll()});
$('#genre-filter').addEventListener('change',renderAll);
$('#global-search').addEventListener('input',event=>{
  state.query=event.target.value;
  navigate('discover');
  $('#discover-search').value=event.target.value;
  renderAll();
});
$('#feature-save').addEventListener('click',()=>{
  const featuredId=1;
  if(state.watchlist.has(featuredId)){state.watchlist.delete(featuredId);notify('Removed from your watchlist')}
  else{state.watchlist.add(featuredId);notify('Added to your watchlist')}
  updateCounts();
});
$('#menu-toggle').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
document.addEventListener('keydown',event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();$('#global-search').focus()}
  if(event.key==='Escape')$('#sidebar').classList.remove('open');
});

// Friendly date label uses the visitor's local date.
const today = new Intl.DateTimeFormat(undefined,{weekday:'short',month:'short',day:'numeric'}).format(new Date());
$('#today-date').textContent=today;
renderAll();
if(window.lucide)window.lucide.createIcons();
