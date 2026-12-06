const Cliente = require('../models/Cliente');
const traduzirErro = require('../utils/traduzirErro');
const Pedido = require('../models/PedidoAluguel');
function montarDados(body) {
  const empregos = (body.empregos || []).filter((e) => e.entidadeEmpregadora?.trim());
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
    cpf: body.cpf,
    rg: body.rg,
    profissao: body.profissao,
    empregos,
  };
}

async function listar(req, res) {
  const clientes = await Cliente.find().sort({ nome: 1 });
  res.render('clientes/index', { clientes });
}

function formNovo(req, res) {
  res.render('clientes/form', { cliente: {}, erro: null, acao: '/clientes' });
}

async function criar(req, res) {
  const dados = montarDados(req.body);
  try {
    await Cliente.create(dados);
    res.redirect('/login');
  } catch (erro) {
    res.status(400).render('clientes/form', { cliente: dados, erro: traduzirErro(erro), acao: '/clientes' });
  }
}

async function detalhar(req, res) {
  const cliente = await Cliente.findById(req.params.id);
  if (!cliente) return res.status(404).send('Cliente não encontrado');
  res.render('clientes/show', { cliente });
}

async function formEditar(req, res) {
  const cliente = await Cliente.findById(req.params.id);
  if (!cliente) return res.status(404).send('Cliente não encontrado');
  res.render('clientes/form', { cliente, erro: null, acao: `/clientes/${cliente._id}?_method=PUT` });
}

async function atualizar(req, res) {
  const cliente = await Cliente.findById(req.params.id);
  if (!cliente) return res.status(404).send('Cliente não encontrado');
  req.session.usuario.nome = cliente.nome;

  const dados = montarDados(req.body);
  if (!dados.senha) delete dados.senha;

  try {
    cliente.set(dados);
    await cliente.save();
    res.redirect(`/clientes/${cliente._id}`);
  } catch (erro) {
    res.status(400).render('clientes/form', {
      cliente: { ...dados, _id: cliente._id },
      erro: traduzirErro(erro),
      acao: `/clientes/${cliente._id}?_method=PUT`,
    });
  }
}

async function excluir(req, res) {
      if (await Pedido.exists({ cliente: req.params.id })) {
    return res.status(400).render('erro', { mensagem: 'Você possui pedidos registrados e não pode excluir sua conta.' });
  }
  await Cliente.findByIdAndDelete(req.params.id);
  req.session.destroy(() => res.redirect('/login'));
}

module.exports = { listar, formNovo, criar, detalhar, formEditar, atualizar, excluir };