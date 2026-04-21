const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/contabilidadController');
const { verificarToken } = require('../middleware/auth');

router.use(verificarToken);
router.get('/gastos', ctrl.listarGastos);
router.post('/gastos', ctrl.crearGasto);
router.get('/resumen', ctrl.resumen);

module.exports = router;
