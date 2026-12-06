const Usuario = require('../models/Usuario');
require('../models/Cliente');
require('../models/Agente');
function formLogin(req, res) {
  res.render('auth/login', { erro: null, email: '' });
}

async function login(req, res) {
  const email = (req.body.email || '').toLowerCase().trim();
  const usuario = await Usuario.findOne({ email });

  if (!usuario || !(await usuario.autenticar(req.body.senha))) {
    return res.status(401).render('auth/login', { erro: 'E-mail ou senha inválidos.', email });
  }

  req.session.usuario = {
    id: usuario._id.toString(),
    nome: usuario.nome,
    perfil: usuario.perfil,
    tipo: usuario.tipo,
  };
  res.redirect('/');
}

function logout(req, res) {
  req.session.destroy(() => res.redirect('/login'));
}

module.exports = { formLogin, login, logout };