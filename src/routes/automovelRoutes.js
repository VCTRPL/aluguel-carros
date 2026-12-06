const express = require('express');
const controller = require('../controllers/automovelController');
const { exigirLogin } = require('../middlewares/auth');

const router = express.Router();

router.use(exigirLogin);

router.get('/', controller.listar);
router.get('/novo', controller.formNovo);
router.post('/', controller.criar);
router.get('/:id/editar', controller.formEditar);
router.put('/:id', controller.atualizar);
router.delete('/:id', controller.excluir);

module.exports = router;