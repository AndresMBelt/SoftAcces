const { Gasto, Venta } = require('../models/index');

exports.listarGastos = async (req, res) => {
  try {
    const rows = await Gasto.findAll({ order: [['id', 'DESC']] });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.crearGasto = async (req, res) => {
  try {
    const { categoria, descripcion, monto, fecha } = req.body;
    if (!categoria || !monto || !fecha) return res.status(400).json({ message: 'Categoria, monto y fecha requeridos' });
    const gasto = await Gasto.create({ categoria, descripcion, monto, fecha, usuario_id: req.usuario.id });
    res.status(201).json(gasto);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.resumen = async (req, res) => {
  try {
    const ventas = await Venta.findAll();
    const gastos = await Gasto.findAll();
    const totalVentas = ventas.reduce((s, v) => s + parseFloat(v.monto), 0);
    const totalGastos = gastos.reduce((s, g) => s + parseFloat(g.monto), 0);
    res.json({ totalVentas, totalGastos, utilidad: totalVentas - totalGastos });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
