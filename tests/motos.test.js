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
let motoId;

beforeAll(async () => {
  await request(app)
    .post('/api/auth/register')
    .send({ nome: 'Moto User', email: 'moto@test.com', senha: 'Senha@123' });
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'moto@test.com', senha: 'Senha@123' });
  token = res.body.token;
});

describe('Motos CRUD', () => {
  it('GET /api/motos sem token — 401', async () => {
    const res = await request(app).get('/api/motos');
    expect(res.status).toBe(401);
  });

  it('POST /api/motos — cria moto', async () => {
    const res = await request(app)
      .post('/api/motos')
      .set('Authorization', `Bearer ${token}`)
      .send({ marca: 'Honda', modelo: 'CB 500', ano: 2022, cilindrada: 500, cor: 'Preta' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('modelo', 'CB 500');
    motoId = res.body._id;
  });

  it('GET /api/motos — lista todas', async () => {
    const res = await request(app)
      .get('/api/motos')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /api/motos/:id — busca por id', async () => {
    const res = await request(app)
      .get(`/api/motos/${motoId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body._id).toBe(motoId);
  });

  it('PUT /api/motos/:id — atualiza', async () => {
    const res = await request(app)
      .put(`/api/motos/${motoId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ cor: 'Azul' });
    expect(res.status).toBe(200);
    expect(res.body.cor).toBe('Azul');
  });

  it('DELETE /api/motos/:id — remove', async () => {
    const res = await request(app)
      .delete(`/api/motos/${motoId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(204);
  });

  it('GET /api/motos/:id inexistente — 404', async () => {
    const res = await request(app)
      .get(`/api/motos/${motoId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(404);
  });
});
