const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/soporteController');
const { verificarToken } = require('../middleware/auth');

router.use(verificarToken);
router.get('/', ctrl.listar);
router.post('/', ctrl.crear);
router.put('/:id', ctrl.actualizar);

module.exports = router;
