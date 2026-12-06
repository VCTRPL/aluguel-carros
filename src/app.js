require('dotenv').config();
const path = require('path');
const express = require('express');
const methodOverride = require('method-override');
const conectarBanco = require('./config/db');
const clienteRoutes = require('./routes/clienteRoutes');
const session = require('express-session');
const authRoutes = require('./routes/authRoutes');
const { exigirLogin } = require('./middlewares/auth');
const agenteRoutes = require('./routes/agenteRoutes');
const automovelRoutes = require('./routes/automovelRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const avaliacaoRoutes = require('./routes/avaliacaoRoutes');
const contratoRoutes = require('./routes/contratoRoutes');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
const { ROTULO_STATUS } = require('./models/PedidoAluguel');

app.locals.rotuloStatus = (status) => ROTULO_STATUS[status] || status;
app.locals.formatarData = (data) => (data ? new Date(data).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : '');
app.locals.paraInputData = (data) => (data ? new Date(data).toISOString().slice(0, 10) : '');

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 2 },
}));

app.use((req, res, next) => {
  res.locals.usuarioLogado = req.session.usuario || null;
  next();
});

app.use(authRoutes);
app.get('/', exigirLogin, (req, res) => res.render('inicio'));
app.use('/clientes', clienteRoutes);
app.use('/agentes', agenteRoutes);
app.use('/automoveis', automovelRoutes);  
app.use('/pedidos', pedidoRoutes);
app.use('/avaliacoes', avaliacaoRoutes);
app.use('/contratos', contratoRoutes);

app.use((req, res) => {
  res.status(404).render('erro', { mensagem: 'Página não encontrada.' });
});

app.use((erro, req, res, next) => {
  console.error(erro);
  if (erro.name === 'CastError') {
    return res.status(404).render('erro', { mensagem: 'Registro não encontrado.' });
  }
  res.status(500).render('erro', { mensagem: 'Ocorreu um erro inesperado.' });
});

const PORT = process.env.PORT || 3000;

conectarBanco()
  .then(() => {
    app.listen(PORT, () => console.log(`Servidor em http://localhost:${PORT}`));
  })
  .catch((erro) => {
    console.error('Erro ao conectar no MongoDB:', erro.message);
    process.exit(1);
  });