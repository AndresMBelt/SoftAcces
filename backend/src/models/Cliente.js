const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cliente = sequelize.define('clientes', {
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(100) },
  telefono: { type: DataTypes.STRING(30) },
  empresa: { type: DataTypes.STRING(100) },
  estado: { type: DataTypes.ENUM('activo','inactivo'), defaultValue: 'activo' }
}, { timestamps: false, createdAt: 'created_at', updatedAt: false });

module.exports = Cliente;
