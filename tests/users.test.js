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
let token;
let userId;

beforeAll(async () => {
  const reg = await request(app)
    .post('/api/auth/register')
    .send({ nome: 'User Teste', email: 'user@test.com', senha: 'Senha@123' });
  userId = reg.body.id;
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'user@test.com', senha: 'Senha@123' });
  token = res.body.token;
});

describe('Usuários CRUD', () => {
  it('GET /api/usuarios sem token — 401', async () => {
    const res = await request(app).get('/api/usuarios');
    expect(res.status).toBe(401);
  });

  it('GET /api/usuarios — lista todos', async () => {
    const res = await request(app)
      .get('/api/usuarios')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /api/usuarios/:id — busca por id', async () => {
    const res = await request(app)
      .get(`/api/usuarios/${userId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('email', 'user@test.com');
  });

  it('PUT /api/usuarios/:id — atualiza nome', async () => {
    const res = await request(app)
      .put(`/api/usuarios/${userId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Nome Atualizado' });
    expect(res.status).toBe(200);
    expect(res.body.nome).toBe('Nome Atualizado');
  });

  it('GET /api/usuarios/:id inexistente — 404', async () => {
    const res = await request(app)
      .get('/api/usuarios/99999')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(404);
  });

  it('DELETE /api/usuarios/:id — remove', async () => {
    const res = await request(app)
      .delete(`/api/usuarios/${userId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(204);
  });
});
