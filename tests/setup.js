require('dotenv').config();
const mongoose = require('mongoose');
const { sequelize } = require('../src/config/database');
const { User } = require('../src/models/User');

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await sequelize.authenticate();
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  await sequelize.close();
});
