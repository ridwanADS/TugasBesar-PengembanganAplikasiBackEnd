// ==========================================
// Homepage — Daftar Acara (Event Cards)
// ==========================================

function renderHomePage() {
  return `
    <div class="hero-gradient">
      <!-- Hero Section -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div class="text-center max-w-3xl mx-auto">
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
            Temukan <span class="gradient-text">Acara Musik</span> Terbaik
          </h1>
          <p class="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Jelajahi konser, festival, dan gigs komunitas lokal. Simpan acara favorit Anda dan jangan lewatkan momen terbaik!
          </p>
          <div class="flex items-center justify-center gap-3">
            <div class="relative flex-1 max-w-md">
              <i data-lucide="search" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"></i>
              <input type="text" id="search-events" placeholder="Cari acara, lokasi, atau artis..."
                class="input-glow w-full bg-surface-800/80 border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all duration-300">
            </div>
          </div>
        </div>
      </section>

      <!-- Events Grid -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-2xl font-display font-bold text-white">Acara Mendatang</h2>
            <p class="text-sm text-gray-400 mt-1" id="events-count-text">Memuat acara...</p>
          </div>
        </div>

        <!-- Loading skeleton -->
        <div id="events-loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${renderSkeletonCards(6)}
        </div>

        <!-- Events grid -->
        <div id="events-grid" class="hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        </div>

        <!-- Empty state -->
        <div id="events-empty" class="hidden text-center py-20">
          <div class="empty-state inline-block mb-6">
            <div class="w-24 h-24 rounded-3xl bg-surface-800/80 border border-white/5 flex items-center justify-center mx-auto">
              <i data-lucide="calendar-x" class="w-12 h-12 text-gray-600"></i>
            </div>
          </div>
          <h3 class="text-xl font-display font-semibold text-gray-300 mb-2">Belum Ada Acara</h3>
          <p class="text-gray-500">Acara baru akan segera ditambahkan. Nantikan!</p>
        </div>
      </section>
    </div>
  `;
}

function renderSkeletonCards(count) {
  let cards = '';
  for (let i = 0; i < count; i++) {
    cards += `
      <div class="bg-surface-800/50 border border-white/5 rounded-3xl overflow-hidden">
        <div class="shimmer h-52 w-full"></div>
        <div class="p-5 space-y-3">
          <div class="shimmer h-5 w-3/4 rounded-lg"></div>
          <div class="shimmer h-4 w-1/2 rounded-lg"></div>
          <div class="shimmer h-4 w-2/3 rounded-lg"></div>
        </div>
      </div>
    `;
  }
  return cards;
}

function renderEventCard(event) {
  const date = new Date(event.event_date);
  const formattedDate = date.toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const monthShort = date.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase();
  const dayNum = date.getDate();

  const posterSrc = event.poster_url
    ? event.poster_url
    : `https://placehold.co/400x300/1e293b/64748b?text=${encodeURIComponent(event.title)}`;

  const isBookmarked = window._userBookmarks && window._userBookmarks.has(event.id);

  return `
    <div class="event-card bg-surface-800/50 border border-white/5 rounded-3xl overflow-hidden group" data-event-id="${event.id}">
      <!-- Poster -->
      <div class="poster-wrapper relative h-52 overflow-hidden">
        <img src="${posterSrc}" alt="${event.title}"
          class="w-full h-full object-cover"
          onerror="this.src='https://placehold.co/400x300/1e293b/64748b?text=No+Image'">
        
        <!-- Date badge -->
        <div class="absolute top-4 left-4 bg-surface-900/90 backdrop-blur-md rounded-2xl px-3 py-2 text-center border border-white/10">
          <div class="text-xs font-bold text-primary-400 uppercase">${monthShort}</div>
          <div class="text-lg font-display font-bold text-white -mt-0.5">${dayNum}</div>
        </div>

        <!-- Bookmark button -->
        <button onclick="handleBookmark(${event.id}, this)" 
          class="absolute top-4 right-4 w-10 h-10 rounded-xl ${isBookmarked ? 'bg-primary-500 text-white' : 'bg-surface-900/90 text-gray-400 hover:text-primary-400'} backdrop-blur-md border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110"
          title="${isBookmarked ? 'Hapus dari bookmark' : 'Simpan acara'}">
          <i data-lucide="${isBookmarked ? 'bookmark-check' : 'bookmark'}" class="w-4 h-4"></i>
        </button>

        <!-- Gradient overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-surface-800/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <!-- Content -->
      <div class="p-5 space-y-3">
        <h3 class="text-lg font-display font-bold text-white group-hover:text-primary-300 transition-colors duration-300 line-clamp-2">
          ${event.title}
        </h3>
        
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

        ${event.description ? `
        <p class="text-sm text-gray-500 line-clamp-2 leading-relaxed">${event.description}</p>
        ` : ''}
      </div>
    </div>
  `;
}

