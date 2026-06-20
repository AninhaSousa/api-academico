const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     MarcaRoupa:
 *       type: object
 *       required: [nome, pais]
 *       properties:
 *         nome: { type: string, example: Nike }
 *         pais: { type: string, example: Estados Unidos }
 *         segmento: { type: string, example: Esportivo }
 *         fundacao: { type: integer, example: 1964 }
 */
const marcaRoupaSchema = new mongoose.Schema({
  nome:      { type: String, required: true, trim: true, unique: true },
  pais:      { type: String, required: true, trim: true },
  segmento:  { type: String, trim: true },
  fundacao:  { type: Number, min: 1700, max: new Date().getFullYear() },
}, { timestamps: true });

module.exports = mongoose.model('MarcaRoupa', marcaRoupaSchema);
