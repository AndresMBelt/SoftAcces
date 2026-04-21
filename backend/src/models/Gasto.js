const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Gasto = sequelize.define('gastos', {
  categoria: { type: DataTypes.STRING(100), allowNull: false },
  descripcion: { type: DataTypes.STRING(255) },
  monto: { type: DataTypes.DECIMAL(12,2), allowNull: false },
  fecha: { type: DataTypes.DATEONLY, allowNull: false },
  usuario_id: { type: DataTypes.INTEGER }
}, { timestamps: false, createdAt: 'created_at', updatedAt: false });

module.exports = Gasto;
