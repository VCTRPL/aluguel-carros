const mongoose = require('mongoose');

const anoAtual = new Date().getFullYear();

const automovelSchema = new mongoose.Schema({
matricula: {
  type: String,
  required: [true, 'Matrícula é obrigatória'],
  unique: true,
  uppercase: true,
  trim: true,
  match: [
    /^(\d{11}|[A-HJ-NPR-Z0-9]{17})$/,
    'Informe o RENAVAM (11 dígitos) ou o chassi (17 caracteres)',
  ],
},
  placa: {
    type: String,
    required: [true, 'Placa é obrigatória'],
    unique: true,
    uppercase: true,
    trim: true,
    match: [/^[A-Z]{3}\d[A-Z0-9]\d{2}$/, 'Placa inválida (ex.: ABC1D23 ou ABC1234)'],
  },
  marca: { type: String, required: [true, 'Marca é obrigatória'], trim: true },
  modelo: { type: String, required: [true, 'Modelo é obrigatório'], trim: true },
  ano: {
    type: Number,
    required: [true, 'Ano é obrigatório'],
    min: [1950, 'Ano inválido'],
    max: [anoAtual + 1, 'Ano inválido'],
  },
  proprietario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: [true, 'O automóvel deve ter um proprietário'],
  },
}, { timestamps: true });

module.exports = mongoose.model('Automovel', automovelSchema);  