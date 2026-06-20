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
let carroId;

beforeAll(async () => {
  await request(app)
    .post('/api/auth/register')
    .send({ nome: 'Carro User', email: 'carro@test.com', senha: 'Senha@123' });
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'carro@test.com', senha: 'Senha@123' });
  token = res.body.token;
});

describe('Carros CRUD', () => {
  it('GET /api/carros sem token — 401', async () => {
    const res = await request(app).get('/api/carros');
    expect(res.status).toBe(401);
  });

  it('POST /api/carros — cria carro', async () => {
    const res = await request(app)
      .post('/api/carros')
      .set('Authorization', `Bearer ${token}`)
      .send({ marca: 'Toyota', modelo: 'Corolla', ano: 2023, cor: 'Prata' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('modelo', 'Corolla');
    carroId = res.body._id;
  });

  it('GET /api/carros — lista todos', async () => {
    const res = await request(app)
      .get('/api/carros')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /api/carros/:id — busca por id', async () => {
    const res = await request(app)
      .get(`/api/carros/${carroId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body._id).toBe(carroId);
  });

  it('PUT /api/carros/:id — atualiza', async () => {
    const res = await request(app)
      .put(`/api/carros/${carroId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ cor: 'Vermelho' });
    expect(res.status).toBe(200);
    expect(res.body.cor).toBe('Vermelho');
  });

  it('DELETE /api/carros/:id — remove', async () => {
    const res = await request(app)
      .delete(`/api/carros/${carroId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(204);
  });

  it('GET /api/carros/:id inexistente — 404', async () => {
    const res = await request(app)
      .get(`/api/carros/${carroId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(404);
  });
});
