const express = require('express');
const router = express.Router();
const {
  getMyBookmarks,
  addBookmark,
  removeBookmark,
} = require('../controllers/bookmarkController');
const authMiddleware = require('../middleware/authMiddleware');

// Semua route bookmark membutuhkan autentikasi
router.use(authMiddleware);

// GET /api/bookmarks — Daftar bookmark user
router.get('/', getMyBookmarks);

// POST /api/bookmarks — Simpan acara ke bookmark
router.post('/', addBookmark);

// DELETE /api/bookmarks/:eventId — Hapus bookmark
router.delete('/:eventId', removeBookmark);

module.exports = router;
