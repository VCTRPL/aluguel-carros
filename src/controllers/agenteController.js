const Agente = require('../models/Agente');
const traduzirErro = require('../utils/traduzirErro');

function montarDados(body) {
  return {
    nome: body.nome,
    email: body.email,
    senha: body.senha,
    endereco: {
      logradouro: body.logradouro,
      numero: body.numero,
      cidade: body.cidade,
      uf: body.uf,
      cep: body.cep,
    },
    cnpj: body.cnpj,
    tipo: body.tipo,
  };
}

async function listar(req, res) {
  const agentes = await Agente.find().sort({ nome: 1 });
  res.render('agentes/index', { agentes });
}

function formNovo(req, res) {
  res.render('agentes/form', { agente: {}, erro: null, acao: '/agentes' });
}

async function criar(req, res) {
  const dados = montarDados(req.body);
  try {
    await Agente.create(dados);
    res.redirect('/login');
  } catch (erro) {
    res.status(400).render('agentes/form', { agente: dados, erro: traduzirErro(erro), acao: '/agentes' });
  }
}

async function detalhar(req, res) {
  const agente = await Agente.findById(req.params.id);
  if (!agente) return res.status(404).render('erro', { mensagem: 'Agente não encontrado.' });
  res.render('agentes/show', { agente });
}

async function formEditar(req, res) {
  const agente = await Agente.findById(req.params.id);
  if (!agente) return res.status(404).render('erro', { mensagem: 'Agente não encontrado.' });
  res.render('agentes/form', { agente, erro: null, acao: `/agentes/${agente._id}?_method=PUT` });
}

async function atualizar(req, res) {
  const agente = await Agente.findById(req.params.id);
  if (!agente) return res.status(404).render('erro', { mensagem: 'Agente não encontrado.' });

  const dados = montarDados(req.body);
  if (!dados.senha) delete dados.senha;

  try {
    agente.set(dados);
    await agente.save();
    req.session.usuario.nome = agente.nome;
    req.session.usuario.tipo = agente.tipo;
    res.redirect(`/agentes/${agente._id}`);
  } catch (erro) {
    res.status(400).render('agentes/form', {
      agente: { ...dados, _id: agente._id },
      erro: traduzirErro(erro),
      acao: `/agentes/${agente._id}?_method=PUT`,
    });
  }
}

async function excluir(req, res) {
  await Agente.findByIdAndDelete(req.params.id);
  req.session.destroy(() => res.redirect('/login'));
}

module.exports = { listar, formNovo, criar, detalhar, formEditar, atualizar, excluir };