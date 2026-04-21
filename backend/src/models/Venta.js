const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Venta = sequelize.define('ventas', {
  cliente_id: { type: DataTypes.INTEGER },
  usuario_id: { type: DataTypes.INTEGER },
  monto: { type: DataTypes.DECIMAL(12,2), allowNull: false },
  descripcion: { type: DataTypes.STRING(255) },
  fecha: { type: DataTypes.DATEONLY, allowNull: false },
  estado: { type: DataTypes.ENUM('pendiente','completada','cancelada'), defaultValue: 'completada' }
}, { timestamps: false, createdAt: 'created_at', updatedAt: false });

module.exports = Venta;
