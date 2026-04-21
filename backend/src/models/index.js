const sequelize = require('../config/database');

const Rol = require('./Rol');
const Modulo = require('./Modulo');
const Permiso = require('./Permiso');
const Usuario = require('./Usuario');
const Cliente = require('./Cliente');
const Venta = require('./Venta');
const Gasto = require('./Gasto');
const Producto = require('./Producto');
const Ticket = require('./Ticket');

Usuario.belongsTo(Rol, { foreignKey: 'rol_id', as: 'rol' });
Permiso.belongsTo(Rol, { foreignKey: 'rol_id', as: 'rol' });
Permiso.belongsTo(Modulo, { foreignKey: 'modulo_id', as: 'modulo' });
Venta.belongsTo(Cliente, { foreignKey: 'cliente_id', as: 'cliente' });
Venta.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
Ticket.belongsTo(Cliente, { foreignKey: 'cliente_id', as: 'cliente' });
Ticket.belongsTo(Usuario, { foreignKey: 'asignado_a', as: 'asignado' });

module.exports = { sequelize, Rol, Modulo, Permiso, Usuario, Cliente, Venta, Gasto, Producto, Ticket };
