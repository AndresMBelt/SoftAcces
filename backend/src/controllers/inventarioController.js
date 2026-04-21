const { Producto } = require('../models/index');

exports.listar = async (req, res) => {
  try {
    const rows = await Producto.findAll({ where: { activo: 1 }, order: [['nombre', 'ASC']] });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.crear = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, categoria } = req.body;
    if (!nombre || !precio) return res.status(400).json({ message: 'Nombre y precio requeridos' });
    const producto = await Producto.create({ nombre, descripcion, precio, stock, categoria });
    res.status(201).json(producto);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' });
    await producto.update(req.body);
    res.json(producto);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.eliminar = async (req, res) => {
  try {
    await Producto.update({ activo: 0 }, { where: { id: req.params.id } });
    res.json({ message: 'Producto desactivado' });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
