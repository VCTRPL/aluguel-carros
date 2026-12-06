const mongoose = require('mongoose');
const Usuario = require('./Usuario');

const agenteSchema = new mongoose.Schema({
  cnpj: {
    type: String,
    required: [true, 'CNPJ é obrigatório'],
    unique: true,
    sparse: true,
    match: [/^\d{14}$/, 'CNPJ deve ter 14 dígitos (somente números)'],
  },
  tipo: {
    type: String,
    required: [true, 'Tipo é obrigatório'],
    enum: { values: ['EMPRESA', 'BANCO'], message: 'Tipo deve ser EMPRESA ou BANCO' },
  },
});

agenteSchema.methods.ehBanco = function () {
  return this.tipo === 'BANCO';
};

module.exports = Usuario.discriminator('Agente', agenteSchema);