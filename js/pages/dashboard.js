// ============================================
// FindGuru — Dashboard Page
// ============================================

registerRoute('/dashboard', function () {
  if (!AppState.isAuthenticated) {
    showToast('Please sign in to access your dashboard.', 'error');
    navigateTo('/login');
    return;
  }

  const user = AppState.currentUser;
  if (user.role === 'tutor') {
    renderTutorDashboard(user);
  } else {
    renderStudentDashboard(user);
  }
});

function renderStudentDashboard(user) {
  const app = document.getElementById('app');
  const upcomingBookings = BOOKINGS.filter(b => b.studentId === 'u1' && (b.status === 'confirmed' || b.status === 'pending'));
  const pastBookings = BOOKINGS.filter(b => b.studentId === 'u1' && b.status === 'completed');
  const totalSpent = BOOKINGS.filter(b => b.studentId === 'u1').reduce((s, b) => s + b.fee, 0);
  const recommended = TUTORS.filter(t => t.rating >= 4.7).slice(0, 3);

  app.innerHTML = `
    <div class="dashboard-page">
      <div class="dashboard-header">
        <h1 class="dashboard-greeting">Hey, ${user.name.split(' ')[0]}! 👋</h1>
        <p class="dashboard-subtitle">Here's your learning overview</p>
      </div>

      <div class="dashboard-grid">
        <div class="stat-card">
          <div class="stat-card-icon purple">📚</div>
          <div class="stat-card-value">${upcomingBookings.length}</div>
          <div class="stat-card-label">Upcoming Sessions</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-icon green">✓</div>
          <div class="stat-card-value">${pastBookings.length}</div>
          <div class="stat-card-label">Completed Sessions</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-icon orange">🎓</div>
          <div class="stat-card-value">${new Set(BOOKINGS.filter(b => b.studentId === 'u1').map(b => b.tutorId)).size}</div>
          <div class="stat-card-label">Tutors Connected</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-icon yellow">💰</div>
          <div class="stat-card-value">${formatCurrency(totalSpent)}</div>
          <div class="stat-card-label">Total Invested</div>
        </div>
      </div>

      <div class="dashboard-section">
        <div class="dashboard-section-header">
          <h3 class="dashboard-section-title">Upcoming Sessions</h3>
          <a href="#/search" class="btn btn-primary btn-sm">Book New Session</a>
        </div>
        ${upcomingBookings.length > 0
          ? upcomingBookings.map(b => renderBookingListItem(b)).join('')
          : '<div class="glass-card" style="padding:2rem;text-align:center;"><p style="color:var(--text-muted);">No upcoming sessions. <a href="#/search" style="color:var(--primary-light);">Find a tutor</a> to get started!</p></div>'
        }
      </div>

      <div class="dashboard-section">
        <div class="dashboard-section-header">
          <h3 class="dashboard-section-title">Past Sessions</h3>
        </div>
        ${pastBookings.length > 0
          ? pastBookings.map(b => renderBookingListItem(b)).join('')
          : '<div class="glass-card" style="padding:2rem;text-align:center;"><p style="color:var(--text-muted);">No completed sessions yet.</p></div>'
        }
      </div>

      <div class="dashboard-section">
        <div class="dashboard-section-header">
          <h3 class="dashboard-section-title">Recommended For You</h3>
          <a href="#/search" class="btn btn-ghost btn-sm">See All →</a>
        </div>
        <div class="tutors-grid">
          ${recommended.map(t => renderTutorCard(t)).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderTutorDashboard(user) {
  const app = document.getElementById('app');
  const myBookings = BOOKINGS.filter(b => b.tutorId === 't1');
  const upcoming = myBookings.filter(b => b.status === 'confirmed' || b.status === 'pending');
  const completed = myBookings.filter(b => b.status === 'completed');
  const earnings = completed.reduce((s, b) => s + b.fee, 0);

  app.innerHTML = `
    <div class="dashboard-page">
      <div class="dashboard-header">
        <h1 class="dashboard-greeting">Welcome, ${user.name.split(' ')[0]}! 🎓</h1>
        <p class="dashboard-subtitle">Manage your tutoring sessions</p>
      </div>

      <div class="dashboard-grid">
        <div class="stat-card">
          <div class="stat-card-icon purple">📅</div>
          <div class="stat-card-value">${upcoming.length}</div>
          <div class="stat-card-label">Upcoming Sessions</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-icon green">✓</div>
          <div class="stat-card-value">${completed.length}</div>
          <div class="stat-card-label">Completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-icon orange">⭐</div>
          <div class="stat-card-value">4.9</div>
          <div class="stat-card-label">Avg Rating</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-icon yellow">💰</div>
          <div class="stat-card-value">${formatCurrency(earnings)}</div>
          <div class="stat-card-label">Total Earnings</div>
        </div>
      </div>

      <!-- Profile Completion -->
      <div class="glass-card" style="padding:1.5rem;margin-bottom:2rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
          <h4 style="font-family:var(--font-heading);font-weight:700;">Profile Completion</h4>
          <span style="color:var(--secondary);font-weight:700;">85%</span>
        </div>
        <div style="width:100%;height:8px;background:var(--bg-surface);border-radius:var(--radius-full);overflow:hidden;">
          <div style="width:85%;height:100%;background:linear-gradient(90deg,var(--primary),var(--secondary));border-radius:var(--radius-full);transition:width 1s ease;"></div>
        </div>
        <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.5rem;">Add certificates to reach 100%</p>
      </div>

      <div class="dashboard-section">
        <div class="dashboard-section-header">
          <h3 class="dashboard-section-title">Upcoming Sessions</h3>
        </div>
        ${upcoming.length > 0
          ? upcoming.map(b => renderBookingListItem(b)).join('')
          : '<div class="glass-card" style="padding:2rem;text-align:center;"><p style="color:var(--text-muted);">No upcoming sessions.</p></div>'
        }
      </div>

      <div class="dashboard-section">
        <div class="dashboard-section-header">
          <h3 class="dashboard-section-title">Session History</h3>
        </div>
        ${completed.length > 0
          ? completed.map(b => renderBookingListItem(b)).join('')
          : '<div class="glass-card" style="padding:2rem;text-align:center;"><p style="color:var(--text-muted);">No completed sessions yet.</p></div>'
        }
      </div>
    </div>
  `;
}
