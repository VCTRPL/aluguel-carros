const Contrato = require('../models/ContratoCredito');
const traduzirErro = require('../utils/traduzirErro');

async function listar(req, res) {
  const contratos = await Contrato.find({ banco: req.session.usuario.id })
    .populate({ path: 'pedido', populate: [{ path: 'cliente', select: 'nome' }, { path: 'automovel' }] })
    .sort({ createdAt: -1 });
  res.render('contratos/index', { contratos, situacoes: Contrato.SITUACAO });
}

async function criar(req, res) {
  try {
    await Contrato.create({
      pedido: req.body.pedido,
      banco: req.session.usuario.id,
      valorFinanciado: req.body.valorFinanciado,
      prazoMeses: req.body.prazoMeses,
    });
    res.redirect(`/pedidos/${req.body.pedido}`);
  } catch (erro) {
    res.status(400).render('erro', { mensagem: traduzirErro(erro) });
  }
}

async function atualizarSituacao(req, res) {
  const contrato = await Contrato.findOne({ _id: req.params.id, banco: req.session.usuario.id });
  if (!contrato) return res.status(404).render('erro', { mensagem: 'Contrato não encontrado.' });
  try {
    contrato.situacao = req.body.situacao;
    await contrato.save();
    res.redirect('/contratos');
  } catch (erro) {
    res.status(400).render('erro', { mensagem: traduzirErro(erro) });
  }
}

module.exports = { listar, criar, atualizarSituacao };