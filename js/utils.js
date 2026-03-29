// ============================================
// FindGuru — Utility Functions
// ============================================

// Distance calculation (Haversine formula)
function calcDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Toast notifications
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(50px)'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// Debounce
function debounce(fn, ms = 300) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
}

// Format currency
function formatCurrency(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

// Format date
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

// Get day/month from date string
function getDayMonth(dateStr) {
  const d = new Date(dateStr);
  return { day: d.getDate(), month: d.toLocaleDateString('en-IN', { month: 'short' }) };
}

// Animate counter
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const update = () => {
    start += step;
    if (start >= target) { el.textContent = target.toLocaleString() + (el.dataset.suffix || ''); return; }
    el.textContent = Math.floor(start).toLocaleString() + (el.dataset.suffix || '');
    requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// Intersection Observer for animations
function observeElements(selector, className = 'animate-in') {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add(className);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(selector).forEach(el => observer.observe(el));
}

// Star rating HTML
function starsHTML(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < full; i++) html += '★';
  if (half) html += '★';
  return `<span class="tutor-rating">${html}</span> <span>${rating}</span>`;
}

// Generate unique ID
function uid() {
  return '_' + Math.random().toString(36).substr(2, 9);
}

// Geolocation
function getUserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      resolve({ lat: 28.6139, lng: 77.2090 }); // Default: Delhi
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => resolve({ lat: 28.6139, lng: 77.2090 }),
      { timeout: 5000 }
    );
  });
}

// Tutor scoring / ranking
function scoreTutor(tutor, userLat, userLng) {
  const dist = calcDistance(userLat, userLng, tutor.location.lat, tutor.location.lng);
  const distScore = Math.max(0, 1 - dist / 20); // 0-1, closer = higher
  const ratingScore = tutor.rating / 5;
  const expScore = Math.min(tutor.experience / 15, 1);
  const verifiedBonus = tutor.verified ? 1 : 0;
  const sessionsScore = Math.min(tutor.sessions / 2000, 1);
  
  const score = 0.30 * distScore + 0.25 * ratingScore + 0.20 * expScore + 0.15 * sessionsScore + 0.10 * verifiedBonus;
  return { ...tutor, score, distance: dist };
}

// Rank and filter tutors
function searchTutors(filters, userLat, userLng) {
  let results = TUTORS.map(t => scoreTutor(t, userLat, userLng));
  
  if (filters.domain) results = results.filter(t => t.domains.includes(filters.domain));
  if (filters.subject) results = results.filter(t => t.subjects.includes(filters.subject));
  if (filters.rating) results = results.filter(t => t.rating >= filters.rating);
  if (filters.maxPrice) results = results.filter(t => t.hourlyRate <= filters.maxPrice);
  if (filters.teachingMode && filters.teachingMode !== 'all') {
    results = results.filter(t => t.teachingMode === filters.teachingMode || t.teachingMode === 'both');
  }
  if (filters.radius) results = results.filter(t => t.distance <= filters.radius);
  
  // Sort
  switch (filters.sort) {
    case 'rating': results.sort((a, b) => b.rating - a.rating); break;
    case 'price_low': results.sort((a, b) => a.hourlyRate - b.hourlyRate); break;
    case 'price_high': results.sort((a, b) => b.hourlyRate - a.hourlyRate); break;
    case 'distance': results.sort((a, b) => a.distance - b.distance); break;
    case 'experience': results.sort((a, b) => b.experience - a.experience); break;
    default: results.sort((a, b) => b.score - a.score); // relevance
  }
  
  return results;
}
