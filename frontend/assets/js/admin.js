// ==========================================
// Admin Dashboard — CRUD Events
// ==========================================

function renderAdminPage() {
  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Page Header -->
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-3xl font-display font-bold text-white">Dashboard Admin</h1>
          <p class="text-gray-400 mt-1">Kelola acara musik dan gigs</p>
        </div>
        <button onclick="openEventModal()" id="add-event-btn"
          class="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white font-medium text-sm transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40">
          <i data-lucide="plus" class="w-4 h-4"></i>
          Tambah Acara
        </button>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8" id="admin-stats">
        <div class="bg-surface-800/50 border border-white/5 rounded-2xl p-5">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center">
              <i data-lucide="calendar" class="w-5 h-5 text-primary-400"></i>
            </div>
            <div>
              <p class="text-2xl font-display font-bold text-white" id="stat-total-events">-</p>
              <p class="text-xs text-gray-400">Total Acara</p>
            </div>
          </div>
        </div>
        <div class="bg-surface-800/50 border border-white/5 rounded-2xl p-5">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <i data-lucide="calendar-check" class="w-5 h-5 text-emerald-400"></i>
            </div>
            <div>
              <p class="text-2xl font-display font-bold text-white" id="stat-upcoming-events">-</p>
              <p class="text-xs text-gray-400">Acara Mendatang</p>
            </div>
          </div>
        </div>
        <div class="bg-surface-800/50 border border-white/5 rounded-2xl p-5">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <i data-lucide="calendar-x" class="w-5 h-5 text-amber-400"></i>
            </div>
            <div>
              <p class="text-2xl font-display font-bold text-white" id="stat-past-events">-</p>
              <p class="text-xs text-gray-400">Acara Selesai</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Events Table -->
      <div class="bg-surface-800/50 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden">
        <div class="px-6 py-4 border-b border-white/5">
          <h2 class="text-lg font-display font-semibold text-white">Daftar Acara</h2>
        </div>
        
        <!-- Loading -->
        <div id="admin-events-loading" class="p-8 text-center">
          <div class="animate-spin w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full mx-auto"></div>
          <p class="text-sm text-gray-400 mt-3">Memuat data...</p>
        </div>

        <!-- Table -->
        <div id="admin-events-table" class="hidden overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-white/5">
                <th class="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Acara</th>
                <th class="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Tanggal</th>
                <th class="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">Lokasi</th>
                <th class="text-right px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody id="admin-events-tbody">
            </tbody>
          </table>
        </div>

        <!-- Empty -->
        <div id="admin-events-empty" class="hidden p-12 text-center">
          <i data-lucide="inbox" class="w-12 h-12 text-gray-600 mx-auto mb-3"></i>
          <p class="text-gray-400">Belum ada acara. Klik "Tambah Acara" untuk memulai.</p>
        </div>
      </div>
    </div>

    <!-- Create/Edit Event Modal -->
    <div id="event-modal" class="hidden fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div class="modal-overlay absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="closeEventModal()"></div>
      <div class="relative bg-surface-850 border border-white/10 rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <div class="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <h3 id="modal-title" class="text-lg font-display font-bold text-white">Tambah Acara Baru</h3>
          <button onclick="closeEventModal()" class="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
        
        <form id="event-form" class="p-6 space-y-5" enctype="multipart/form-data">
          <input type="hidden" id="event-edit-id" value="">
          
          <div class="form-group">
            <label for="event-title" class="block text-sm font-medium text-gray-300 mb-2">Judul Acara *</label>
            <input type="text" id="event-title" required
              class="input-glow w-full bg-surface-900/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all duration-300"
              placeholder="Rock Night Vol. 3">
          </div>

          <div class="form-group">
            <label for="event-description" class="block text-sm font-medium text-gray-300 mb-2">Deskripsi</label>
            <textarea id="event-description" rows="3"
              class="input-glow w-full bg-surface-900/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all duration-300 resize-none"
              placeholder="Deskripsi singkat tentang acara..."></textarea>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="form-group">
              <label for="event-date" class="block text-sm font-medium text-gray-300 mb-2">Tanggal *</label>
              <input type="date" id="event-date" required
                class="input-glow w-full bg-surface-900/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500/50 transition-all duration-300">
            </div>
            <div class="form-group">
              <label for="event-location" class="block text-sm font-medium text-gray-300 mb-2">Lokasi *</label>
              <input type="text" id="event-location" required
                class="input-glow w-full bg-surface-900/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 transition-all duration-300"
                placeholder="Nama Venue, Kota">
            </div>
          </div>

          <div class="form-group">
            <label class="block text-sm font-medium text-gray-300 mb-2">Poster Acara</label>
            <div id="poster-dropzone"
              class="border-2 border-dashed border-white/10 rounded-2xl p-6 text-center cursor-pointer hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-300"
              onclick="document.getElementById('event-poster').click()">
              <div id="poster-preview-container" class="hidden mb-3">
                <img id="poster-preview" class="max-h-40 rounded-xl mx-auto" alt="Preview">
              </div>
              <div id="poster-upload-text">
                <i data-lucide="image-plus" class="w-8 h-8 text-gray-500 mx-auto mb-2"></i>
                <p class="text-sm text-gray-400">Klik atau seret gambar ke sini</p>
                <p class="text-xs text-gray-500 mt-1">JPEG, PNG, WebP — Maks 5MB</p>
              </div>
              <input type="file" id="event-poster" accept="image/jpeg,image/png,image/webp" class="hidden">
            </div>
          </div>

          <div class="flex gap-3 pt-2">
            <button type="button" onclick="closeEventModal()"
              class="flex-1 px-4 py-3 rounded-xl text-sm font-medium text-gray-300 bg-surface-900/80 border border-white/10 hover:bg-white/5 transition-all duration-200">
              Batal
            </button>
            <button type="submit" id="event-submit-btn"
              class="btn-primary flex-1 px-4 py-3 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 transition-all duration-300 shadow-lg shadow-primary-500/25">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div id="delete-modal" class="hidden fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div class="modal-overlay absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="closeDeleteModal()"></div>
      <div class="relative bg-surface-850 border border-white/10 rounded-3xl w-full max-w-sm shadow-2xl p-6 text-center">
        <div class="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
          <i data-lucide="trash-2" class="w-7 h-7 text-red-400"></i>
        </div>
        <h3 class="text-lg font-display font-bold text-white mb-2">Hapus Acara?</h3>
        <p class="text-sm text-gray-400 mb-6" id="delete-event-name">Acara ini akan dihapus secara permanen.</p>
        <div class="flex gap-3">
          <button onclick="closeDeleteModal()"
            class="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-300 bg-surface-900/80 border border-white/10 hover:bg-white/5 transition-all">
            Batal
          </button>
          <button onclick="confirmDeleteEvent()" id="confirm-delete-btn"
            class="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-red-600 hover:bg-red-500 transition-all shadow-lg shadow-red-500/25">
            Hapus
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderAdminTableRow(event) {
  const date = new Date(event.event_date);
  const formattedDate = date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const isPast = date < new Date();
  const posterThumb = event.poster_url
    ? event.poster_url
    : null;

  return `
    <tr class="admin-table-row border-b border-white/5">
      <td class="px-6 py-4">
        <div class="flex items-center gap-3">
          ${posterThumb ? `
            <img src="${posterThumb}" class="w-12 h-12 rounded-xl object-cover flex-shrink-0" alt="${event.title}"
              onerror="this.style.display='none'">
          ` : `
            <div class="w-12 h-12 rounded-xl bg-surface-700 flex items-center justify-center flex-shrink-0">
              <i data-lucide="image" class="w-5 h-5 text-gray-500"></i>
            </div>
          `}
          <div class="min-w-0">
            <p class="text-sm font-semibold text-white truncate max-w-[200px]">${event.title}</p>
            <p class="text-xs text-gray-500 md:hidden">${formattedDate}</p>
          </div>
        </div>
      </td>
      <td class="px-6 py-4 hidden md:table-cell">
        <span class="inline-flex items-center gap-1.5 text-sm ${isPast ? 'text-gray-500' : 'text-gray-300'}">
          <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
          ${formattedDate}
        </span>
        ${isPast ? '<span class="ml-2 text-xs text-amber-500/70 bg-amber-500/10 px-2 py-0.5 rounded-md">Selesai</span>' : ''}
      </td>
      <td class="px-6 py-4 hidden lg:table-cell">
        <span class="flex items-center gap-1.5 text-sm text-gray-400 max-w-[200px] truncate">
          <i data-lucide="map-pin" class="w-3.5 h-3.5 flex-shrink-0"></i>
          ${event.location}
        </span>
      </td>
      <td class="px-6 py-4">
        <div class="flex items-center justify-end gap-2">
          <button onclick="openEditModal(${event.id})"
            class="p-2 rounded-xl text-gray-400 hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-200"
            title="Edit">
            <i data-lucide="pencil" class="w-4 h-4"></i>
          </button>
          <button onclick="openDeleteModal(${event.id}, '${event.title.replace(/'/g, "\\'")}')"
            class="p-2 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
            title="Hapus">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    </tr>
  `;
}

let _adminEvents = [];
let _deleteEventId = null;

async function initAdminPage() {
  if (!isAdmin()) {
    showToast('Akses ditolak. Hanya admin yang diizinkan.', 'error');
    navigateTo('home');
    return;
  }

  await loadAdminEvents();
  initEventForm();
  initPosterUpload();
}

async function loadAdminEvents() {
  try {
    const data = await apiFetch('/events');
    const loadingEl = document.getElementById('admin-events-loading');
    const tableEl = document.getElementById('admin-events-table');
    const emptyEl = document.getElementById('admin-events-empty');
    const tbodyEl = document.getElementById('admin-events-tbody');

    if (loadingEl) loadingEl.classList.add('hidden');

    if (data.success && data.data.length > 0) {
      _adminEvents = data.data;
      tbodyEl.innerHTML = data.data.map(renderAdminTableRow).join('');
      tableEl.classList.remove('hidden');

      // Update stats
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const upcoming = data.data.filter((e) => new Date(e.event_date) >= today).length;
      const past = data.data.length - upcoming;

      document.getElementById('stat-total-events').textContent = data.data.length;
      document.getElementById('stat-upcoming-events').textContent = upcoming;
      document.getElementById('stat-past-events').textContent = past;

      lucide.createIcons({ nodes: [tableEl, document.getElementById('admin-stats')] });
    } else {
      emptyEl.classList.remove('hidden');
      document.getElementById('stat-total-events').textContent = '0';
      document.getElementById('stat-upcoming-events').textContent = '0';
      document.getElementById('stat-past-events').textContent = '0';
      lucide.createIcons({ nodes: [emptyEl] });
    }
  } catch (error) {
    document.getElementById('admin-events-loading')?.classList.add('hidden');
    showToast('Gagal memuat data acara', 'error');
  }
}

function openEventModal(editEvent = null) {
  const modal = document.getElementById('event-modal');
  const title = document.getElementById('modal-title');
  const form = document.getElementById('event-form');
  
  form.reset();
  document.getElementById('event-edit-id').value = '';
  document.getElementById('poster-preview-container').classList.add('hidden');
  document.getElementById('poster-upload-text').classList.remove('hidden');
  
  if (editEvent) {
    title.textContent = 'Edit Acara';
    document.getElementById('event-edit-id').value = editEvent.id;
    document.getElementById('event-title').value = editEvent.title;
    document.getElementById('event-description').value = editEvent.description || '';
    document.getElementById('event-date').value = editEvent.event_date;
    document.getElementById('event-location').value = editEvent.location;
    
    if (editEvent.poster_url) {
      document.getElementById('poster-preview').src = editEvent.poster_url;
      document.getElementById('poster-preview-container').classList.remove('hidden');
      document.getElementById('poster-upload-text').classList.add('hidden');
    }
  } else {
    title.textContent = 'Tambah Acara Baru';
  }

  modal.classList.remove('hidden');
  lucide.createIcons({ nodes: [modal] });
}

function closeEventModal() {
  document.getElementById('event-modal').classList.add('hidden');
}

async function openEditModal(eventId) {
  const event = _adminEvents.find((e) => e.id === eventId);
  if (event) {
    openEventModal(event);
  }
}

function openDeleteModal(eventId, eventTitle) {
  _deleteEventId = eventId;
  document.getElementById('delete-event-name').textContent = `"${eventTitle}" akan dihapus secara permanen.`;
  document.getElementById('delete-modal').classList.remove('hidden');
  lucide.createIcons({ nodes: [document.getElementById('delete-modal')] });
}

function closeDeleteModal() {
  document.getElementById('delete-modal').classList.add('hidden');
  _deleteEventId = null;
}

async function confirmDeleteEvent() {
  if (!_deleteEventId) return;
  
  const btn = document.getElementById('confirm-delete-btn');
  btn.disabled = true;
  btn.textContent = 'Menghapus...';

  try {
    await apiFetch(`/events/${_deleteEventId}`, { method: 'DELETE' });
    showToast('Acara berhasil dihapus', 'success');
    closeDeleteModal();
    await loadAdminEvents();
  } catch (error) {
    showToast(error.data?.message || 'Gagal menghapus acara', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Hapus';
  }
}

function initEventForm() {
  const form = document.getElementById('event-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('event-submit-btn');
    const editId = document.getElementById('event-edit-id').value;

    const formData = new FormData();
    formData.append('title', document.getElementById('event-title').value.trim());
    formData.append('description', document.getElementById('event-description').value.trim());
    formData.append('event_date', document.getElementById('event-date').value);
    formData.append('location', document.getElementById('event-location').value.trim());

    const posterFile = document.getElementById('event-poster').files[0];
    if (posterFile) {
      formData.append('poster', posterFile);
    }

    btn.disabled = true;
    btn.textContent = 'Menyimpan...';

    try {
      if (editId) {
        await apiFetch(`/events/${editId}`, {
          method: 'PUT',
          body: formData,
        });
        showToast('Acara berhasil diperbarui', 'success');
      } else {
        await apiFetch('/events', {
          method: 'POST',
          body: formData,
        });
        showToast('Acara berhasil ditambahkan! 🎉', 'success');
      }

      closeEventModal();
      await loadAdminEvents();
    } catch (error) {
      showToast(error.data?.message || 'Gagal menyimpan acara', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Simpan';
    }
  });
}

function initPosterUpload() {
  const fileInput = document.getElementById('event-poster');
  if (!fileInput) return;

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      showToast('Ukuran file terlalu besar. Maksimal 5MB', 'warning');
      fileInput.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      document.getElementById('poster-preview').src = event.target.result;
      document.getElementById('poster-preview-container').classList.remove('hidden');
      document.getElementById('poster-upload-text').classList.add('hidden');
    };
    reader.readAsDataURL(file);
  });
}
