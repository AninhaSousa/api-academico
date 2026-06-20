const router = require('express').Router();
const ctrl = require('../controllers/carroController');
const { authMiddleware } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Carros
 *   description: CRUD de carros
 */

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

/**
 * @swagger
 * /api/carros:
 *   get:
 *     tags: [Carros]
 *     summary: Lista todos os carros
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de carros
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Carro'
 *       401:
 *         description: Não autorizado
 */
router.get('/', authMiddleware, ctrl.getAll);

/**
 * @swagger
 * /api/carros/{id}:
 *   get:
 *     tags: [Carros]
 *     summary: Busca carro por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Carro encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Carro'
 *       404:
 *         description: Não encontrado
 */
router.get('/:id', authMiddleware, ctrl.getById);

/**
 * @swagger
 * /api/carros:
 *   post:
 *     tags: [Carros]
 *     summary: Cria um novo carro
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Carro'
 *     responses:
 *       201:
 *         description: Carro criado
 *       400:
 *         description: Dados inválidos
 */
router.post('/', authMiddleware, ctrl.create);

/**
 * @swagger
 * /api/carros/{id}:
 *   put:
 *     tags: [Carros]
 *     summary: Atualiza um carro
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Carro'
 *     responses:
 *       200:
 *         description: Carro atualizado
 *       404:
 *         description: Não encontrado
 */
router.put('/:id', authMiddleware, ctrl.update);

/**
 * @swagger
 * /api/carros/{id}:
 *   delete:
 *     tags: [Carros]
 *     summary: Remove um carro
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204:
 *         description: Removido com sucesso
 *       404:
 *         description: Não encontrado
 */
router.delete('/:id', authMiddleware, ctrl.remove);

module.exports = router;