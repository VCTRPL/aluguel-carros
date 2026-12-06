const mongoose = require('mongoose');
const Usuario = require('./Usuario');

const empregoSchema = new mongoose.Schema({
  entidadeEmpregadora: { type: String, required: true, trim: true },
  rendimento: { type: Number, required: true, min: [0, 'Rendimento não pode ser negativo'] },
});

const clienteSchema = new mongoose.Schema({
  cpf: {
    type: String,
    required: [true, 'CPF é obrigatório'],
    unique: true,
    sparse: true,
    match: [/^\d{11}$/, 'CPF deve ter 11 dígitos (somente números)'],
  },
  rg: { type: String, required: [true, 'RG é obrigatório'] },
  profissao: { type: String, required: [true, 'Profissão é obrigatória'] },
  empregos: {
    type: [empregoSchema],
    validate: {
      validator: (lista) => lista.length <= 3,
      message: 'Um cliente pode ter no máximo 3 vínculos empregatícios',
    },
  },
});

clienteSchema.methods.rendaTotal = function () {
  return this.empregos.reduce((soma, emprego) => soma + emprego.rendimento, 0);
};

module.exports = Usuario.discriminator('Cliente', clienteSchema);