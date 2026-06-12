// ==========================================
// Client-Side Router (SPA-like Navigation)
// ==========================================

let _currentPage = 'home';

/**
 * Navigasi ke halaman tertentu
 * @param {string} page - Nama halaman: home, login, register, profile, admin
 */
function navigateTo(page) {
  _currentPage = page;
  const appContent = document.getElementById('app-content');

  // Render page content
  let html = '';
  switch (page) {
    case 'home':
      html = renderHomePage();
      break;
    case 'login':
      html = renderLoginPage();
      break;
    case 'register':
      html = renderRegisterPage();
      break;
    case 'profile':
      html = renderProfilePage();
      break;
    case 'admin':
      html = renderAdminPage();
      break;
    default:
      html = renderHomePage();
      page = 'home';
  }

  // Inject content with animation
  appContent.style.animation = 'none';
  appContent.offsetHeight; // Trigger reflow
  appContent.style.animation = 'fadeIn 0.3s ease-out';
  appContent.innerHTML = html;

  // Initialize icons
  lucide.createIcons();

  // Initialize page-specific logic
  switch (page) {
    case 'home':
      initHomePage();
      break;
    case 'login':
      initLoginPage();
      break;
    case 'register':
      initRegisterPage();
      break;
    case 'profile':
      initProfilePage();
      break;
    case 'admin':
      initAdminPage();
      break;
  }

  // Update navigation state
  updateNavState();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update URL hash
  window.location.hash = page;
}

/**
 * Update tampilan navbar berdasarkan auth state
 */
function updateNavState() {
  const loggedIn = isLoggedIn();
  const admin = isAdmin();
  const user = getCurrentUser();

  // Guest / logged-in buttons
  const guestBtns = document.getElementById('guest-buttons');
  const userBtns = document.getElementById('user-buttons');
  const userName = document.getElementById('user-name-display');

  if (loggedIn) {
    guestBtns.classList.add('hidden');
    userBtns.classList.remove('hidden');
    userBtns.classList.add('flex');
    if (userName && user) userName.textContent = user.name;
  } else {
    guestBtns.classList.remove('hidden');
    userBtns.classList.add('hidden');
    userBtns.classList.remove('flex');
  }

  // Auth-only nav items
  document.querySelectorAll('.auth-only').forEach((el) => {
    if (loggedIn) el.classList.remove('hidden');
    else el.classList.add('hidden');
  });

  // Admin-only nav items
  document.querySelectorAll('.admin-only').forEach((el) => {
    if (admin) el.classList.remove('hidden');
    else el.classList.add('hidden');
  });

  // Active nav item
  document.querySelectorAll('.nav-item').forEach((el) => {
    el.classList.remove('active');
    if (el.dataset.page === _currentPage) {
      el.classList.add('active');
    }
  });
}

/**
 * Inisialisasi router dan event listeners
 */
function initRouter() {
  // Handle navigation links
  document.addEventListener('click', (e) => {
    const navLink = e.target.closest('.nav-link');
    if (navLink && navLink.dataset.page) {
      e.preventDefault();
      navigateTo(navLink.dataset.page);

      // Close mobile menu
      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    }
  });

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const mobileMenu = document.getElementById('mobile-menu');
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Logout button
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearAuth();
      showToast('Berhasil keluar', 'info');
      navigateTo('home');
    });
  }

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });

  // Handle browser back/forward
  window.addEventListener('hashchange', () => {
    const page = window.location.hash.replace('#', '') || 'home';
    if (page !== _currentPage) {
      navigateTo(page);
    }
  });

  // Initial page load from hash
  const initialPage = window.location.hash.replace('#', '') || 'home';
  navigateTo(initialPage);
}

// ==========================================
// Boot Application
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initRouter();
});
