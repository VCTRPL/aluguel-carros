const express = require('express');
const controller = require('../controllers/pedidoController');
const { exigirLogin, exigirPerfil } = require('../middlewares/auth');

const router = express.Router();
const apenasCliente = exigirPerfil('Cliente');

router.use(exigirLogin);

router.get('/', apenasCliente, controller.listarMeus);
router.get('/novo', apenasCliente, controller.formNovo);
router.post('/', apenasCliente, controller.criar);
router.get('/:id', controller.detalhar);
router.get('/:id/editar', apenasCliente, controller.formEditar);
router.put('/:id', apenasCliente, controller.atualizar);
router.post('/:id/cancelar', apenasCliente, controller.cancelar);

module.exports = router;