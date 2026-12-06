const express = require('express');
const controller = require('../controllers/agenteController');
const { exigirLogin, exigirProprioUsuario } = require('../middlewares/auth');

const router = express.Router();

router.get('/novo', controller.formNovo);
router.post('/', controller.criar);

router.get('/', exigirLogin, controller.listar);
router.get('/:id', exigirLogin, controller.detalhar);
router.get('/:id/editar', exigirProprioUsuario, controller.formEditar);
router.put('/:id', exigirProprioUsuario, controller.atualizar);
router.delete('/:id', exigirProprioUsuario, controller.excluir);

module.exports = router;