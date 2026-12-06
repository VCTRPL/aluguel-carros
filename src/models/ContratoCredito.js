const mongoose = require('mongoose');

const SITUACAO = ['ATIVO', 'QUITADO', 'CANCELADO'];

const contratoSchema = new mongoose.Schema({
  pedido: { type: mongoose.Schema.Types.ObjectId, ref: 'PedidoAluguel', required: true, unique: true },
  banco: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  valorFinanciado: { type: Number, required: [true, 'Valor é obrigatório'], min: [1, 'O valor deve ser positivo'] },
  prazoMeses: {
    type: Number,
    required: [true, 'Prazo é obrigatório'],
    min: [1, 'Prazo mínimo de 1 mês'],
    max: [120, 'Prazo máximo de 120 meses'],
    validate: { validator: Number.isInteger, message: 'O prazo deve ser um número inteiro de meses' },
  },
  situacao: { type: String, enum: SITUACAO, default: 'ATIVO' },
}, { timestamps: true, collection: 'contratos' });

contratoSchema.pre('validate', async function () {
  if (!this.isNew) return;

  const banco = await mongoose.model('Usuario').findById(this.banco);
  if (!banco || banco.perfil !== 'Agente' || banco.tipo !== 'BANCO') {
    throw new Error('Apenas agentes do tipo banco podem conceder contrato de crédito.');
  }

  const pedido = await mongoose.model('PedidoAluguel').findById(this.pedido);
  if (!pedido) throw new Error('Pedido não encontrado.');
  if (pedido.status !== 'APROVADO') {
    throw new Error('Só é possível conceder crédito a pedidos aprovados.');
  }
});

module.exports = mongoose.model('ContratoCredito', contratoSchema);
module.exports.SITUACAO = SITUACAO;