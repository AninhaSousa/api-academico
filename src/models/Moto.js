const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Moto:
 *       type: object
 *       required: [marca, modelo, ano]
 *       properties:
 *         marca: { type: string, example: Honda }
 *         modelo: { type: string, example: CB 500 }
 *         ano: { type: integer, example: 2022 }
 *         cilindrada: { type: integer, example: 500 }
 *         cor: { type: string, example: Preta }
 */
const motoSchema = new mongoose.Schema({
  marca:      { type: String, required: true, trim: true },
  modelo:     { type: String, required: true, trim: true },
  ano:        { type: Number, required: true, min: 1900, max: 2100 },
  cilindrada: { type: Number, min: 50 },
  cor:        { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Moto', motoSchema);
