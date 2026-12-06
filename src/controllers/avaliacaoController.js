const Pedido = require('../models/PedidoAluguel');
const traduzirErro = require('../utils/traduzirErro');

const { STATUS } = Pedido;

async function listar(req, res) {
  const pendentes = await Pedido.find({ status: STATUS.EM_ANALISE })
    .populate('cliente', 'nome')
    .populate('automovel')
    .sort({ createdAt: 1 });

  const aprovadosPorMim = await Pedido.find({ status: STATUS.APROVADO, agenteResponsavel: req.session.usuario.id })
    .populate('cliente', 'nome')
    .populate('automovel')
    .sort({ updatedAt: -1 });

  res.render('avaliacoes/index', { pendentes, aprovadosPorMim });
}

async function avaliar(req, res) {
  const pedido = await Pedido.findById(req.params.id);
  if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });

  try {
    pedido.registrarAvaliacao(req.session.usuario.id, req.body.parecer, req.body.observacao);
    await pedido.save();
    res.redirect(`/pedidos/${pedido._id}`);
  } catch (erro) {
    res.status(400).render('erro', { mensagem: traduzirErro(erro) });
  }
}

async function executar(req, res) {
  const pedido = await Pedido.findById(req.params.id);
  if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });

  try {
    pedido.colocarEmExecucao(req.session.usuario.id);
    await pedido.save();
    res.redirect(`/pedidos/${pedido._id}`);
  } catch (erro) {
    res.status(400).render('erro', { mensagem: traduzirErro(erro) });
  }
}

module.exports = { listar, avaliar, executar };