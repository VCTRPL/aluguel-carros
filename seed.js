// Popula o banco com dados de exemplo para a demonstração.
// ATENÇÃO: apaga todos os usuários, automóveis, pedidos e contratos antes de recriar.
// Uso: npm run seed

require('dotenv').config();
const mongoose = require('mongoose');
const Usuario = require('./src/models/Usuario');
const Cliente = require('./src/models/Cliente');
const Agente = require('./src/models/Agente');
const Automovel = require('./src/models/Automovel');
const Pedido = require('./src/models/PedidoAluguel');
const Contrato = require('./src/models/ContratoCredito');

const SENHA = '123456';

function endereco(logradouro, numero) {
  return { logradouro, numero, cidade: 'Belo Horizonte', uf: 'MG', cep: '30140000' };
}

// Data daqui a N dias, à meia-noite UTC (igual ao que o formulário salva)
function dias(n) {
  const data = new Date();
  data.setUTCHours(0, 0, 0, 0);
  data.setUTCDate(data.getUTCDate() + n);
  return data;
}

async function popular() {
  await mongoose.connect(process.env.MONGODB_URI);

  console.log('Limpando coleções...');
  await Contrato.deleteMany({});
  await Pedido.deleteMany({});
  await Automovel.deleteMany({});
  await Usuario.deleteMany({});

  console.log('Criando usuários...');
  const ana = await Cliente.create({
    nome: 'Ana Souza',
    email: 'ana@email.com',
    senha: SENHA,
    endereco: endereco('Rua da Bahia', '100'),
    cpf: '11122233344',
    rg: 'MG1234567',
    profissao: 'Engenheira',
    empregos: [
      { entidadeEmpregadora: 'Construtora Horizonte', rendimento: 6500 },
      { entidadeEmpregadora: 'Consultoria (autônoma)', rendimento: 1800 },
    ],
  });

  const bruno = await Cliente.create({
    nome: 'Bruno Lima',
    email: 'bruno@email.com',
    senha: SENHA,
    endereco: endereco('Av. Afonso Pena', '2500'),
    cpf: '55566677788',
    rg: 'MG7654321',
    profissao: 'Estudante',
    empregos: [{ entidadeEmpregadora: 'Estágio Tech', rendimento: 1200 }],
  });

  const locadora = await Agente.create({
    nome: 'Locadora Rápida',
    email: 'locadora@email.com',
    senha: SENHA,
    endereco: endereco('Av. do Contorno', '5000'),
    cnpj: '12345678000190',
    tipo: 'EMPRESA',
  });

  const banco = await Agente.create({
    nome: 'Banco Confiança',
    email: 'banco@email.com',
    senha: SENHA,
    endereco: endereco('Rua dos Bancos', '1'),
    cnpj: '98765432000110',
    tipo: 'BANCO',
  });

  console.log('Criando automóveis...');
  const corolla = await Automovel.create({
    matricula: '12345678901', placa: 'ABC1D23', marca: 'Toyota', modelo: 'Corolla', ano: 2023, proprietario: locadora._id,
  });
  const onix = await Automovel.create({
    matricula: '23456789012', placa: 'DEF2E34', marca: 'Chevrolet', modelo: 'Onix', ano: 2022, proprietario: locadora._id,
  });
  const compass = await Automovel.create({
    matricula: '9BWZZZ377VT004251', placa: 'GHI3F45', marca: 'Jeep', modelo: 'Compass', ano: 2024, proprietario: banco._id,
  });
  await Automovel.create({
    matricula: '34567890123', placa: 'JKL4567', marca: 'Volkswagen', modelo: 'Gol', ano: 2015, proprietario: ana._id,
  });

  console.log('Criando pedidos...');
  // 1. Em análise (aguardando o agente)
  await Pedido.create({ cliente: ana._id, automovel: corolla._id, dataInicio: dias(5), dataFim: dias(12) });

  // 2. Aprovado pelo banco, com contrato de crédito
  const aprovadoComCredito = await Pedido.create({
    cliente: ana._id, automovel: compass._id, dataInicio: dias(10), dataFim: dias(40),
  });
  aprovadoComCredito.registrarAvaliacao(banco._id, 'APROVADO', 'Renda compatível com o valor do aluguel.');
  await aprovadoComCredito.save();
  await Contrato.create({ pedido: aprovadoComCredito._id, banco: banco._id, valorFinanciado: 15000, prazoMeses: 24 });

  // 3. Aprovado pela empresa e colocado em execução
  const emExecucao = await Pedido.create({
    cliente: ana._id, automovel: onix._id, dataInicio: dias(-3), dataFim: dias(4),
  });
  emExecucao.registrarAvaliacao(locadora._id, 'APROVADO', 'Cliente com bom histórico e renda estável.');
  emExecucao.colocarEmExecucao(locadora._id);
  await emExecucao.save();

  // 4. Reprovado
  const reprovado = await Pedido.create({
    cliente: bruno._id, automovel: compass._id, dataInicio: dias(7), dataFim: dias(37),
  });
  reprovado.registrarAvaliacao(locadora._id, 'REPROVADO', 'Renda insuficiente para o período solicitado.');
  await reprovado.save();

  // 5. Cancelado pelo cliente
  const cancelado = await Pedido.create({
    cliente: bruno._id, automovel: corolla._id, dataInicio: dias(15), dataFim: dias(18),
  });
  cancelado.cancelar();
  await cancelado.save();

  console.log('\nBanco populado! Usuários de teste (senha de todos: 123456):');
  console.table([
    { perfil: 'Cliente', nome: 'Ana Souza', email: 'ana@email.com' },
    { perfil: 'Cliente', nome: 'Bruno Lima', email: 'bruno@email.com' },
    { perfil: 'Agente (EMPRESA)', nome: 'Locadora Rápida', email: 'locadora@email.com' },
    { perfil: 'Agente (BANCO)', nome: 'Banco Confiança', email: 'banco@email.com' },
  ]);

  await mongoose.disconnect();
}

popular().catch(async (erro) => {
  console.error('Erro ao popular o banco:', erro.message);
  await mongoose.disconnect();
  process.exit(1);
});
