const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
    user_id: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
    email: {type: DataTypes.STRING, allowNull: false},
    password_hash: {type: DataTypes.STRING, allowNull: false},
    created_at: {type: DataTypes.DATE, allowNull:false, defaultValue: DataTypes.NOW},
    updated_at: {type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW}
},
{
    tableName: 'users',
      timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
})

module.exports = User;