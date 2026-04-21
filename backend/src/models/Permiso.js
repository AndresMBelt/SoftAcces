const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Permiso = sequelize.define('permisos', {
  rol_id: { type: DataTypes.INTEGER, allowNull: false },
  modulo_id: { type: DataTypes.INTEGER, allowNull: false },
  puede_ver: { type: DataTypes.TINYINT(1), defaultValue: 0 },
  puede_crear: { type: DataTypes.TINYINT(1), defaultValue: 0 },
  puede_editar: { type: DataTypes.TINYINT(1), defaultValue: 0 },
  puede_eliminar: { type: DataTypes.TINYINT(1), defaultValue: 0 }
}, { timestamps: false });

module.exports = Permiso;
