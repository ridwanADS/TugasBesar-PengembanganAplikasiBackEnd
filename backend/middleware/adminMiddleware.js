// Middleware untuk memastikan user adalah admin
const adminMiddleware = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Akses ditolak. Hanya admin yang diizinkan',
    });
  }
};

module.exports = adminMiddleware;
