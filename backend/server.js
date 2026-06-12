const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const { sequelize } = require('./models');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const bookmarkRoutes = require('./routes/bookmarkRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ==========================================
// Middleware
// ==========================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files sebagai static
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// Serve frontend static files
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ==========================================
// API Routes
// ==========================================
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookmarks', bookmarkRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'GigTix API is running 🎸',
    timestamp: new Date().toISOString(),
  });
});

// ==========================================
// Fallback: serve frontend untuk SPA routing
// ==========================================
app.get('{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// ==========================================
// Error Handling Middleware
// ==========================================
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);

  // Multer error handling
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'Ukuran file terlalu besar. Maksimal 5MB',
    });
  }

  if (err.message && err.message.includes('Format file tidak didukung')) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan internal server',
  });
});

// ==========================================
// Start Server
// ==========================================
const startServer = async () => {
  try {
    // Test koneksi database
    await sequelize.authenticate();
    console.log('✅ Koneksi database berhasil');

    // Sync model ke database (buat tabel otomatis)
    await sequelize.sync({ alter: true });
    console.log('✅ Sinkronisasi model database berhasil');

    // Jalankan server
    app.listen(PORT, () => {
      console.log(`\n🎸 GigTix Server berjalan di http://localhost:${PORT}`);
      console.log(`📡 API Base URL: http://localhost:${PORT}/api`);
      console.log(`🌐 Frontend: http://localhost:${PORT}\n`);
    });
  } catch (error) {
    console.error('❌ Gagal menjalankan server:', error.message || error);
    console.error('   Pastikan MySQL sudah berjalan (via Laragon) dan database "gigtix_db" sudah dibuat.');
    console.error('   Jalankan: CREATE DATABASE gigtix_db;');
    process.exit(1);
  }
};

startServer();
