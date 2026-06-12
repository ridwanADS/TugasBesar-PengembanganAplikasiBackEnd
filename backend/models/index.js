const sequelize = require('../config/database');
const User = require('./User');
const Event = require('./Event');
const Bookmark = require('./Bookmark');

// ==========================================
// Definisi Relasi Antar Model
// ==========================================

// User (Admin) -> Events: Satu admin bisa membuat banyak acara
User.hasMany(Event, { foreignKey: 'created_by', as: 'events' });
Event.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

// User -> Bookmarks: Satu user bisa punya banyak bookmark
User.hasMany(Bookmark, { foreignKey: 'user_id', as: 'bookmarks' });
Bookmark.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Event -> Bookmarks: Satu event bisa di-bookmark oleh banyak user
Event.hasMany(Bookmark, { foreignKey: 'event_id', as: 'bookmarks' });
Bookmark.belongsTo(Event, { foreignKey: 'event_id', as: 'event' });

module.exports = {
  sequelize,
  User,
  Event,
  Bookmark,
};
