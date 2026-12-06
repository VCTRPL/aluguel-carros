require('dotenv').config();
const path = require('path');
const express = require('express');
const methodOverride = require('method-override');
const conectarBanco = require('./config/db');
const clienteRoutes = require('./routes/clienteRoutes');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.get('/', (req, res) => res.redirect('/clientes'));
app.use('/clientes', clienteRoutes);

const PORT = process.env.PORT || 3000;

conectarBanco()
  .then(() => {
    app.listen(PORT, () => console.log(`Servidor em http://localhost:${PORT}`));
  })
  .catch((erro) => {
    console.error('Erro ao conectar no MongoDB:', erro.message);
    process.exit(1);
  });