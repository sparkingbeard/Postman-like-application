const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const History = sequelize.define('History', {
  history_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
  request_id: {type: DataTypes.INTEGER, allowNull: false},
  executed_at: {type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW},
  status: {type: DataTypes.STRING, allowNull: true},
  response: {type: DataTypes.TEXT('long'), allowNull: true},
  created_at: {type: DataTypes.DATE,allowNull: false, defaultValue: DataTypes.NOW}
}, {
  tableName: 'history',
    timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = History;
