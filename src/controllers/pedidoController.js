const Pedido = require('../models/PedidoAluguel');
const Automovel = require('../models/Automovel');
const traduzirErro = require('../utils/traduzirErro');
const Contrato = require('../models/ContratoCredito');

function carregarAutomoveis() {
  return Automovel.find().populate('proprietario', 'nome').sort({ marca: 1, modelo: 1 });
}

function buscarMeuPedido(req) {
  return Pedido.findOne({ _id: req.params.id, cliente: req.session.usuario.id });
}

function montarDados(body) {
  return {
    automovel: body.automovel,
    dataInicio: body.dataInicio,
    dataFim: body.dataFim,
  };
}

async function listarMeus(req, res) {
  const pedidos = await Pedido.find({ cliente: req.session.usuario.id })
    .populate('automovel')
    .sort({ createdAt: -1 });
  res.render('pedidos/index', { pedidos });
}

async function formNovo(req, res) {
  res.render('pedidos/form', { pedido: {}, automoveis: await carregarAutomoveis(), erro: null, acao: '/pedidos' });
}

async function criar(req, res) {
  const dados = montarDados(req.body);
  dados.cliente = req.session.usuario.id;
  try {
    await Pedido.create(dados);
    res.redirect('/pedidos');
  } catch (erro) {
    res.status(400).render('pedidos/form', {
      pedido: dados, automoveis: await carregarAutomoveis(), erro: traduzirErro(erro), acao: '/pedidos',
    });
  }
}

async function detalhar(req, res) {
  const filtro = { _id: req.params.id };
  if (req.session.usuario.perfil === 'Cliente') filtro.cliente = req.session.usuario.id;

  const pedido = await Pedido.findOne(filtro)
    .populate('automovel')
    .populate('cliente', 'nome cpf profissao empregos')
    .populate('avaliacao.agente', 'nome tipo');
  if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
  const contrato = await Contrato.findOne({ pedido: pedido._id }).populate('banco', 'nome');
  res.render('pedidos/show', { pedido, contrato });
}

async function formEditar(req, res) {
  const pedido = await buscarMeuPedido(req);
  if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
  if (!pedido.podeSerEditado()) {
    return res.status(400).render('erro', { mensagem: 'Só é possível editar pedidos em análise.' });
  }
  res.render('pedidos/form', {
    pedido, automoveis: await carregarAutomoveis(), erro: null, acao: `/pedidos/${pedido._id}?_method=PUT`,
  });
}

async function atualizar(req, res) {
  const pedido = await buscarMeuPedido(req);
  if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
  if (!pedido.podeSerEditado()) {
    return res.status(400).render('erro', { mensagem: 'Só é possível editar pedidos em análise.' });
  }

  const dados = montarDados(req.body);
  try {
    pedido.set(dados);
    await pedido.save();
    async function cancelar(req, res) {
  ...
  try {
    pedido.cancelar();
    await pedido.save();
    await Contrato.updateOne({ pedido: pedido._id, situacao: 'ATIVO' }, { situacao: 'CANCELADO' });
    res.redirect(`/pedidos/${pedido._id}`);
    res.redirect(`/pedidos/${pedido._id}`);
  } catch (erro) {
    res.status(400).render('pedidos/form', {
      pedido: { ...dados, _id: pedido._id },
      automoveis: await carregarAutomoveis(),
      erro: traduzirErro(erro),
      acao: `/pedidos/${pedido._id}?_method=PUT`,
    });
  }
}

async function cancelar(req, res) {
  const pedido = await buscarMeuPedido(req);
  if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
  try {
    pedido.cancelar();
    await pedido.save();
    res.redirect(`/pedidos/${pedido._id}`);
  } catch (erro) {
    res.status(400).render('erro', { mensagem: erro.message });
  }
}

module.exports = { listarMeus, formNovo, criar, detalhar, formEditar, atualizar, cancelar };