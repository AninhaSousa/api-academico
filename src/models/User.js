const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  nome:  { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false,
           validate: { isEmail: true } },
  senha: { type: DataTypes.STRING, allowNull: false },
}, { tableName: 'users', timestamps: true });

module.exports = { User };