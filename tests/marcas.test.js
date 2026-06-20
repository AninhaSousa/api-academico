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
let marcaId;

beforeAll(async () => {
  await request(app)
    .post('/api/auth/register')
    .send({ nome: 'Marca User', email: 'marca@test.com', senha: 'Senha@123' });
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'marca@test.com', senha: 'Senha@123' });
  token = res.body.token;
});

describe('Marcas de Roupa CRUD', () => {
  it('GET /api/marcas sem token — 401', async () => {
    const res = await request(app).get('/api/marcas');
    expect(res.status).toBe(401);
  });

  it('POST /api/marcas — cria marca', async () => {
    const res = await request(app)
      .post('/api/marcas')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Nike', pais: 'Estados Unidos', segmento: 'Esportivo', fundacao: 1964 });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('nome', 'Nike');
    marcaId = res.body._id;
  });

  it('GET /api/marcas — lista todas', async () => {
    const res = await request(app)
      .get('/api/marcas')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /api/marcas/:id — busca por id', async () => {
    const res = await request(app)
      .get(`/api/marcas/${marcaId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body._id).toBe(marcaId);
  });

  it('PUT /api/marcas/:id — atualiza', async () => {
    const res = await request(app)
      .put(`/api/marcas/${marcaId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ segmento: 'Casual' });
    expect(res.status).toBe(200);
    expect(res.body.segmento).toBe('Casual');
  });

  it('DELETE /api/marcas/:id — remove', async () => {
    const res = await request(app)
      .delete(`/api/marcas/${marcaId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(204);
  });

  it('GET /api/marcas/:id inexistente — 404', async () => {
    const res = await request(app)
      .get(`/api/marcas/${marcaId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(404);
  });
});
