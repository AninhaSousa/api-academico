const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Carro:
 *       type: object
 *       required: [marca, modelo, ano]
 *       properties:
 *         marca: { type: string, example: Toyota }
 *         modelo: { type: string, example: Corolla }
 *         ano: { type: integer, example: 2023 }
 *         cor: { type: string, example: Prata }
 */
const carroSchema = new mongoose.Schema({
  marca:  { type: String, required: true, trim: true },
  modelo: { type: String, required: true, trim: true },
  ano:    { type: Number, required: true, min: 1900, max: 2100 },
  cor:    { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Carro', carroSchema);