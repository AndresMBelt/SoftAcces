const { Cliente } = require('../models/index');

exports.listar = async (req, res) => {
  try {
    const rows = await Cliente.findAll({ order: [['id', 'DESC']] });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.crear = async (req, res) => {
  try {
    const { nombre, email, telefono, empresa } = req.body;
    if (!nombre) return res.status(400).json({ message: 'Nombre requerido' });
    const cliente = await Cliente.create({ nombre, email, telefono, empresa });
    res.status(201).json(cliente);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ message: 'Cliente no encontrado' });
    await cliente.update(req.body);
    res.json(cliente);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.eliminar = async (req, res) => {
  try {
    await Cliente.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Cliente eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
