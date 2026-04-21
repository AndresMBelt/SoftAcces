require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, Usuario } = require('./models/index');

async function crearAdmin() {
  try {
    await sequelize.authenticate();
    const hash = await bcrypt.hash('Admin123!', 10);
    const [, created] = await Usuario.findOrCreate({
      where: { email: 'admin@softacces.com' },
      defaults: { nombre: 'Administrador', email: 'admin@softacces.com', password: hash, rol_id: 1, activo: 1 }
    });
    if (created) console.log('Admin creado: admin@softacces.com / Admin123!');
    else console.log('Admin ya existe');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

crearAdmin();
