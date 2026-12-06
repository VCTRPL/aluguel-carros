const express = require('express');
const controller = require('../controllers/contratoController');
const { exigirPerfil } = require('../middlewares/auth');

const router = express.Router();

router.use(exigirPerfil('Agente'));

router.get('/', controller.listar);
router.post('/', controller.criar);
router.put('/:id/situacao', controller.atualizarSituacao);

module.exports = router;