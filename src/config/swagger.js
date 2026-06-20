const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Minha API',
      version: '1.0.0',
      description: 'API REST com Node.js, MongoDB e PostgreSQL',
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/routes/authRoutes.js',
  './src/routes/carroRoutes.js',
  './src/routes/motoRoutes.js',
  './src/routes/marcaRoutes.js',
  './src/routes/userRoutes.js',
  './src/models/Carro.js',
  './src/models/Moto.js',
  './src/models/MarcaRoupa.js',],
};

const swaggerSpec = swaggerJsdoc(options);

const swaggerSetup = (app) => {
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get('/api/docs.json', (req, res) => res.json(swaggerSpec));
};

module.exports = swaggerSetup;