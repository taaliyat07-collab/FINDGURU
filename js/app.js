// ============================================
// FindGuru — Main App Initializer
// ============================================

(function () {
  'use strict';

  // Register "How It Works" / About route
  registerRoute('/about', function () {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div style="padding-top:6rem;" class="section">
        <div class="section-header">
          <div class="section-tag">ℹ️ About FindGuru</div>
          <h1 class="section-title">The Operating System for<br><span class="gradient-text">Offline Learning</span></h1>
          <p class="section-subtitle">FindGuru connects students with the best local tutors — verified, trusted, and just around the corner.</p>
        </div>

        <div style="max-width:800px;margin:0 auto;">
          <div class="glass-card" style="padding:2rem;margin-bottom:1.5rem;">
            <h3 style="font-family:var(--font-heading);font-weight:700;margin-bottom:1rem;">🎯 Our Mission</h3>
            <p style="color:var(--text-secondary);line-height:1.8;">We believe that the best learning happens face-to-face. FindGuru bridges the gap between quality offline education and modern technology. Our platform makes it simple to discover, evaluate, and book sessions with verified tutors across academics, competitive exams, career guidance, and extracurricular domains.</p>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-bottom:1.5rem;">
            <div class="glass-card" style="padding:1.5rem;">
              <h4 style="font-family:var(--font-heading);font-weight:700;margin-bottom:0.75rem;">🔍 Smart Discovery</h4>
              <p style="color:var(--text-secondary);font-size:0.9rem;">Our intelligent matching algorithm considers distance, ratings, experience, and your preferences to find the perfect tutor.</p>
            </div>
            <div class="glass-card" style="padding:1.5rem;">
              <h4 style="font-family:var(--font-heading);font-weight:700;margin-bottom:0.75rem;">✓ Verified Trust</h4>
              <p style="color:var(--text-secondary);font-size:0.9rem;">Every tutor goes through credential verification. Certificates, degrees, and experience — all validated before they join.</p>
            </div>
            <div class="glass-card" style="padding:1.5rem;">
              <h4 style="font-family:var(--font-heading);font-weight:700;margin-bottom:0.75rem;">📍 Hyperlocal</h4>
              <p style="color:var(--text-secondary);font-size:0.9rem;">Find tutors within walking distance. Our map-based search shows you exactly who's nearby and available.</p>
            </div>
            <div class="glass-card" style="padding:1.5rem;">
              <h4 style="font-family:var(--font-heading);font-weight:700;margin-bottom:0.75rem;">📚 Multi-Domain</h4>
              <p style="color:var(--text-secondary);font-size:0.9rem;">From school subjects to guitar lessons, UPSC prep to career coaching — one platform for all offline learning.</p>
            </div>
          </div>

          <div class="cta-section" style="border-radius:var(--radius-xl);margin-bottom:2rem;">
            <h3 style="font-family:var(--font-heading);font-weight:700;margin-bottom:1rem;">Ready to Start?</h3>
            <div style="display:flex;gap:1rem;justify-content:center;">
              <a href="#/search" class="btn btn-primary">Find a Tutor</a>
              <a href="#/signup?role=tutor" class="btn btn-secondary">Join as Tutor</a>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  // ===== Navbar Scroll Effect =====
  window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
  });

  // ===== Mobile Menu Toggle =====
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // ===== Hero Search Enter Key =====
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.id === 'hero-search') {
      handleHeroSearch();
    }
  });

  // ===== Init Auth State =====
  updateNavAuth();

  // ===== Init Lucide Icons =====
  if (window.lucide) {
    lucide.createIcons();
  }

  // ===== Load initial route =====
  resolveRoute();

  console.log('%c⚡ FindGuru', 'font-size:24px;font-weight:bold;color:#6C3CE1;');
  console.log('%cThe Operating System for Offline Learning', 'font-size:12px;color:#8892B0;');
})();
