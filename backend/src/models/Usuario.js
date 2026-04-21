const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('usuarios', {
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  password: { type: DataTypes.STRING(255), allowNull: false },
  rol_id: { type: DataTypes.INTEGER },
  activo: { type: DataTypes.TINYINT(1), defaultValue: 1 }
}, { timestamps: false });

module.exports = Usuario;
