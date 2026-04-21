const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/usuariosController');
const { verificarToken, soloAdmin } = require('../middleware/auth');

router.use(verificarToken, soloAdmin);
router.get('/', ctrl.listar);
router.put('/:id/rol', ctrl.asignarRol);
router.put('/:id/toggle', ctrl.toggleActivo);
router.delete('/:id', ctrl.eliminar);

module.exports = router;
