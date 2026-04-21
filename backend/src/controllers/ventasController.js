const { Venta, Cliente, Usuario } = require('../models/index');

exports.listar = async (req, res) => {
  try {
    const rows = await Venta.findAll({
      include: [
        { model: Cliente, as: 'cliente', attributes: ['nombre','empresa'] },
        { model: Usuario, as: 'usuario', attributes: ['nombre'] }
      ],
      order: [['id', 'DESC']]
    });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.crear = async (req, res) => {
  try {
    const { cliente_id, monto, descripcion, fecha, estado } = req.body;
    if (!monto || !fecha) return res.status(400).json({ message: 'Monto y fecha requeridos' });
    const venta = await Venta.create({ cliente_id: cliente_id || null, monto, descripcion, fecha, estado, usuario_id: req.usuario.id });
    res.status(201).json(venta);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const venta = await Venta.findByPk(req.params.id);
    if (!venta) return res.status(404).json({ message: 'Venta no encontrada' });
    await venta.update(req.body);
    res.json(venta);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.eliminar = async (req, res) => {
  try {
    await Venta.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Venta eliminada' });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
