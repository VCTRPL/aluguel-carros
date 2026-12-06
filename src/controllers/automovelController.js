const Automovel = require('../models/Automovel');
const traduzirErro = require('../utils/traduzirErro');
const Pedido = require('../models/PedidoAluguel');
function montarDados(body) {
  return {
    matricula: body.matricula,
    placa: body.placa,
    marca: body.marca,
    modelo: body.modelo,
    ano: body.ano,
  };
}

function buscarDoDono(req) {
  return Automovel.findOne({ _id: req.params.id, proprietario: req.session.usuario.id });
}

async function listar(req, res) {
  const automoveis = await Automovel.find()
    .populate('proprietario', 'nome perfil tipo')
    .sort({ marca: 1, modelo: 1 });
  res.render('automoveis/index', { automoveis });
}

function formNovo(req, res) {
  res.render('automoveis/form', { automovel: {}, erro: null, acao: '/automoveis' });
}

async function criar(req, res) {
  const dados = montarDados(req.body);
  dados.proprietario = req.session.usuario.id;
  try {
    await Automovel.create(dados);
    res.redirect('/automoveis');
  } catch (erro) {
    res.status(400).render('automoveis/form', { automovel: dados, erro: traduzirErro(erro), acao: '/automoveis' });
  }
}

async function formEditar(req, res) {
  const automovel = await buscarDoDono(req);
  if (!automovel) return res.status(404).render('erro', { mensagem: 'Automóvel não encontrado ou não pertence a você.' });
  res.render('automoveis/form', { automovel, erro: null, acao: `/automoveis/${automovel._id}?_method=PUT` });
}

async function atualizar(req, res) {
  const automovel = await buscarDoDono(req);
  if (!automovel) return res.status(404).render('erro', { mensagem: 'Automóvel não encontrado ou não pertence a você.' });

  const dados = montarDados(req.body);
  try {
    automovel.set(dados);
    await automovel.save();
    res.redirect('/automoveis');
  } catch (erro) {
    res.status(400).render('automoveis/form', {
      automovel: { ...dados, _id: automovel._id },
      erro: traduzirErro(erro),
      acao: `/automoveis/${automovel._id}?_method=PUT`,
    });
  }
}

async function excluir(req, res) {
  const automovel = await buscarDoDono(req);
  if (!automovel) return res.status(404).render('erro', { mensagem: 'Automóvel não encontrado ou não pertence a você.' });

  if (await Pedido.exists({ automovel: automovel._id })) {
    return res.status(400).render('erro', { mensagem: 'Este automóvel possui pedidos de aluguel e não pode ser excluído.' });
  }

  await automovel.deleteOne();
  res.redirect('/automoveis');
}
module.exports = { listar, formNovo, criar, formEditar, atualizar, excluir };