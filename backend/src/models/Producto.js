const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Producto = sequelize.define('productos', {
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  precio: { type: DataTypes.DECIMAL(12,2), allowNull: false },
  stock: { type: DataTypes.INTEGER, defaultValue: 0 },
  categoria: { type: DataTypes.STRING(100) },
  activo: { type: DataTypes.TINYINT(1), defaultValue: 1 }
}, { timestamps: false, createdAt: 'created_at', updatedAt: false });

module.exports = Producto;
