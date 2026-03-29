// ============================================
// FindGuru — Auth Pages (Login / Signup)
// ============================================

registerRoute('/login', function () {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="auth-page">
      <div class="auth-visual">
        <div class="auth-visual-content">
          <div class="auth-visual-icon">🎓</div>
          <h2>Welcome Back!</h2>
          <p>Continue your learning journey with FindGuru. Your trusted local tutors are waiting.</p>
        </div>
      </div>
      <div class="auth-form-section">
        <div class="auth-form-wrapper">
          <h2 class="auth-form-title">Sign In</h2>
          <p class="auth-form-subtitle">Enter your credentials to access your account</p>
          <form class="auth-form" id="login-form" onsubmit="handleLogin(event)">
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input class="form-input" type="email" id="login-email" placeholder="you@example.com" required />
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input class="form-input" type="password" id="login-password" placeholder="Enter your password" required />
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.85rem;">
              <label style="display:flex;align-items:center;gap:0.4rem;color:var(--text-secondary);cursor:pointer;">
                <input type="checkbox" style="accent-color:var(--primary);" /> Remember me
              </label>
              <a href="#" style="color:var(--primary-light);">Forgot password?</a>
            </div>
            <button type="submit" class="btn btn-primary btn-lg" style="width:100%;">Sign In</button>
          </form>
          <div class="auth-divider">or</div>
          <button class="btn btn-secondary" style="width:100%;" disabled>🔵 Continue with Google</button>
          <div class="auth-footer">
            Don't have an account? <a href="#/signup">Sign Up</a>
          </div>
        </div>
      </div>
    </div>
  `;
});

registerRoute('/signup', function () {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="auth-page">
      <div class="auth-visual">
        <div class="auth-visual-content">
          <div class="auth-visual-icon">⚡</div>
          <h2>Join FindGuru</h2>
          <p>Whether you want to learn or teach — create your account and join India's fastest growing offline learning platform.</p>
        </div>
      </div>
      <div class="auth-form-section">
        <div class="auth-form-wrapper">
          <h2 class="auth-form-title">Create Account</h2>
          <p class="auth-form-subtitle">Choose your role and get started</p>
          <form class="auth-form" id="signup-form" onsubmit="handleSignup(event)">
            <div class="role-selector">
              <div class="role-option active" id="role-student" onclick="selectRole('student')">
                <div class="role-option-icon">📖</div>
                <div class="role-option-label">I'm a Student</div>
              </div>
              <div class="role-option" id="role-tutor" onclick="selectRole('tutor')">
                <div class="role-option-icon">🎓</div>
                <div class="role-option-label">I'm a Tutor</div>
              </div>
            </div>
            <input type="hidden" id="signup-role" value="student" />
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input class="form-input" type="text" id="signup-name" placeholder="Your full name" required />
            </div>
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input class="form-input" type="email" id="signup-email" placeholder="you@example.com" required />
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input class="form-input" type="tel" id="signup-phone" placeholder="+91 98765 43210" />
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input class="form-input" type="password" id="signup-password" placeholder="Min. 8 characters" required minlength="8" />
            </div>
            <button type="submit" class="btn btn-primary btn-lg" style="width:100%;">Create Account</button>
          </form>
          <div class="auth-divider">or</div>
          <button class="btn btn-secondary" style="width:100%;" disabled>🔵 Sign up with Google</button>
          <div class="auth-footer">
            Already have an account? <a href="#/login">Sign In</a>
          </div>
        </div>
      </div>
    </div>
  `;

  // Check URL params for role
  if (window.location.hash.includes('role=tutor')) {
    selectRole('tutor');
  }
});

function selectRole(role) {
  document.getElementById('signup-role').value = role;
  document.getElementById('role-student').classList.toggle('active', role === 'student');
  document.getElementById('role-tutor').classList.toggle('active', role === 'tutor');
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  // Simulate login
  AppState.currentUser = {
    id: 'u1', name: 'Student User', email: email, role: 'student', avatar: null
  };
  AppState.isAuthenticated = true;
  updateNavAuth();
  showToast('Welcome back! Login successful.', 'success');
  navigateTo('/dashboard');
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const role = document.getElementById('signup-role').value;
  
  AppState.currentUser = { id: 'u1', name, email, role, avatar: null };
  AppState.isAuthenticated = true;
  updateNavAuth();
  showToast(`Welcome, ${name}! Account created successfully.`, 'success');
  navigateTo('/dashboard');
}

function updateNavAuth() {
  const navActions = document.getElementById('nav-actions');
  const mobileActions = document.getElementById('mobile-actions');
  
  if (AppState.isAuthenticated) {
    const user = AppState.currentUser;
    const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2);
    const html = `
      <a href="#/dashboard" class="btn btn-ghost btn-sm">Dashboard</a>
      <div class="tutor-avatar" style="width:36px;height:36px;font-size:0.8rem;cursor:pointer;" onclick="navigateTo('/dashboard')" title="${user.name}">${initials}</div>
      <button class="btn btn-ghost btn-sm" onclick="handleLogout()" title="Logout">⏻</button>
    `;
    if (navActions) navActions.innerHTML = html;
    if (mobileActions) mobileActions.innerHTML = `<a href="#/dashboard" class="mobile-link" style="font-size:1.2rem;">Dashboard</a><button class="mobile-link" onclick="handleLogout()" style="font-size:1.2rem;">Logout</button>`;
  } else {
    const html = `
      <a href="#/login" class="btn btn-ghost btn-sm">Sign In</a>
      <a href="#/signup" class="btn btn-primary btn-sm">Get Started</a>
    `;
    if (navActions) navActions.innerHTML = html;
    if (mobileActions) mobileActions.innerHTML = `<a href="#/login" class="mobile-link" style="font-size:1.2rem;">Sign In</a><a href="#/signup" class="btn btn-primary" style="margin-top:0.5rem;">Get Started</a>`;
  }
}

function handleLogout() {
  AppState.currentUser = null;
  AppState.isAuthenticated = false;
  updateNavAuth();
  showToast('Logged out successfully.', 'info');
  navigateTo('/');
}
