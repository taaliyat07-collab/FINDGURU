// ============================================
// FindGuru — Search Page
// ============================================

let searchMap = null;
let searchMarkers = [];
let currentView = 'list';
let userLat = 28.6139, userLng = 77.2090;

registerRoute('/search', function () {
  const app = document.getElementById('app');
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
  const domainFilter = params.get('domain');
  const queryFilter = params.get('q');
  if (domainFilter) AppState.searchFilters.domain = domainFilter;

  app.innerHTML = `
    <div class="search-page">
      <div class="search-header">
        <h2 style="font-family:var(--font-heading);font-weight:800;">Find Your Guru</h2>
        <div class="search-box" style="max-width:600px;">
          <span style="padding-left:0.75rem;font-size:1.2rem;">🔍</span>
          <input type="text" id="search-input" placeholder="Search by subject, skill, or tutor name..." value="${queryFilter || ''}" oninput="handleSearchInput()" />
          <select class="form-input form-select" id="search-radius" style="width:130px;padding:0.6rem;" onchange="handleSearchInput()">
            <option value="5">Within 5 km</option>
            <option value="10" selected>Within 10 km</option>
            <option value="20">Within 20 km</option>
            <option value="50">Within 50 km</option>
          </select>
        </div>
      </div>
      <div class="search-layout">
        <aside class="filter-panel">
          <div class="filter-title">Filters</div>
          <div class="filter-group">
            <div class="filter-group-label">Domain</div>
            <div class="filter-options">
              <div class="filter-option ${!AppState.searchFilters.domain ? 'active' : ''}" onclick="setFilter('domain',null)">
                <div class="filter-checkbox">✓</div> All Domains
              </div>
              ${DOMAINS.map(d => `
                <div class="filter-option ${AppState.searchFilters.domain === d.id ? 'active' : ''}" onclick="setFilter('domain','${d.id}')">
                  <div class="filter-checkbox">✓</div> ${d.icon} ${d.name}
                </div>
              `).join('')}
            </div>
          </div>
          <div class="filter-group">
            <div class="filter-group-label">Min Rating</div>
            <div class="filter-options">
              ${[null,4.5,4.0,3.5].map(r => `
                <div class="filter-option ${AppState.searchFilters.rating === r ? 'active' : ''}" onclick="setFilter('rating',${r})">
                  <div class="filter-checkbox">✓</div> ${r ? '★ ' + r + '+' : 'Any Rating'}
                </div>
              `).join('')}
            </div>
          </div>
          <div class="filter-group">
            <div class="filter-group-label">Teaching Mode</div>
            <div class="filter-options">
              ${[{v:null,l:'All'},{v:'offline',l:'Offline Only'},{v:'online',l:'Online Only'},{v:'both',l:'Both'}].map(m => `
                <div class="filter-option ${AppState.searchFilters.teachingMode === m.v ? 'active' : ''}" onclick="setFilter('teachingMode',${m.v ? "'"+m.v+"'" : null})">
                  <div class="filter-checkbox">✓</div> ${m.l}
                </div>
              `).join('')}
            </div>
          </div>
          <div class="filter-group">
            <div class="filter-group-label">Max Price</div>
            <div class="filter-options">
              ${[null,500,800,1000,1500].map(p => `
                <div class="filter-option ${AppState.searchFilters.maxPrice === p ? 'active' : ''}" onclick="setFilter('maxPrice',${p})">
                  <div class="filter-checkbox">✓</div> ${p ? '≤ ₹' + p + '/hr' : 'Any Price'}
                </div>
              `).join('')}
            </div>
          </div>
          <div class="filter-group">
            <div class="filter-group-label">Sort By</div>
            <select class="form-input form-select" id="search-sort" onchange="setFilter('sort',this.value)" style="width:100%;">
              <option value="relevance">Best Match</option>
              <option value="rating">Highest Rated</option>
              <option value="distance">Nearest First</option>
              <option value="price_low">Price: Low→High</option>
              <option value="price_high">Price: High→Low</option>
              <option value="experience">Most Experienced</option>
            </select>
          </div>
        </aside>
        <div class="search-results">
          <div class="search-results-header">
            <span class="results-count" id="results-count">Loading...</span>
            <div class="view-toggle">
              <button class="view-toggle-btn active" id="view-list" onclick="switchView('list')">List</button>
              <button class="view-toggle-btn" id="view-map" onclick="switchView('map')">Map</button>
              <button class="view-toggle-btn" id="view-split" onclick="switchView('split')">Split</button>
            </div>
          </div>
          <div id="search-results-container"></div>
        </div>
      </div>
    </div>
  `;

  // Render immediately with default coords
  renderSearchResults();
  
  // Then update with real geolocation
  getUserLocation().then(pos => {
    userLat = pos.lat;
    userLng = pos.lng;
    renderSearchResults();
  });
});

function setFilter(key, value) {
  AppState.searchFilters[key] = value;
  // Re-render the whole page to update filter panel active states
  resolveRoute();
}

function handleSearchInput() {
  const radius = parseInt(document.getElementById('search-radius')?.value || 10);
  AppState.searchFilters.radius = radius;
  renderSearchResults();
}

function switchView(view) {
  currentView = view;
  document.querySelectorAll('.view-toggle-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('view-' + view)?.classList.add('active');
  renderSearchResults();
}

function renderSearchResults() {
  const container = document.getElementById('search-results-container');
  const countEl = document.getElementById('results-count');
  if (!container) return;

  const query = document.getElementById('search-input')?.value?.toLowerCase() || '';
  let results = searchTutors(AppState.searchFilters, userLat, userLng);

  if (query) {
    results = results.filter(t =>
      t.name.toLowerCase().includes(query) ||
      t.headline.toLowerCase().includes(query) ||
      t.subjects.some(s => getSubjectName(s).toLowerCase().includes(query))
    );
  }

  if (countEl) countEl.textContent = `${results.length} tutor${results.length !== 1 ? 's' : ''} found`;

  if (results.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:4rem 2rem;">
        <div style="font-size:4rem;margin-bottom:1rem;">🔍</div>
        <h3>No tutors found</h3>
        <p style="color:var(--text-secondary);margin-top:0.5rem;">Try adjusting your filters or expanding your search radius.</p>
      </div>
    `;
    return;
  }

  if (currentView === 'list') {
    container.innerHTML = `<div class="tutors-grid">${results.map(t => renderTutorCard(t, true)).join('')}</div>`;
  } else if (currentView === 'map') {
    container.innerHTML = `<div id="search-map" class="map-container" style="height:600px;"></div>`;
    setTimeout(() => initSearchMap(results), 100);
  } else {
    container.innerHTML = `
      <div class="results-map-split">
        <div class="results-list" style="max-height:600px;overflow-y:auto;">${results.map(t => renderTutorCard(t, true)).join('')}</div>
        <div id="search-map" class="map-container" style="height:600px;"></div>
      </div>
    `;
    setTimeout(() => initSearchMap(results), 100);
  }
}

function initSearchMap(tutors) {
  const mapEl = document.getElementById('search-map');
  if (!mapEl) return;

  if (searchMap) { searchMap.remove(); searchMap = null; }

  searchMap = L.map('search-map', {
    zoomControl: true,
    attributionControl: true
  }).setView([userLat, userLng], 12);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap © CARTO',
    maxZoom: 19
  }).addTo(searchMap);

  // User marker
  const userIcon = L.divIcon({
    html: '<div style="width:16px;height:16px;background:var(--accent);border:3px solid white;border-radius:50%;box-shadow:0 0 10px rgba(255,107,53,0.5);"></div>',
    className: '', iconSize: [16, 16], iconAnchor: [8, 8]
  });
  L.marker([userLat, userLng], { icon: userIcon }).addTo(searchMap).bindPopup('<strong>📍 Your Location</strong>');

  // Tutor markers
  searchMarkers = [];
  tutors.forEach(t => {
    const icon = L.divIcon({
      html: `<div style="width:32px;height:32px;background:linear-gradient(135deg,#6C3CE1,#8B5CF6);border:2px solid white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:700;color:white;box-shadow:0 2px 8px rgba(0,0,0,0.3);cursor:pointer;">${t.initials}</div>`,
      className: '', iconSize: [32, 32], iconAnchor: [16, 16]
    });

    const marker = L.marker([t.location.lat, t.location.lng], { icon })
      .addTo(searchMap)
      .bindPopup(`
        <div style="min-width:200px;font-family:Inter,sans-serif;">
          <strong>${t.name}</strong> ${t.verified ? '✓' : ''}
          <br><span style="font-size:0.8rem;color:#888;">${t.headline}</span>
          <br><span style="color:#FFB800;">★ ${t.rating}</span> · ${t.distance.toFixed(1)} km · <strong style="color:#00D4AA;">₹${t.hourlyRate}/hr</strong>
          <br><a href="#/tutor/${t.id}" style="color:#8B5CF6;font-weight:600;font-size:0.85rem;">View Profile →</a>
        </div>
      `, { className: 'custom-popup' });

    searchMarkers.push(marker);
  });

  // Fit bounds
  if (tutors.length > 0) {
    const group = new L.featureGroup(searchMarkers);
    searchMap.fitBounds(group.getBounds().pad(0.1));
  }
}
