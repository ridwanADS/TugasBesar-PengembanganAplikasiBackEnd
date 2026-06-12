// ==========================================
// Profile Page — User Info & Bookmarks
// ==========================================

function renderProfilePage() {
  const user = getCurrentUser();
  if (!user) return '';

  return `
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Profile Header -->
      <div class="bg-surface-800/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 mb-8">
        <div class="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <!-- Avatar -->
          <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-xl shadow-primary-500/20 flex-shrink-0">
            <span class="text-3xl font-display font-bold text-white">${user.name.charAt(0).toUpperCase()}</span>
          </div>
          
          <div class="text-center sm:text-left">
            <h1 class="text-2xl font-display font-bold text-white mb-1">${user.name}</h1>
            <p class="text-gray-400 flex items-center justify-center sm:justify-start gap-2">
              <i data-lucide="mail" class="w-4 h-4"></i>
              ${user.email}
            </p>
            <span class="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-lg text-xs font-medium ${user.role === 'admin' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-primary-500/10 text-primary-400 border border-primary-500/20'}">
              <i data-lucide="${user.role === 'admin' ? 'shield' : 'user'}" class="w-3 h-3"></i>
              ${user.role === 'admin' ? 'Administrator' : 'Pengguna'}
            </span>
          </div>
        </div>
      </div>

      <!-- Bookmarked Events -->
      <div>
        <div class="flex items-center gap-3 mb-6">
          <div class="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center">
            <i data-lucide="bookmark" class="w-5 h-5 text-primary-400"></i>
          </div>
          <div>
            <h2 class="text-xl font-display font-bold text-white">Acara Tersimpan</h2>
            <p class="text-sm text-gray-400" id="bookmark-count-text">Memuat...</p>
          </div>
        </div>

        <!-- Loading -->
        <div id="bookmarks-loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${renderSkeletonCards(3)}
        </div>

        <!-- Bookmarks grid -->
        <div id="bookmarks-grid" class="hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        </div>

        <!-- Empty state -->
        <div id="bookmarks-empty" class="hidden text-center py-16">
          <div class="empty-state inline-block mb-6">
            <div class="w-24 h-24 rounded-3xl bg-surface-800/80 border border-white/5 flex items-center justify-center mx-auto">
              <i data-lucide="bookmark-x" class="w-12 h-12 text-gray-600"></i>
            </div>
          </div>
          <h3 class="text-xl font-display font-semibold text-gray-300 mb-2">Belum Ada Bookmark</h3>
          <p class="text-gray-500 mb-6">Mulai simpan acara favorit Anda dari halaman beranda</p>
          <a href="#" data-page="home" class="nav-link inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary-500/10 text-primary-400 border border-primary-500/20 hover:bg-primary-500/20 transition-all duration-200 text-sm font-medium">
            <i data-lucide="compass" class="w-4 h-4"></i>
            Jelajahi Acara
          </a>
        </div>
      </div>
    </div>
  `;
}

function renderBookmarkCard(bookmark) {
  const event = bookmark.event;
  if (!event) return '';

  const date = new Date(event.event_date);
  const formattedDate = date.toLocaleDateString('id-ID', {
    weekday: 'short',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const posterSrc = event.poster_url
    ? event.poster_url
    : `https://placehold.co/400x300/1e293b/64748b?text=${encodeURIComponent(event.title)}`;

  return `
    <div class="event-card bg-surface-800/50 border border-white/5 rounded-3xl overflow-hidden group" data-bookmark-event-id="${event.id}">
      <div class="poster-wrapper relative h-48 overflow-hidden">
        <img src="${posterSrc}" alt="${event.title}"
          class="w-full h-full object-cover"
          onerror="this.src='https://placehold.co/400x300/1e293b/64748b?text=No+Image'">
        <div class="absolute inset-0 bg-gradient-to-t from-surface-800/80 via-transparent to-transparent"></div>
      </div>
      <div class="p-5 space-y-3">
        <h3 class="text-lg font-display font-bold text-white group-hover:text-primary-300 transition-colors line-clamp-2">${event.title}</h3>
        <div class="space-y-2">
          <div class="flex items-center gap-2 text-sm text-gray-400">
            <i data-lucide="calendar" class="w-3.5 h-3.5 text-primary-500/70"></i>
            <span>${formattedDate}</span>
          </div>
          <div class="flex items-center gap-2 text-sm text-gray-400">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-primary-500/70"></i>
            <span class="line-clamp-1">${event.location}</span>
          </div>
        </div>
        <button onclick="removeBookmarkFromProfile(${event.id}, this)"
          class="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-400 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 hover:border-red-500/20 transition-all duration-200">
          <i data-lucide="bookmark-minus" class="w-4 h-4"></i>
          Hapus Bookmark
        </button>
      </div>
    </div>
  `;
}

async function initProfilePage() {
  if (!isLoggedIn()) {
    navigateTo('login');
    return;
  }

  try {
    const data = await apiFetch('/bookmarks');
    const loadingEl = document.getElementById('bookmarks-loading');
    const gridEl = document.getElementById('bookmarks-grid');
    const emptyEl = document.getElementById('bookmarks-empty');
    const countEl = document.getElementById('bookmark-count-text');

    if (loadingEl) loadingEl.classList.add('hidden');

    if (data.success && data.data.length > 0) {
      gridEl.innerHTML = data.data.map(renderBookmarkCard).join('');
      gridEl.classList.remove('hidden');
      countEl.textContent = `${data.data.length} acara tersimpan`;
      lucide.createIcons({ nodes: [gridEl] });
    } else {
      emptyEl.classList.remove('hidden');
      countEl.textContent = 'Belum ada acara tersimpan';
      lucide.createIcons({ nodes: [emptyEl] });
    }
  } catch (error) {
    document.getElementById('bookmarks-loading')?.classList.add('hidden');
    showToast('Gagal memuat bookmark', 'error');
  }
}

async function removeBookmarkFromProfile(eventId, btnElement) {
  try {
    await apiFetch(`/bookmarks/${eventId}`, { method: 'DELETE' });
    showToast('Bookmark dihapus', 'info');

    // Remove card with animation
    const card = btnElement.closest('[data-bookmark-event-id]');
    if (card) {
      card.style.transition = 'opacity 0.3s, transform 0.3s';
      card.style.opacity = '0';
      card.style.transform = 'scale(0.95)';
      setTimeout(() => {
        card.remove();
        // Check if grid is now empty
        const gridEl = document.getElementById('bookmarks-grid');
        const emptyEl = document.getElementById('bookmarks-empty');
        const countEl = document.getElementById('bookmark-count-text');
        if (gridEl && gridEl.children.length === 0) {
          gridEl.classList.add('hidden');
          emptyEl?.classList.remove('hidden');
          lucide.createIcons({ nodes: [emptyEl] });
          if (countEl) countEl.textContent = 'Belum ada acara tersimpan';
        } else if (countEl && gridEl) {
          countEl.textContent = `${gridEl.children.length} acara tersimpan`;
        }
      }, 300);
    }

    // Update global bookmark set
    if (window._userBookmarks) {
      window._userBookmarks.delete(eventId);
    }
  } catch (error) {
    showToast(error.data?.message || 'Gagal menghapus bookmark', 'error');
  }
}
