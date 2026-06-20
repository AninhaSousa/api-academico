const router = require('express').Router();
const ctrl = require('../controllers/motoController');
const { authMiddleware } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Motos
 *   description: CRUD de motos
 */

/**
 * @swagger
 * /api/motos:
 *   get:
 *     tags: [Motos]
 *     summary: Lista todas as motos
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de motos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Moto'
 *       401:
 *         description: Não autorizado
 */
router.get('/', authMiddleware, ctrl.getAll);

/**
 * @swagger
 * /api/motos/{id}:
 *   get:
 *     tags: [Motos]
 *     summary: Busca moto por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Moto encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Moto'
 *       404:
 *         description: Não encontrada
 */
router.get('/:id', authMiddleware, ctrl.getById);

/**
 * @swagger
 * /api/motos:
 *   post:
 *     tags: [Motos]
 *     summary: Cria uma nova moto
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Moto'
 *     responses:
 *       201:
 *         description: Moto criada
 *       400:
 *         description: Dados inválidos
 */
router.post('/', authMiddleware, ctrl.create);

/**
 * @swagger
 * /api/motos/{id}:
 *   put:
 *     tags: [Motos]
 *     summary: Atualiza uma moto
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
 *             $ref: '#/components/schemas/Moto'
 *     responses:
 *       200:
 *         description: Moto atualizada
 *       404:
 *         description: Não encontrada
 */
router.put('/:id', authMiddleware, ctrl.update);

/**
 * @swagger
 * /api/motos/{id}:
 *   delete:
 *     tags: [Motos]
 *     summary: Remove uma moto
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204:
 *         description: Removida com sucesso
 *       404:
 *         description: Não encontrada
 */
router.delete('/:id', authMiddleware, ctrl.remove);

module.exports = router;
