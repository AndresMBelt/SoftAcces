const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Rol = sequelize.define('roles', {
  nombre: { type: DataTypes.STRING(50), allowNull: false },
  descripcion: { type: DataTypes.STRING(255) }
}, { timestamps: false, createdAt: 'created_at', updatedAt: false });

module.exports = Rol;
