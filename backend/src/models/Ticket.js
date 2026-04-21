const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Ticket = sequelize.define('tickets_soporte', {
  cliente_id: { type: DataTypes.INTEGER },
  asignado_a: { type: DataTypes.INTEGER },
  titulo: { type: DataTypes.STRING(200), allowNull: false },
  descripcion: { type: DataTypes.TEXT },
  prioridad: { type: DataTypes.ENUM('baja','media','alta','critica'), defaultValue: 'media' },
  estado: { type: DataTypes.ENUM('abierto','en_proceso','resuelto','cerrado'), defaultValue: 'abierto' }
}, { timestamps: false, freezeTableName: true });

module.exports = Ticket;
