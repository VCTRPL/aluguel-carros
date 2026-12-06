function exigirLogin(req, res, next) {
  if (!req.session.usuario) return res.redirect('/login');
  next();
}

function exigirPerfil(...perfis) {
  return (req, res, next) => {
    if (!req.session.usuario) return res.redirect('/login');
    if (!perfis.includes(req.session.usuario.perfil)) {
      return res.status(403).render('erro', { mensagem: 'Acesso negado para o seu perfil.' });
    }
    next();
  };
}

function exigirProprioUsuario(req, res, next) {
  const usuario = req.session.usuario;
  if (!usuario) return res.redirect('/login');
  if (usuario.id !== req.params.id) {
    return res.status(403).render('erro', { mensagem: 'Você só pode alterar os seus próprios dados.' });
  }
  next();
}

function exigirProprioClienteOuAgente(req, res, next) {
  const usuario = req.session.usuario;
  if (!usuario) return res.redirect('/login');
  if (usuario.perfil === 'Agente' || usuario.id === req.params.id) return next();
  return res.status(403).render('erro', { mensagem: 'Acesso negado.' });
}

module.exports = { exigirLogin, exigirPerfil, exigirProprioUsuario, exigirProprioClienteOuAgente };