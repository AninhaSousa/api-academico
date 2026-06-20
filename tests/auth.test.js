require('dotenv').config();
const request = require('supertest');
const app = require('../src/app');
const mongoose = require('mongoose');
const { sequelize } = require('../src/config/database');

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

describe('Auth', () => {
  it('POST /api/auth/register — cria usuário', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ nome: 'Teste Auth', email: 'auth@test.com', senha: 'Senha@123' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('email', 'auth@test.com');
  });

  it('POST /api/auth/register — email duplicado retorna erro', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({ nome: 'Teste Auth', email: 'dup@test.com', senha: 'Senha@123' });
    const res = await request(app)
      .post('/api/auth/register')
      .send({ nome: 'Teste Auth', email: 'dup@test.com', senha: 'Senha@123' });
    expect(res.status).toBe(400);
  });

  it('POST /api/auth/login — retorna token', async () => {
    await request(app)
      .post('/api/auth/register')
      .send({ nome: 'Login User', email: 'login@test.com', senha: 'Senha@123' });
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'login@test.com', senha: 'Senha@123' });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  it('POST /api/auth/login — credenciais erradas retorna 401 ou 429', async () => {
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'login@test.com', senha: 'senhaerrada' });
  expect([401, 429]).toContain(res.status);
  });
});
