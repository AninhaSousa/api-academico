require('dotenv').config();
const app = require('./src/app');
const { connectMongo, sequelize } = require('./src/config/database');
const { User } = require('./src/models/User');

const PORT = process.env.PORT || 3000;

(async () => {
  await connectMongo();
  await sequelize.authenticate();
  await sequelize.sync(); // cria tabela se não existir
  app.listen(PORT, () => console.log(`Servidor na porta ${PORT}`));
})();