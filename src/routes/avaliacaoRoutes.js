const express = require('express');
const controller = require('../controllers/avaliacaoController');
const { exigirPerfil } = require('../middlewares/auth');

const router = express.Router();

router.use(exigirPerfil('Agente'));

router.get('/', controller.listar);
router.post('/:id', controller.avaliar);
router.post('/:id/executar', controller.executar);

module.exports = router;