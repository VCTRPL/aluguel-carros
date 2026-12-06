const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const enderecoSchema = new mongoose.Schema({
  logradouro: { type: String, required: true },
  numero: { type: String, required: true },
  cidade: { type: String, required: true },
  uf: { type: String, required: true, maxlength: 2 },
  cep: { type: String, required: true },
}, { _id: false });

const usuarioSchema = new mongoose.Schema({
  nome: { type: String, required: [true, 'Nome é obrigatório'], trim: true },
  email: { type: String, required: [true, 'E-mail é obrigatório'], unique: true, lowercase: true, trim: true },
  senha: { type: String, required: [true, 'Senha é obrigatória'] },
  endereco: { type: enderecoSchema, required: true },
}, { discriminatorKey: 'perfil', timestamps: true });

usuarioSchema.pre('save', async function () {
  if (!this.isModified('senha')) return;
  this.senha = await bcrypt.hash(this.senha, 10);
});

usuarioSchema.methods.autenticar = function (senhaDigitada) {
  return bcrypt.compare(senhaDigitada, this.senha);
};

module.exports = mongoose.model('Usuario', usuarioSchema);  