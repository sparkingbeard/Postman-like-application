const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Workspace = sequelize.define('Workspace', {
  workspace_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  name: DataTypes.STRING,
  created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }, // DATETIME in SQL = DATE, DATATYPES.NOW = CURRENTTIMESTAMP
  updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
},
  {
    tableName: 'workspaces',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'                       // I timestamps: false ,disables default created_at and updated_at columns made by sequelize
  });

module.exports = Workspace;