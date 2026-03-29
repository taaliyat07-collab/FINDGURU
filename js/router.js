// ============================================
// FindGuru — SPA Router
// ============================================

const routes = {};

function registerRoute(path, handler) {
  routes[path] = handler;
}

function navigateTo(path) {
  window.location.hash = path;
}

function getRouteParams(pattern, hash) {
  const patternParts = pattern.split('/');
  const hashParts = hash.split('/');
  if (patternParts.length !== hashParts.length) return null;
  
  const params = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(':')) {
      params[patternParts[i].slice(1)] = hashParts[i];
    } else if (patternParts[i] !== hashParts[i]) {
      return null;
    }
  }
  return params;
}

function resolveRoute() {
  const hash = (window.location.hash || '#/').slice(1) || '/';
  const app = document.getElementById('app');
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });
  
  // Try exact match first
  if (routes[hash]) {
    routes[hash]({});
    updateActiveNav(hash);
    return;
  }
  
  // Try parameterized routes
  for (const pattern in routes) {
    if (pattern.includes(':')) {
      const params = getRouteParams(pattern, hash);
      if (params) {
        routes[pattern](params);
        updateActiveNav(hash);
        return;
      }
    }
  }
  
  // 404
  app.innerHTML = `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding-top:5rem;">
      <div>
        <div style="font-size:6rem;margin-bottom:1rem;">🔍</div>
        <h1 style="margin-bottom:0.5rem;">Page Not Found</h1>
        <p style="color:var(--text-secondary);margin-bottom:2rem;">The page you're looking for doesn't exist.</p>
        <a href="#/" class="btn btn-primary">Go Home</a>
      </div>
    </div>
  `;
}

function updateActiveNav(hash) {
  document.querySelectorAll('.nav-link').forEach(link => {
    const page = link.dataset.page;
    if (page === 'home' && hash === '/') link.classList.add('active');
    else if (page === 'search' && hash.startsWith('/search')) link.classList.add('active');
    else if (page === 'about' && hash === '/about') link.classList.add('active');
    else link.classList.remove('active');
  });
}

window.addEventListener('hashchange', resolveRoute);
