const mongoose = require('mongoose');

const STATUS = {
  EM_ANALISE: 'EM_ANALISE',
  APROVADO: 'APROVADO',
  REPROVADO: 'REPROVADO',
  CANCELADO: 'CANCELADO',
  CONTRATO_EM_EXECUCAO: 'CONTRATO_EM_EXECUCAO',
};

const ROTULO_STATUS = {
  EM_ANALISE: 'Em análise',
  APROVADO: 'Aprovado',
  REPROVADO: 'Reprovado',
  CANCELADO: 'Cancelado',
  CONTRATO_EM_EXECUCAO: 'Contrato em execução',
};

const avaliacaoSchema = new mongoose.Schema({
  agente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  dataAnalise: { type: Date, default: Date.now },
  parecer: { type: String, enum: [STATUS.APROVADO, STATUS.REPROVADO], required: true },
  observacao: { type: String, required: [true, 'A justificativa é obrigatória'], trim: true },
}, { _id: false });

const pedidoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  automovel: { type: mongoose.Schema.Types.ObjectId, ref: 'Automovel', required: [true, 'Selecione um automóvel'] },
  dataInicio: { type: Date, required: [true, 'Data de início é obrigatória'] },
  dataFim: {
    type: Date,
    required: [true, 'Data de término é obrigatória'],
    validate: {
      validator: function (valor) {
        return !this.dataInicio || valor > this.dataInicio;
      },
      message: 'A data de término deve ser posterior à data de início',
    },
  },
  status: { type: String, enum: Object.values(STATUS), default: STATUS.EM_ANALISE },
  agenteResponsavel: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
  avaliacao: avaliacaoSchema,
}, { timestamps: true, collection: 'pedidos' });

pedidoSchema.methods.podeSerEditado = function () {
  return this.status === STATUS.EM_ANALISE;
};

pedidoSchema.methods.podeSerCancelado = function () {
  return [STATUS.EM_ANALISE, STATUS.APROVADO].includes(this.status);
};

pedidoSchema.methods.cancelar = function () {
  if (!this.podeSerCancelado()) {
    throw new Error('Só é possível cancelar pedidos em análise ou aprovados.');
  }
  this.status = STATUS.CANCELADO;
};

pedidoSchema.methods.registrarAvaliacao = function (agenteId, parecer, observacao) {
  if (this.status === STATUS.CANCELADO) {
    throw new Error('Um pedido cancelado não pode ser avaliado.');
  }
  if (this.status !== STATUS.EM_ANALISE) {
    throw new Error('Apenas pedidos em análise podem ser avaliados.');
  }
  if (![STATUS.APROVADO, STATUS.REPROVADO].includes(parecer)) {
    throw new Error('O parecer deve ser Aprovado ou Reprovado.');
  }
  this.avaliacao = { agente: agenteId, parecer, observacao };
  this.agenteResponsavel = agenteId;
  this.status = parecer;
};

pedidoSchema.methods.colocarEmExecucao = function (agenteId) {
  if (this.status === STATUS.CANCELADO) {
    throw new Error('Um pedido cancelado não pode ser colocado em execução.');
  }
  if (this.status !== STATUS.APROVADO) {
    throw new Error('Apenas pedidos aprovados podem ser colocados em execução.');
  }
  if (String(this.agenteResponsavel) !== String(agenteId)) {
    throw new Error('Apenas o agente que aprovou o pedido pode colocá-lo em execução.');
  }
  this.status = STATUS.CONTRATO_EM_EXECUCAO;
};
module.exports = mongoose.model('PedidoAluguel', pedidoSchema);
module.exports.STATUS = STATUS;
module.exports.ROTULO_STATUS = ROTULO_STATUS;