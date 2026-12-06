function traduzirErro(erro) {
  if (erro.code === 11000) {
    const campo = Object.keys(erro.keyValue || {})[0];
    return `Já existe um cadastro com este ${campo || 'valor'}.`;
  }
  if (erro.name === 'ValidationError') {
    return Object.values(erro.errors).map((e) => e.message).join(' ');
  }
  return erro.message;
}

module.exports = traduzirErro;