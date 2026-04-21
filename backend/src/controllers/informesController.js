const { Venta, Gasto, Cliente, Ticket } = require('../models/index');

exports.resumenGeneral = async (req, res) => {
  try {
    const totalVentas = await Venta.count();
    const totalClientes = await Cliente.count();
    const totalTickets = await Ticket.count({ where: { estado: 'abierto' } });
    const ventas = await Venta.findAll();
    const gastos = await Gasto.findAll();
    const ingresos = ventas.reduce((s, v) => s + parseFloat(v.monto), 0);
    const ventasPorMes = await Venta.findAll({ attributes: ['fecha', 'monto'], order: [['fecha', 'ASC']] });
    const gastosPorCategoria = await Gasto.findAll({ attributes: ['categoria', 'monto'] });
    res.json({
      kpis: { totalVentas, totalClientes, ticketsAbiertos: totalTickets, ingresosMes: ingresos },
      ventasPorMes: ventasPorMes.map(v => ({ fecha: v.fecha, monto: parseFloat(v.monto) })),
      gastosPorCategoria: gastosPorCategoria.map(g => ({ categoria: g.categoria, monto: parseFloat(g.monto) }))
    });
  } catch (err) {
    console.error('INFORMES ERROR:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};
