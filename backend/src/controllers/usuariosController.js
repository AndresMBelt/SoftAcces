const { Usuario, Rol } = require('../models/index');
const bcrypt = require('bcryptjs');

exports.listar = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      attributes: ['id','nombre','email','rol_id','activo','created_at'],
      include: [{ model: Rol, as: 'rol', attributes: ['nombre'] }],
      order: [['id', 'DESC']]
    });
    res.json(usuarios);
  } catch (err) {
    console.error('USUARIOS LISTAR:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.asignarRol = async (req, res) => {
  try {
    const { id } = req.params;
    const { rol_id } = req.body;
    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
    await usuario.update({ rol_id: rol_id || null });
    res.json({ message: 'Rol asignado correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.toggleActivo = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
    await usuario.update({ activo: usuario.activo ? 0 : 1 });
    res.json({ message: 'Estado actualizado' });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    if (parseInt(id) === req.usuario.id) return res.status(400).json({ message: 'No puedes eliminar tu propio usuario' });
    await Usuario.destroy({ where: { id } });
    res.json({ message: 'Usuario eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
