// ==========================================
// API Helper — Fetch wrapper dengan auth token
// ==========================================

const API_BASE = '/api';

/**
 * Ambil JWT token dari localStorage
 */
function getToken() {
  return localStorage.getItem('gigtix_token');
}

/**
 * Simpan token dan data user ke localStorage
 */
function saveAuth(token, user) {
  localStorage.setItem('gigtix_token', token);
  localStorage.setItem('gigtix_user', JSON.stringify(user));
}

/**
 * Hapus data auth dari localStorage
 */
function clearAuth() {
  localStorage.removeItem('gigtix_token');
  localStorage.removeItem('gigtix_user');
}

/**
 * Ambil data user yang sedang login
 */
function getCurrentUser() {
  const user = localStorage.getItem('gigtix_user');
  return user ? JSON.parse(user) : null;
}

/**
 * Cek apakah user sudah login
 */
function isLoggedIn() {
  return !!getToken();
}

/**
 * Cek apakah user adalah admin
 */
function isAdmin() {
  const user = getCurrentUser();
  return user && user.role === 'admin';
}

/**
 * Fetch API wrapper dengan auto-attach token
 * @param {string} endpoint - API endpoint (tanpa base URL)
 * @param {object} options - Fetch options
 * @returns {Promise<object>} - Response JSON
 */
async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;

  const headers = options.headers || {};

  // Auto-attach token jika ada
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Jangan set Content-Type jika body adalah FormData (multer)
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    // Jika token expired atau invalid, logout otomatis
    if (response.status === 401) {
      clearAuth();
      showToast('Sesi berakhir. Silakan login kembali', 'warning');
      navigateTo('login');
      return data;
    }

    if (!response.ok) {
      throw { response, data };
    }

    return data;
  } catch (error) {
    if (error.data) {
      throw error;
    }
    console.error('API Error:', error);
    throw { data: { success: false, message: 'Gagal terhubung ke server' } };
  }
}

// ==========================================
// Toast Notification System
// ==========================================
function showToast(message, type = 'info', duration = 4000) {
  const container = document.getElementById('toast-container');

  const icons = {
    success: 'check-circle',
    error: 'x-circle',
    warning: 'alert-triangle',
    info: 'info',
  };

  const colors = {
    success: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-300',
    error: 'from-red-500/20 to-red-500/5 border-red-500/30 text-red-300',
    warning: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-300',
    info: 'from-primary-500/20 to-primary-500/5 border-primary-500/30 text-primary-300',
  };

  const toast = document.createElement('div');
  toast.className = `toast-enter flex items-center gap-3 px-5 py-3.5 rounded-2xl border bg-gradient-to-r ${colors[type]} backdrop-blur-xl shadow-2xl max-w-sm`;
  toast.innerHTML = `
    <i data-lucide="${icons[type]}" class="w-5 h-5 flex-shrink-0"></i>
    <p class="text-sm font-medium">${message}</p>
  `;

  container.appendChild(toast);
  lucide.createIcons({ nodes: [toast] });

  setTimeout(() => {
    toast.classList.remove('toast-enter');
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
