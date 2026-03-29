// ============================================
// FindGuru — Reusable Components
// ============================================

function renderTutorCard(tutor, showDistance = false) {
  const subjects = tutor.subjects.map(id => getSubjectName(id));
  const distanceText = showDistance && tutor.distance !== undefined ? `<span class="tutor-meta-item">📍 ${tutor.distance.toFixed(1)} km</span>` : '';
  
  return `
    <div class="tutor-card glass-card" onclick="navigateTo('/tutor/${tutor.id}')" style="cursor:pointer">
      <div class="tutor-card-header">
        <div class="tutor-avatar">${tutor.initials}</div>
        <div class="tutor-info">
          <div class="tutor-name">
            ${tutor.name}
            ${tutor.verified ? '<span class="verified-icon" title="Verified">✓</span>' : ''}
            ${tutor.premium ? '<span class="badge badge-accent" style="font-size:0.65rem;padding:0.15rem 0.4rem;margin-left:0.25rem;">PRO</span>' : ''}
          </div>
          <div class="tutor-headline">${tutor.headline}</div>
        </div>
      </div>
      <div class="tutor-card-body">
        <div class="tutor-tags">${subjects.map(s => `<span class="tutor-tag">${s}</span>`).join('')}</div>
        <div class="tutor-meta">
          <span class="tutor-meta-item">${starsHTML(tutor.rating)} (${tutor.reviews})</span>
          <span class="tutor-meta-item">🎓 ${tutor.experience} yrs</span>
          ${distanceText}
        </div>
      </div>
      <div class="tutor-card-footer">
        <span class="tutor-price">${formatCurrency(tutor.hourlyRate)} <span>/hr</span></span>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); navigateTo('/book/${tutor.id}')">Book Now</button>
      </div>
    </div>
  `;
}

function renderBookingListItem(booking) {
  const tutor = getTutor(booking.tutorId);
  const subject = getSubjectName(booking.subjectId);
  const { day, month } = getDayMonth(booking.date);
  
  return `
    <div class="booking-list-item">
      <div class="booking-date-badge">
        <div class="day">${day}</div>
        <div class="month">${month}</div>
      </div>
      <div class="booking-details">
        <div class="booking-tutor-name">${tutor ? tutor.name : 'Unknown Tutor'}</div>
        <div class="booking-subject">${subject}</div>
        <div class="booking-time">${booking.startTime} — ${booking.endTime}</div>
      </div>
      <span class="booking-status ${booking.status}">${booking.status}</span>
    </div>
  `;
}

function renderCalendar(year, month, selectedDate, onSelect) {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let html = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
      <button class="btn btn-ghost btn-sm" onclick="changeCalMonth(-1)">‹</button>
      <span style="font-family:var(--font-heading);font-weight:700;">${months[month]} ${year}</span>
      <button class="btn btn-ghost btn-sm" onclick="changeCalMonth(1)">›</button>
    </div>
    <div class="date-grid">
  `;
  
  days.forEach(d => { html += `<div class="date-cell header">${d}</div>`; });
  
  for (let i = 0; i < firstDay; i++) html += `<div class="date-cell disabled"></div>`;
  
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isPast = dateObj < today;
    const isToday = dateObj.getTime() === today.getTime();
    const isSelected = dateStr === selectedDate;
    
    let cls = 'date-cell';
    if (isPast) cls += ' disabled';
    if (isToday) cls += ' today';
    if (isSelected) cls += ' active';
    
    html += `<div class="${cls}" ${!isPast ? `onclick="${onSelect}('${dateStr}')"` : ''}>${d}</div>`;
  }
  
  html += '</div>';
  return html;
}

function renderStarRating(rating, interactive = false) {
  let html = '<div style="display:flex;gap:0.2rem;">';
  for (let i = 1; i <= 5; i++) {
    const filled = i <= Math.floor(rating);
    html += `<span style="color:${filled ? 'var(--warning)' : 'var(--text-muted)'};font-size:1.2rem;${interactive ? 'cursor:pointer;' : ''}">${filled ? '★' : '☆'}</span>`;
  }
  html += '</div>';
  return html;
}
