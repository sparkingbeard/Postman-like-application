const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const RequestHeader = sequelize.define('RequestHeader', {
  header_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
  request_id: {type: DataTypes.INTEGER, allowNull: false},
  key: {type: DataTypes.STRING, allowNull: false},
  value: {type: DataTypes.TEXT, allowNull: true},
  description: {type: DataTypes.TEXT, allowNull: true}
}, {
  tableName: 'request_headers',
    timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = RequestHeader;
