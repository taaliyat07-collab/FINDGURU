// ============================================
// FindGuru — Tutor Profile Page
// ============================================

registerRoute('/tutor/:id', function (params) {
  const app = document.getElementById('app');
  const tutor = getTutor(params.id);

  if (!tutor) {
    app.innerHTML = `<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding-top:5rem;"><div style="text-align:center;"><h2>Tutor not found</h2><a href="#/search" class="btn btn-primary" style="margin-top:1rem;">Browse Tutors</a></div></div>`;
    return;
  }

  const subjects = tutor.subjects.map(id => getSubjectName(id));
  const domains = tutor.domains.map(id => getDomain(id)).filter(Boolean);
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  app.innerHTML = `
    <div class="profile-page">
      <div class="profile-cover"></div>
      <div class="profile-header">
        <div class="profile-avatar">${tutor.initials}</div>
        <div class="profile-title-section">
          <h1 class="profile-name">
            ${tutor.name}
            ${tutor.verified ? '<span class="badge badge-success">✓ Verified</span>' : ''}
            ${tutor.premium ? '<span class="badge badge-accent">PRO</span>' : ''}
          </h1>
          <p class="profile-headline">${tutor.headline}</p>
        </div>
        <button class="btn btn-primary" onclick="navigateTo('/book/${tutor.id}')">Book Session</button>
      </div>

      <div class="profile-body">
        <div class="profile-main">
          <!-- Stats -->
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;">
            <div class="stat-card" style="text-align:center;">
              <div class="stat-card-value" style="color:var(--warning);">★ ${tutor.rating}</div>
              <div class="stat-card-label">${tutor.reviews} reviews</div>
            </div>
            <div class="stat-card" style="text-align:center;">
              <div class="stat-card-value">${tutor.experience}</div>
              <div class="stat-card-label">Years Exp.</div>
            </div>
            <div class="stat-card" style="text-align:center;">
              <div class="stat-card-value">${tutor.sessions.toLocaleString()}</div>
              <div class="stat-card-label">Sessions</div>
            </div>
            <div class="stat-card" style="text-align:center;">
              <div class="stat-card-value" style="color:var(--secondary);">${formatCurrency(tutor.hourlyRate)}</div>
              <div class="stat-card-label">Per Hour</div>
            </div>
          </div>

          <!-- About -->
          <div class="profile-section">
            <h3 class="profile-section-title">About</h3>
            <p class="profile-bio">${tutor.bio}</p>
          </div>

          <!-- Subjects -->
          <div class="profile-section">
            <h3 class="profile-section-title">Subjects & Domains</h3>
            <div style="margin-bottom:0.75rem;">
              ${domains.map(d => `<span class="badge badge-primary" style="margin-right:0.4rem;">${d.icon} ${d.name}</span>`).join('')}
            </div>
            <div class="profile-subjects">
              ${subjects.map(s => `<span class="tutor-tag" style="padding:0.35rem 0.8rem;font-size:0.85rem;">${s}</span>`).join('')}
            </div>
          </div>

          <!-- Education -->
          <div class="profile-section">
            <h3 class="profile-section-title">Education & Certifications</h3>
            ${tutor.education.map(e => `
              <div style="display:flex;align-items:center;gap:1rem;padding:0.75rem 0;border-bottom:1px solid var(--glass-border);">
                <div style="width:40px;height:40px;border-radius:var(--radius-sm);background:rgba(108,60,225,0.15);display:flex;align-items:center;justify-content:center;">🎓</div>
                <div>
                  <div style="font-weight:600;">${e.degree}</div>
                  <div style="font-size:0.85rem;color:var(--text-secondary);">${e.institution} · ${e.year}</div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Availability -->
          <div class="profile-section">
            <h3 class="profile-section-title">Weekly Availability</h3>
            <div style="display:flex;flex-direction:column;gap:0.5rem;">
              ${dayNames.map((day, i) => {
                const slots = tutor.availability[i] || [];
                return `
                  <div style="display:flex;align-items:center;gap:1rem;padding:0.5rem 0;${i < 6 ? 'border-bottom:1px solid var(--glass-border);' : ''}">
                    <span style="width:100px;font-weight:600;font-size:0.9rem;">${day}</span>
                    ${slots.length > 0
                      ? slots.map(s => `<span class="badge badge-success">${s.start} - ${s.end}</span>`).join(' ')
                      : '<span style="color:var(--text-muted);font-size:0.85rem;">Not available</span>'
                    }
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="profile-sidebar">
          <!-- Booking CTA -->
          <div class="profile-section" style="text-align:center;">
            <div style="font-size:2rem;font-family:var(--font-heading);font-weight:800;color:var(--secondary);margin-bottom:0.25rem;">${formatCurrency(tutor.hourlyRate)}<span style="font-size:0.9rem;color:var(--text-muted);font-weight:400;">/hour</span></div>
            <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1rem;">Book a session with ${tutor.name.split(' ')[0]}</p>
            <button class="btn btn-primary" style="width:100%;" onclick="navigateTo('/book/${tutor.id}')">Book Now →</button>
          </div>

          <!-- Location -->
          <div class="profile-section">
            <h3 class="profile-section-title">📍 Location</h3>
            <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:0.5rem;">${tutor.location.address}</p>
            <p style="font-size:0.85rem;color:var(--text-muted);">Travels up to ${tutor.maxTravelKm} km</p>
            <p style="font-size:0.85rem;color:var(--text-muted);">Mode: ${tutor.teachingMode === 'both' ? 'Online & Offline' : tutor.teachingMode}</p>
            <div id="profile-map" style="width:100%;height:200px;border-radius:var(--radius-md);margin-top:1rem;overflow:hidden;"></div>
          </div>

          <!-- Quick Info -->
          <div class="profile-section">
            <h3 class="profile-section-title">Quick Info</h3>
            <div style="display:flex;flex-direction:column;gap:0.75rem;font-size:0.9rem;">
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-secondary);">Response Time</span><span style="font-weight:600;">~30 min</span></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-secondary);">Teaching Mode</span><span style="font-weight:600;">${tutor.teachingMode === 'both' ? 'Online & Offline' : tutor.teachingMode}</span></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-secondary);">Joined</span><span style="font-weight:600;">Jan 2024</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Initialize profile map
  setTimeout(() => {
    const mapEl = document.getElementById('profile-map');
    if (mapEl) {
      const map = L.map('profile-map', { zoomControl: false, attributionControl: false }).setView([tutor.location.lat, tutor.location.lng], 14);
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { maxZoom: 19 }).addTo(map);
      const icon = L.divIcon({
        html: `<div style="width:28px;height:28px;background:linear-gradient(135deg,#6C3CE1,#8B5CF6);border:2px solid white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.6rem;font-weight:700;color:white;">${tutor.initials}</div>`,
        className: '', iconSize: [28, 28], iconAnchor: [14, 14]
      });
      L.marker([tutor.location.lat, tutor.location.lng], { icon }).addTo(map);
      // Radius circle
      L.circle([tutor.location.lat, tutor.location.lng], { radius: tutor.maxTravelKm * 1000, color: '#6C3CE1', fillColor: '#6C3CE1', fillOpacity: 0.08, weight: 1 }).addTo(map);
    }
  }, 200);
});
