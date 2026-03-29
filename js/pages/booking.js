// ============================================
// FindGuru — Booking Page
// ============================================

let bookingCalYear, bookingCalMonth, bookingSelectedDate = null, bookingSelectedTime = null, bookingSelectedSubject = null;

registerRoute('/book/:id', function (params) {
  const tutor = getTutor(params.id);
  if (!tutor) { navigateTo('/search'); return; }

  const now = new Date();
  bookingCalYear = now.getFullYear();
  bookingCalMonth = now.getMonth();
  bookingSelectedDate = null;
  bookingSelectedTime = null;
  bookingSelectedSubject = tutor.subjects[0] || null;

  AppState.bookingDraft = { tutorId: tutor.id, step: 1 };
  renderBookingPage(tutor);
});

function renderBookingPage(tutor) {
  const app = document.getElementById('app');
  const step = AppState.bookingDraft?.step || 1;
  const subjects = tutor.subjects.map(id => ({ id, name: getSubjectName(id) }));

  app.innerHTML = `
    <div class="booking-page">
      <h2 style="font-family:var(--font-heading);font-weight:800;margin-bottom:0.5rem;">Book a Session</h2>
      <p style="color:var(--text-secondary);margin-bottom:1.5rem;">with <strong>${tutor.name}</strong></p>

      <div class="booking-steps">
        <div class="booking-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}">
          <div class="booking-step-number">${step > 1 ? '✓' : '1'}</div>
          <span class="booking-step-label">Date & Time</span>
        </div>
        <div class="booking-step-divider"></div>
        <div class="booking-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}">
          <div class="booking-step-number">${step > 2 ? '✓' : '2'}</div>
          <span class="booking-step-label">Details</span>
        </div>
        <div class="booking-step-divider"></div>
        <div class="booking-step ${step >= 3 ? 'active' : ''}">
          <div class="booking-step-number">3</div>
          <span class="booking-step-label">Confirm</span>
        </div>
      </div>

      <div class="booking-card">
        ${step === 1 ? renderStep1(tutor) : ''}
        ${step === 2 ? renderStep2(tutor, subjects) : ''}
        ${step === 3 ? renderStep3(tutor) : ''}
      </div>
    </div>
  `;
}

function renderStep1(tutor) {
  const dayOfWeek = bookingSelectedDate ? new Date(bookingSelectedDate).getDay() : null;
  const availableSlots = dayOfWeek !== null ? (tutor.availability[dayOfWeek] || []) : [];

  let timeSlots = [];
  availableSlots.forEach(slot => {
    let h = parseInt(slot.start.split(':')[0]);
    const endH = parseInt(slot.end.split(':')[0]);
    while (h < endH) {
      const t = `${String(h).padStart(2, '0')}:00`;
      timeSlots.push(t);
      h++;
    }
  });

  return `
    <h3 style="font-family:var(--font-heading);font-weight:700;margin-bottom:1.5rem;">Select Date</h3>
    <div id="booking-calendar">
      ${renderCalendar(bookingCalYear, bookingCalMonth, bookingSelectedDate, 'selectBookingDate')}
    </div>

    ${bookingSelectedDate ? `
      <h3 style="font-family:var(--font-heading);font-weight:700;margin:1.5rem 0 1rem;">Available Time Slots</h3>
      ${timeSlots.length > 0 ? `
        <div class="time-slots">
          ${timeSlots.map(t => `
            <div class="time-slot ${bookingSelectedTime === t ? 'active' : ''}" onclick="selectBookingTime('${t}')">${t}</div>
          `).join('')}
        </div>
      ` : '<p style="color:var(--text-muted);">No slots available on this day. Please select another date.</p>'}
    ` : '<p style="color:var(--text-muted);margin-top:1rem;">Please select a date to see available time slots.</p>'}

    <div style="display:flex;justify-content:flex-end;margin-top:2rem;">
      <button class="btn btn-primary" ${!bookingSelectedDate || !bookingSelectedTime ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''} onclick="goBookingStep(2,'${tutor.id}')">Continue →</button>
    </div>
  `;
}

