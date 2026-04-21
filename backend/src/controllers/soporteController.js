const { Ticket, Cliente, Usuario } = require('../models/index');

exports.listar = async (req, res) => {
  try {
    const rows = await Ticket.findAll({
      include: [
        { model: Cliente, as: 'cliente', attributes: ['nombre'] },
        { model: Usuario, as: 'asignado', attributes: ['nombre'] }
      ],
      order: [['id', 'DESC']]
    });
    res.json(rows);
  } catch (err) {
    console.error('SOPORTE LISTAR ERROR:', err);
    res.status(500).json({ message: err.message || 'Error del servidor' });
  }
};

exports.crear = async (req, res) => {
  try {
    const { cliente_id, titulo, descripcion, prioridad } = req.body;
    if (!titulo) return res.status(400).json({ message: 'Título requerido' });
    const ticket = await Ticket.create({ cliente_id: cliente_id || null, titulo, descripcion, prioridad });
    res.status(201).json(ticket);
  } catch (err) {
    console.error('SOPORTE CREAR ERROR:', err);
    res.status(500).json({ message: err.message || 'Error del servidor' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket no encontrado' });
    await ticket.update(req.body);
    res.json(ticket);
  } catch (err) {
    console.error('SOPORTE ACTUALIZAR ERROR:', err);
    res.status(500).json({ message: err.message || 'Error del servidor' });
  }
};
