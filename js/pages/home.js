// ============================================
// FindGuru — Home Page
// ============================================

registerRoute('/', function () {
  const app = document.getElementById('app');
  const featuredTutors = TUTORS.filter(t => t.premium || t.rating >= 4.8).slice(0, 4);

  app.innerHTML = `
    <!-- HERO -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <div class="hero-text">
          <div class="hero-badge">⚡ The Future of Offline Learning</div>
          <h1 class="hero-title">
            Find Your Perfect<br>
            <span class="gradient-text">Local Guru</span>
          </h1>
          <p class="hero-subtitle">
            Discover verified, trusted tutors near you — for academics, competitive exams, career guidance &amp; skills.
            Book offline sessions in minutes.
          </p>
          <div class="search-box" style="max-width:480px;">
            <span style="padding-left:0.75rem;font-size:1.2rem;">🔍</span>
            <input type="text" id="hero-search" placeholder="Search subjects, skills, or tutors..." />
            <button class="search-btn" onclick="handleHeroSearch()">Search</button>
          </div>
          <div class="hero-stats">
            <div>
              <div class="hero-stat-value" data-count="3200" data-suffix="+">0</div>
              <div class="hero-stat-label">Tutors</div>
            </div>
            <div>
              <div class="hero-stat-value" data-count="25000" data-suffix="+">0</div>
              <div class="hero-stat-label">Sessions</div>
            </div>
            <div>
              <div class="hero-stat-value" data-count="4.8" data-suffix="★" data-decimal="true">0</div>
              <div class="hero-stat-label">Avg Rating</div>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-visual-card" style="animation: float 4s ease-in-out infinite;">
            <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;">
              <div class="tutor-avatar" style="width:50px;height:50px;font-size:1.1rem;">PS</div>
              <div>
                <div style="font-weight:700;">Dr. Priya Sharma</div>
                <div style="font-size:0.8rem;color:var(--text-secondary);">Mathematics Expert</div>
              </div>
              <span class="badge badge-success" style="margin-left:auto;">✓ Verified</span>
            </div>
            <div style="display:flex;gap:0.5rem;margin-bottom:1rem;">
              <span class="tutor-tag">Mathematics</span>
              <span class="tutor-tag">JEE Mains</span>
              <span class="tutor-tag">JEE Advanced</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:0.75rem;background:rgba(108,60,225,0.08);border-radius:var(--radius-md);">
              <div>
                <div style="font-size:0.75rem;color:var(--text-muted);">Rating</div>
                <div style="color:var(--warning);font-weight:700;">★ 4.9 <span style="color:var(--text-muted);font-weight:400;">(247)</span></div>
              </div>
              <div>
                <div style="font-size:0.75rem;color:var(--text-muted);">Experience</div>
                <div style="font-weight:700;">12 Years</div>
              </div>
              <div>
                <div style="font-size:0.75rem;color:var(--text-muted);">Rate</div>
                <div style="font-weight:700;color:var(--secondary);">₹800/hr</div>
              </div>
            </div>
            <button class="btn btn-primary" style="width:100%;margin-top:1rem;" onclick="navigateTo('/book/t1')">Book a Session →</button>
          </div>
        </div>
      </div>
    </section>

    <!-- DOMAINS -->
    <section class="section">
      <div class="section-header">
        <div class="section-tag">🎯 What You Can Learn</div>
        <h2 class="section-title">Explore Learning Domains</h2>
        <p class="section-subtitle">From school subjects to career guidance — find expert tutors across every domain.</p>
      </div>
      <div class="domains-grid">
        ${DOMAINS.map((d, i) => `
          <div class="domain-card" onclick="navigateTo('/search?domain=${d.id}')" style="animation: fadeInUp 0.5s ${i * 0.1}s both;">
            <div class="domain-icon">${d.icon}</div>
            <div class="domain-name">${d.name}</div>
            <div class="domain-desc">${d.desc}</div>
            <div class="domain-count">${d.count.toLocaleString()}+ Tutors Available</div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="section" style="padding-bottom:3rem;">
      <div class="section-header">
        <div class="section-tag">🚀 Simple & Quick</div>
        <h2 class="section-title">How FindGuru Works</h2>
        <p class="section-subtitle">Get started in 3 simple steps. Finding the right tutor has never been easier.</p>
      </div>
      <div class="steps-container">
        <div class="step-card">
          <div class="step-number">1</div>
          <h4 class="step-title">Search & Discover</h4>
          <p class="step-desc">Enter your subject or skill. Our smart algorithm finds the best tutors near you, ranked by rating, distance & expertise.</p>
        </div>
        <div class="step-card">
          <div class="step-number" style="background:linear-gradient(135deg,var(--secondary),var(--secondary-light));">2</div>
          <h4 class="step-title">Review & Choose</h4>
          <p class="step-desc">Browse verified profiles, check reviews, view certificates, and compare tutors on an interactive map.</p>
        </div>
        <div class="step-card">
          <div class="step-number" style="background:linear-gradient(135deg,var(--accent),var(--accent-light));">3</div>
          <h4 class="step-title">Book & Learn</h4>
          <p class="step-desc">Pick a time slot, confirm your booking, and start learning offline with a trusted local guru.</p>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section class="section">
      <div class="stats-bar">
        <div class="stat-item">
          <div class="stat-value" data-count="3200" data-suffix="+">0</div>
          <div class="stat-label">Verified Tutors</div>
        </div>
        <div class="stat-item">
          <div class="stat-value" data-count="50" data-suffix="+">0</div>
          <div class="stat-label">Subjects</div>
        </div>
        <div class="stat-item">
          <div class="stat-value" data-count="25000" data-suffix="+">0</div>
          <div class="stat-label">Sessions Completed</div>
        </div>
        <div class="stat-item">
          <div class="stat-value" data-count="15" data-suffix="">0</div>
          <div class="stat-label">Cities</div>
        </div>
      </div>
    </section>

    <!-- FEATURED TUTORS -->
    <section class="section">
      <div class="section-header">
        <div class="section-tag">⭐ Top Rated</div>
        <h2 class="section-title">Featured Tutors</h2>
        <p class="section-subtitle">Hand-picked tutors with exceptional ratings and proven track records.</p>
      </div>
      <div class="tutors-grid">
        ${featuredTutors.map(t => renderTutorCard(t)).join('')}
      </div>
      <div style="text-align:center;margin-top:2rem;">
        <a href="#/search" class="btn btn-secondary btn-lg">Browse All Tutors →</a>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section" style="padding-bottom:2rem;">
      <div class="section-header">
        <div class="section-tag">💬 Testimonials</div>
        <h2 class="section-title">What Learners Say</h2>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.5rem;">
        <div class="glass-card" style="padding:1.5rem;">
          <div style="color:var(--warning);margin-bottom:0.75rem;">★★★★★</div>
          <p style="color:var(--text-secondary);margin-bottom:1rem;font-style:italic;">"Dr. Priya made me fall in love with mathematics. My JEE score improved by 40 marks in just 3 months. FindGuru connected me with the perfect teacher!"</p>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div class="tutor-avatar" style="width:36px;height:36px;font-size:0.8rem;">AK</div>
            <div><div style="font-weight:600;font-size:0.9rem;">Aditya Kumar</div><div style="font-size:0.8rem;color:var(--text-muted);">JEE Aspirant</div></div>
          </div>
        </div>
        <div class="glass-card" style="padding:1.5rem;">
          <div style="color:var(--warning);margin-bottom:0.75rem;">★★★★★</div>
          <p style="color:var(--text-secondary);margin-bottom:1rem;font-style:italic;">"Ananya's career coaching changed my life. I went from confused graduate to confident professional. Got placed at a top MNC within 2 months of her guidance."</p>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div class="tutor-avatar" style="width:36px;height:36px;font-size:0.8rem;">NR</div>
            <div><div style="font-weight:600;font-size:0.9rem;">Neha Reddy</div><div style="font-size:0.8rem;color:var(--text-muted);">MBA Graduate</div></div>
          </div>
        </div>
        <div class="glass-card" style="padding:1.5rem;">
          <div style="color:var(--warning);margin-bottom:0.75rem;">★★★★★</div>
          <p style="color:var(--text-secondary);margin-bottom:1rem;font-style:italic;">"My daughter learned guitar from Meera and now performs at school events! The convenience of having a verified, nearby tutor is unbeatable. Thank you FindGuru!"</p>
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div class="tutor-avatar" style="width:36px;height:36px;font-size:0.8rem;">RS</div>
            <div><div style="font-weight:600;font-size:0.9rem;">Rajesh Sharma</div><div style="font-size:0.8rem;color:var(--text-muted);">Parent</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <h2 class="cta-title">Ready to Find Your Guru?</h2>
      <p class="cta-subtitle">Join thousands of learners discovering the best local tutors. Start your journey today.</p>
      <div class="cta-actions">
        <a href="#/signup" class="btn btn-primary btn-lg">Get Started Free</a>
        <a href="#/signup?role=tutor" class="btn btn-secondary btn-lg">Become a Tutor</a>
      </div>
    </section>
  `;

  // Animate stats on scroll
  setTimeout(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-count]').forEach(el => {
            const target = parseFloat(el.dataset.count);
            const suffix = el.dataset.suffix || '';
            const isDecimal = el.dataset.decimal === 'true';
            let current = 0;
            const duration = 2000;
            const step = target / (duration / 16);
            const tick = () => {
              current += step;
              if (current >= target) {
                el.textContent = (isDecimal ? target.toFixed(1) : target.toLocaleString()) + suffix;
                return;
              }
              el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
              requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.hero-stats, .stats-bar').forEach(el => observer.observe(el));
  }, 100);
});

function handleHeroSearch() {
  const query = document.getElementById('hero-search')?.value?.trim();
  if (query) {
    navigateTo('/search?q=' + encodeURIComponent(query));
  } else {
    navigateTo('/search');
  }
}
