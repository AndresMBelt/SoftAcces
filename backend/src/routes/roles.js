const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/rolesController');
const { verificarToken } = require('../middleware/auth');

router.use(verificarToken);
router.get('/', ctrl.listar);
router.get('/:id/permisos', ctrl.getPermisos);

module.exports = router;