async function initHomePage() {
  // Load user bookmarks jika sudah login
  window._userBookmarks = new Set();
  if (isLoggedIn()) {
    try {
      const bookmarkData = await apiFetch('/bookmarks');
      if (bookmarkData.success) {
        bookmarkData.data.forEach((b) => window._userBookmarks.add(b.event_id));
      }
    } catch (e) {
      // Ignore bookmark errors
    }
  }

  // Load events
  try {
    const data = await apiFetch('/events');
    const loadingEl = document.getElementById('events-loading');
    const gridEl = document.getElementById('events-grid');
    const emptyEl = document.getElementById('events-empty');
    const countEl = document.getElementById('events-count-text');

    if (loadingEl) loadingEl.classList.add('hidden');

    if (data.success && data.data.length > 0) {
      window._allEvents = data.data;
      gridEl.innerHTML = data.data.map(renderEventCard).join('');
      gridEl.classList.remove('hidden');
      countEl.textContent = `${data.data.length} acara ditemukan`;
      lucide.createIcons({ nodes: [gridEl] });
    } else {
      emptyEl.classList.remove('hidden');
      countEl.textContent = 'Tidak ada acara';
      lucide.createIcons({ nodes: [emptyEl] });
    }
  } catch (error) {
    document.getElementById('events-loading')?.classList.add('hidden');
    showToast('Gagal memuat daftar acara', 'error');
  }

  // Search functionality
  const searchInput = document.getElementById('search-events');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const gridEl = document.getElementById('events-grid');
      const emptyEl = document.getElementById('events-empty');
      const countEl = document.getElementById('events-count-text');

      if (!window._allEvents) return;

      const filtered = window._allEvents.filter((event) =>
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        (event.description && event.description.toLowerCase().includes(query))
      );

      if (filtered.length > 0) {
        gridEl.innerHTML = filtered.map(renderEventCard).join('');
        gridEl.classList.remove('hidden');
        emptyEl.classList.add('hidden');
        countEl.textContent = `${filtered.length} acara ditemukan`;
        lucide.createIcons({ nodes: [gridEl] });
      } else {
        gridEl.classList.add('hidden');
        emptyEl.classList.remove('hidden');
        countEl.textContent = 'Tidak ada acara yang cocok';
        lucide.createIcons({ nodes: [emptyEl] });
      }
    });
  }
}

// ==========================================
// Bookmark Handler
// ==========================================
async function handleBookmark(eventId, btnElement) {
  if (!isLoggedIn()) {
    showToast('Silakan login terlebih dahulu untuk menyimpan acara', 'warning');
    navigateTo('login');
    return;
  }

  const isCurrentlyBookmarked = window._userBookmarks && window._userBookmarks.has(eventId);

  try {
    if (isCurrentlyBookmarked) {
      await apiFetch(`/bookmarks/${eventId}`, { method: 'DELETE' });
      window._userBookmarks.delete(eventId);
      showToast('Bookmark dihapus', 'info');
      
      // Update button appearance
      btnElement.className = btnElement.className.replace('bg-primary-500 text-white', 'bg-surface-900/90 text-gray-400 hover:text-primary-400');
      btnElement.innerHTML = '<i data-lucide="bookmark" class="w-4 h-4"></i>';
    } else {
      await apiFetch('/bookmarks', {
        method: 'POST',
        body: JSON.stringify({ event_id: eventId }),
      });
      window._userBookmarks.add(eventId);
      showToast('Acara disimpan ke bookmark! 🔖', 'success');
      
      // Update button appearance
      btnElement.className = btnElement.className.replace('bg-surface-900/90 text-gray-400 hover:text-primary-400', 'bg-primary-500 text-white');
      btnElement.innerHTML = '<i data-lucide="bookmark-check" class="w-4 h-4"></i>';
    }

    btnElement.classList.add('bookmark-pulse');
    setTimeout(() => btnElement.classList.remove('bookmark-pulse'), 400);
    lucide.createIcons({ nodes: [btnElement] });
  } catch (error) {
    showToast(error.data?.message || 'Gagal memproses bookmark', 'error');
  }
}
