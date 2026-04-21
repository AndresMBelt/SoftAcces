const { Rol, Modulo, Permiso } = require('../models/index');

exports.listar = async (req, res) => {
  try {
    const roles = await Rol.findAll({ order: [['id', 'ASC']] });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.getPermisos = async (req, res) => {
  try {
    const { id } = req.params;
    const permisos = await Permiso.findAll({
      where: { rol_id: id },
      include: [{ model: Modulo, as: 'modulo' }],
      order: [[{ model: Modulo, as: 'modulo' }, 'orden', 'ASC']]
    });
    res.json(permisos);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
