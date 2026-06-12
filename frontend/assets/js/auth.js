// ==========================================
// Auth Pages — Login & Register
// ==========================================

function renderLoginPage() {
  return `
    <div class="min-h-[80vh] flex items-center justify-center px-4 hero-gradient">
      <div class="w-full max-w-md">
        <!-- Header -->
        <div class="text-center mb-8">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-primary-500/20">
            <i data-lucide="log-in" class="w-8 h-8 text-white"></i>
          </div>
          <h1 class="text-3xl font-display font-bold text-white mb-2">Selamat Datang</h1>
          <p class="text-gray-400">Masuk ke akun GigTix Anda</p>
        </div>

        <!-- Form -->
        <form id="login-form" class="bg-surface-800/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-2xl space-y-5">
          <div class="form-group">
            <label for="login-email" class="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <div class="relative">
              <i data-lucide="mail" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"></i>
              <input type="email" id="login-email" required
                class="input-glow w-full bg-surface-900/80 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all duration-300"
                placeholder="nama@email.com">
            </div>
          </div>

          <div class="form-group">
            <label for="login-password" class="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <div class="relative">
              <i data-lucide="lock" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"></i>
              <input type="password" id="login-password" required
                class="input-glow w-full bg-surface-900/80 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all duration-300"
                placeholder="Masukkan password">
            </div>
          </div>

          <button type="submit" id="login-submit-btn"
            class="btn-primary w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 flex items-center justify-center gap-2">
            <span>Masuk</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>

          <p class="text-center text-sm text-gray-400">
            Belum punya akun?
            <a href="#" data-page="register" class="nav-link text-primary-400 hover:text-primary-300 font-medium transition-colors">Daftar sekarang</a>
          </p>
        </form>
      </div>
    </div>
  `;
}

function renderRegisterPage() {
  return `
    <div class="min-h-[80vh] flex items-center justify-center px-4 hero-gradient">
      <div class="w-full max-w-md">
        <!-- Header -->
        <div class="text-center mb-8">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-primary-500/20">
            <i data-lucide="user-plus" class="w-8 h-8 text-white"></i>
          </div>
          <h1 class="text-3xl font-display font-bold text-white mb-2">Buat Akun Baru</h1>
          <p class="text-gray-400">Bergabung dengan komunitas GigTix</p>
        </div>

        <!-- Form -->
        <form id="register-form" class="bg-surface-800/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-2xl space-y-5">
          <div class="form-group">
            <label for="register-name" class="block text-sm font-medium text-gray-300 mb-2">Nama Lengkap</label>
            <div class="relative">
              <i data-lucide="user" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"></i>
              <input type="text" id="register-name" required minlength="2"
                class="input-glow w-full bg-surface-900/80 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all duration-300"
                placeholder="John Doe">
            </div>
          </div>

          <div class="form-group">
            <label for="register-email" class="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <div class="relative">
              <i data-lucide="mail" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"></i>
              <input type="email" id="register-email" required
                class="input-glow w-full bg-surface-900/80 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all duration-300"
                placeholder="nama@email.com">
            </div>
          </div>

          <div class="form-group">
            <label for="register-password" class="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <div class="relative">
              <i data-lucide="lock" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"></i>
              <input type="password" id="register-password" required minlength="6"
                class="input-glow w-full bg-surface-900/80 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all duration-300"
                placeholder="Minimal 6 karakter">
            </div>
          </div>

          <button type="submit" id="register-submit-btn"
            class="btn-primary w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 flex items-center justify-center gap-2">
            <span>Daftar</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>

          <p class="text-center text-sm text-gray-400">
            Sudah punya akun?
            <a href="#" data-page="login" class="nav-link text-primary-400 hover:text-primary-300 font-medium transition-colors">Masuk di sini</a>
          </p>
        </form>
      </div>
    </div>
  `;
}

function initLoginPage() {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('login-submit-btn');
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    btn.disabled = true;
    btn.innerHTML = '<span class="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full inline-block"></span>';

    try {
      const data = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      saveAuth(data.token, data.user);
      showToast(`Selamat datang, ${data.user.name}! 🎉`, 'success');

      // Redirect berdasarkan role
      if (data.user.role === 'admin') {
        navigateTo('admin');
      } else {
        navigateTo('home');
      }
    } catch (error) {
      showToast(error.data?.message || 'Login gagal', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<span>Masuk</span><i data-lucide="arrow-right" class="w-4 h-4"></i>';
      lucide.createIcons({ nodes: [btn] });
    }
  });
}

function initRegisterPage() {
  const form = document.getElementById('register-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('register-submit-btn');
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;

    btn.disabled = true;
    btn.innerHTML = '<span class="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full inline-block"></span>';

    try {
      const data = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });

      saveAuth(data.token, data.user);
      showToast('Registrasi berhasil! 🎉', 'success');
      navigateTo('home');
    } catch (error) {
      showToast(error.data?.message || 'Registrasi gagal', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<span>Daftar</span><i data-lucide="arrow-right" class="w-4 h-4"></i>';
      lucide.createIcons({ nodes: [btn] });
    }
  });
}