function renderStep2(tutor, subjects) {
  return `
    <h3 style="font-family:var(--font-heading);font-weight:700;margin-bottom:1.5rem;">Session Details</h3>
    <div style="display:flex;flex-direction:column;gap:1.25rem;">
      <div class="form-group">
        <label class="form-label">Subject</label>
        <select class="form-input form-select" id="booking-subject" onchange="bookingSelectedSubject=this.value">
          ${subjects.map(s => `<option value="${s.id}" ${bookingSelectedSubject === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Session Type</label>
        <select class="form-input form-select" id="booking-location-type">
          <option value="tutor_location">At Tutor's Location</option>
          <option value="student_location">At My Location</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Special Notes (optional)</label>
        <textarea class="form-input" id="booking-notes" rows="3" placeholder="Any specific topics you want to cover..."></textarea>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;margin-top:2rem;">
      <button class="btn btn-secondary" onclick="goBookingStep(1,'${tutor.id}')">← Back</button>
      <button class="btn btn-primary" onclick="goBookingStep(3,'${tutor.id}')">Review Booking →</button>
    </div>
  `;
}

function renderStep3(tutor) {
  const subjectName = getSubjectName(bookingSelectedSubject);
  const endHour = parseInt(bookingSelectedTime.split(':')[0]) + 1;
  const endTime = `${String(endHour).padStart(2, '0')}:00`;
  const platformFee = Math.round(tutor.hourlyRate * 0.1);
  const total = tutor.hourlyRate + platformFee;

  return `
    <h3 style="font-family:var(--font-heading);font-weight:700;margin-bottom:1.5rem;">Review & Confirm</h3>
    <div style="display:flex;align-items:center;gap:1rem;padding:1rem;background:var(--bg-surface);border-radius:var(--radius-md);margin-bottom:1.5rem;">
      <div class="tutor-avatar" style="width:50px;height:50px;font-size:1rem;">${tutor.initials}</div>
      <div>
        <div style="font-weight:700;">${tutor.name}</div>
        <div style="font-size:0.85rem;color:var(--text-secondary);">${tutor.headline}</div>
      </div>
    </div>
    <div class="booking-summary">
      <div class="summary-row"><span style="color:var(--text-secondary);">Subject</span><span>${subjectName}</span></div>
      <div class="summary-row"><span style="color:var(--text-secondary);">Date</span><span>${formatDate(bookingSelectedDate)}</span></div>
      <div class="summary-row"><span style="color:var(--text-secondary);">Time</span><span>${bookingSelectedTime} — ${endTime} (1 hour)</span></div>
      <div class="summary-row"><span style="color:var(--text-secondary);">Session Fee</span><span>${formatCurrency(tutor.hourlyRate)}</span></div>
      <div class="summary-row"><span style="color:var(--text-secondary);">Platform Fee</span><span>${formatCurrency(platformFee)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatCurrency(total)}</span></div>
    </div>
    <div style="display:flex;justify-content:space-between;margin-top:2rem;">
      <button class="btn btn-secondary" onclick="goBookingStep(2,'${tutor.id}')">← Back</button>
      <button class="btn btn-accent btn-lg" onclick="confirmBooking('${tutor.id}')">✓ Confirm Booking</button>
    </div>
  `;
}

function selectBookingDate(dateStr) {
  bookingSelectedDate = dateStr;
  bookingSelectedTime = null;
  const tutor = getTutor(AppState.bookingDraft.tutorId);
  if (tutor) renderBookingPage(tutor);
}

function selectBookingTime(time) {
  bookingSelectedTime = time;
  const tutor = getTutor(AppState.bookingDraft.tutorId);
  if (tutor) renderBookingPage(tutor);
}

function changeCalMonth(delta) {
  bookingCalMonth += delta;
  if (bookingCalMonth > 11) { bookingCalMonth = 0; bookingCalYear++; }
  if (bookingCalMonth < 0) { bookingCalMonth = 11; bookingCalYear--; }
  const tutor = getTutor(AppState.bookingDraft.tutorId);
  if (tutor) renderBookingPage(tutor);
}

function goBookingStep(step, tutorId) {
  AppState.bookingDraft.step = step;
  if (step === 2) {
    bookingSelectedSubject = document.getElementById('booking-subject')?.value || bookingSelectedSubject;
  }
  const tutor = getTutor(tutorId);
  if (tutor) renderBookingPage(tutor);
}

function confirmBooking(tutorId) {
  const tutor = getTutor(tutorId);
  const endHour = parseInt(bookingSelectedTime.split(':')[0]) + 1;
  const endTime = `${String(endHour).padStart(2, '0')}:00`;

  BOOKINGS.push({
    id: uid(), studentId: 'u1', tutorId, subjectId: bookingSelectedSubject,
    date: bookingSelectedDate, startTime: bookingSelectedTime, endTime,
    status: 'pending', fee: tutor.hourlyRate
  });

  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="booking-page" style="display:flex;align-items:center;justify-content:center;min-height:80vh;">
      <div class="success-animation">
        <div class="success-checkmark">✓</div>
        <h2 class="success-title">Booking Confirmed!</h2>
        <p class="success-subtitle" style="margin-bottom:1.5rem;">Your session with ${tutor.name} has been booked successfully.</p>
        <div class="booking-summary" style="text-align:left;max-width:400px;margin:0 auto 2rem;">
          <div class="summary-row"><span style="color:var(--text-secondary);">Subject</span><span>${getSubjectName(bookingSelectedSubject)}</span></div>
          <div class="summary-row"><span style="color:var(--text-secondary);">Date</span><span>${formatDate(bookingSelectedDate)}</span></div>
          <div class="summary-row"><span style="color:var(--text-secondary);">Time</span><span>${bookingSelectedTime} — ${endTime}</span></div>
        </div>
        <div style="display:flex;gap:1rem;justify-content:center;">
          <a href="#/dashboard" class="btn btn-primary">Go to Dashboard</a>
          <a href="#/search" class="btn btn-secondary">Book Another</a>
        </div>
      </div>
    </div>
  `;

  showToast('Session booked successfully! 🎉', 'success');
}
