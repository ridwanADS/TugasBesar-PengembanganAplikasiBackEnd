const { Bookmark, Event } = require('../models');

// ==========================================
// GET /api/bookmarks — Daftar bookmark user
// ==========================================
const getMyBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.findAll({
      where: { user_id: req.user.id },
      include: [
        {
          model: Event,
          as: 'event',
          attributes: ['id', 'title', 'description', 'event_date', 'location', 'poster_url'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: bookmarks,
    });
  } catch (error) {
    console.error('Get bookmarks error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

// ==========================================
// POST /api/bookmarks — Simpan acara
// ==========================================
const addBookmark = async (req, res) => {
  try {
    const { event_id } = req.body;

    // Cek apakah event ada
    const event = await Event.findByPk(event_id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Acara tidak ditemukan',
      });
    }

    // Cek apakah sudah di-bookmark
    const existingBookmark = await Bookmark.findOne({
      where: {
        user_id: req.user.id,
        event_id,
      },
    });

    if (existingBookmark) {
      return res.status(400).json({
        success: false,
        message: 'Acara sudah ada di bookmark Anda',
      });
    }

    const bookmark = await Bookmark.create({
      user_id: req.user.id,
      event_id,
    });

    res.status(201).json({
      success: true,
      message: 'Acara berhasil disimpan ke bookmark',
      data: bookmark,
    });
  } catch (error) {
    console.error('Add bookmark error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

// ==========================================
// DELETE /api/bookmarks/:eventId — Hapus bookmark
// ==========================================
const removeBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findOne({
      where: {
        user_id: req.user.id,
        event_id: req.params.eventId,
      },
    });

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: 'Bookmark tidak ditemukan',
      });
    }

    await bookmark.destroy();

    res.json({
      success: true,
      message: 'Bookmark berhasil dihapus',
    });
  } catch (error) {
    console.error('Remove bookmark error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

module.exports = {
  getMyBookmarks,
  addBookmark,
  removeBookmark,
};
