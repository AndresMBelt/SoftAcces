require('dotenv').config();
const express = require('express');
const cors = require('cors');

require('./models/index');

const sequelize = require('./config/database');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/roles', require('./routes/roles'));
app.use('/api/clientes', require('./routes/clientes'));
app.use('/api/ventas', require('./routes/ventas'));
app.use('/api/contabilidad', require('./routes/contabilidad'));
app.use('/api/inventario', require('./routes/inventario'));
app.use('/api/soporte', require('./routes/soporte'));
app.use('/api/informes', require('./routes/informes'));

const PORT = process.env.PORT || 3001;

sequelize.authenticate()
  .then(() => {
    console.log('DB conectada');
    app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
  })
  .catch(err => {
    console.error('Error al conectar DB:', err);
    process.exit(1);
  });
