require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { rateLimiter } = require('./middlewares/rateLimiter');
const swaggerSetup = require('./config/swagger');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(rateLimiter);

swaggerSetup(app); // correto — passa o app como argumento

app.use('/api/auth',     require('./routes/authRoutes'));
app.use('/api/carros',   require('./routes/carroRoutes'));
app.use('/api/motos',    require('./routes/motoRoutes'));
app.use('/api/marcas',   require('./routes/marcaRoutes'));
app.use('/api/usuarios', require('./routes/userRoutes'));

module.exports = app;