const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const EnvironmentVariable = sequelize.define('EnvironmentVariable', {
  variable_id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
  environment_id: {type: DataTypes.INTEGER, allowNull: false},
  key: {type: DataTypes.STRING, allowNull: false},
  value: {type: DataTypes.TEXT, allowNull: true},
  description: {type: DataTypes.TEXT, allowNull: true}
}, {
  tableName: 'environment_variables',
    timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = EnvironmentVariable;