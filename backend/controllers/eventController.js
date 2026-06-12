const { Event, User } = require('../models');
const path = require('path');
const fs = require('fs');

// ==========================================
// GET /api/events — Semua acara (publik)
// ==========================================
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.findAll({
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name'],
        },
      ],
      order: [['event_date', 'ASC']],
    });

    res.json({
      success: true,
      data: events,
    });
  } catch (error) {
    console.error('Get all events error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

// ==========================================
// GET /api/events/:id — Detail satu acara
// ==========================================
const getEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name'],
        },
      ],
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Acara tidak ditemukan',
      });
    }

    res.json({
      success: true,
      data: event,
    });
  } catch (error) {
    console.error('Get event by id error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

// ==========================================
// POST /api/events — Buat acara baru (Admin)
// ==========================================
const createEvent = async (req, res) => {
  try {
    const { title, description, event_date, location } = req.body;

    // Cek apakah ada file poster yang di-upload
    let poster_url = null;
    if (req.file) {
      poster_url = `/uploads/${req.file.filename}`;
    }

    const event = await Event.create({
      title,
      description,
      event_date,
      location,
      poster_url,
      created_by: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: 'Acara berhasil dibuat',
      data: event,
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      const messages = error.errors.map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    console.error('Create event error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

// ==========================================
// PUT /api/events/:id — Edit acara (Admin)
// ==========================================
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Acara tidak ditemukan',
      });
    }

    const { title, description, event_date, location } = req.body;

    // Update poster jika ada file baru
    let poster_url = event.poster_url;
    if (req.file) {
      // Hapus poster lama jika ada
      if (event.poster_url) {
        const oldPosterPath = path.join(__dirname, '..', event.poster_url);
        if (fs.existsSync(oldPosterPath)) {
          fs.unlinkSync(oldPosterPath);
        }
      }
      poster_url = `/uploads/${req.file.filename}`;
    }

    await event.update({
      title: title || event.title,
      description: description !== undefined ? description : event.description,
      event_date: event_date || event.event_date,
      location: location || event.location,
      poster_url,
    });

    res.json({
      success: true,
      message: 'Acara berhasil diperbarui',
      data: event,
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      const messages = error.errors.map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    console.error('Update event error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

// ==========================================
// DELETE /api/events/:id — Hapus acara (Admin)
// ==========================================
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Acara tidak ditemukan',
      });
    }

    // Hapus file poster jika ada
    if (event.poster_url) {
      const posterPath = path.join(__dirname, '..', event.poster_url);
      if (fs.existsSync(posterPath)) {
        fs.unlinkSync(posterPath);
      }
    }

    await event.destroy();

    res.json({
      success: true,
      message: 'Acara berhasil dihapus',
    });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
    });
  }
};

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};
