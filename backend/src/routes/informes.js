const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/informesController');
const { verificarToken } = require('../middleware/auth');

router.use(verificarToken);
router.get('/resumen', ctrl.resumenGeneral);

module.exports = router;
