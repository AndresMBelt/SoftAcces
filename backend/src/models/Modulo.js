const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Modulo = sequelize.define('modulos', {
  nombre: { type: DataTypes.STRING(50), allowNull: false },
  ruta: { type: DataTypes.STRING(100), allowNull: false },
  icono: { type: DataTypes.STRING(50) },
  orden: { type: DataTypes.INTEGER, defaultValue: 0 }
}, { timestamps: false });

module.exports = Modulo;
