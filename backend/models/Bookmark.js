const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Bookmark = sequelize.define('Bookmark', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  event_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'events',
      key: 'id',
    },
  },
}, {
  tableName: 'bookmarks',
  timestamps: true,
  updatedAt: false, // Bookmark hanya perlu createdAt
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'event_id'],
      name: 'unique_user_event_bookmark',
    },
  ],
});

module.exports = Bookmark;
