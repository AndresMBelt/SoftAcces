const { Usuario, Rol, Modulo, Permiso } = require('../models/index');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password) {
      return res.status(400).json({ message: 'Nombre, email y contraseña son requeridos' });
    }
    const existe = await Usuario.findOne({ where: { email } });
    if (existe) return res.status(409).json({ message: 'El email ya está registrado' });
    const hash = await bcrypt.hash(password, 10);
    await Usuario.create({ nombre, email, password: hash, rol_id: null, activo: 1 });
    res.status(201).json({ message: 'Registro exitoso. Espera que el administrador asigne tu rol.' });
  } catch (error) {
    console.error('REGISTER ERROR:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email y contraseña requeridos' });
    const usuario = await Usuario.findOne({ where: { email } });
    if (!usuario) return res.status(401).json({ message: 'Credenciales incorrectas' });
    if (!usuario.activo) return res.status(403).json({ message: 'Usuario desactivado. Contacta al administrador.' });
    const valido = await bcrypt.compare(password, usuario.password);
    if (!valido) return res.status(401).json({ message: 'Credenciales incorrectas' });
    if (!usuario.rol_id) return res.status(403).json({ message: 'Tu cuenta aún no tiene un rol asignado. Espera la aprobación del administrador.' });
    const rol = await Rol.findByPk(usuario.rol_id);
    const permisos = await Permiso.findAll({
      where: { rol_id: usuario.rol_id, puede_ver: 1 },
      include: [{ model: Modulo, as: 'modulo' }]
    });
    const modulosPermitidos = permisos.map(p => p.modulo ? p.modulo.ruta : null).filter(Boolean);
    const token = jwt.sign(
      { id: usuario.id, rol_id: usuario.rol_id, nombre: usuario.nombre, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );
    res.json({ token, usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: rol ? rol.nombre : null, rol_id: usuario.rol_id, modulos: modulosPermitidos } });
  } catch (error) {
    console.error('LOGIN ERROR:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.me = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.usuario.id);
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
    const rol = await Rol.findByPk(usuario.rol_id);
    const permisos = await Permiso.findAll({
      where: { rol_id: usuario.rol_id },
      include: [{ model: Modulo, as: 'modulo' }]
    });
    const modulosConPermisos = permisos.map(p => ({
      ruta: p.modulo ? p.modulo.ruta : null,
      nombre: p.modulo ? p.modulo.nombre : null,
      puede_ver: !!p.puede_ver,
      puede_crear: !!p.puede_crear,
      puede_editar: !!p.puede_editar,
      puede_eliminar: !!p.puede_eliminar
    }));
    res.json({ id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: rol ? rol.nombre : null, rol_id: usuario.rol_id, modulos: modulosConPermisos });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
