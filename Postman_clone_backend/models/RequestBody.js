const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const RequestBody = sequelize.define('RequestBody', {
  body_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
  request_id: {type: DataTypes.INTEGER, allowNull: false},
  body_type: {type: DataTypes.ENUM('raw', 'form-data', 'json', 'none'), allowNull: false},
  content: {type: DataTypes.TEXT('long'), allowNull: true},  // 'long' for large JSON bodies if needed
}, {
  tableName: 'request_body',
    timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = RequestBody;
