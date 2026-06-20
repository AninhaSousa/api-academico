const router = require('express').Router();
const ctrl = require('../controllers/marcaController');
const { authMiddleware } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Marcas de roupa
 *   description: CRUD de marcas de roupa
 */

/**
 * @swagger
 * /api/marcas:
 *   get:
 *     tags: [Marcas de roupa]
 *     summary: Lista todas as marcas
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de marcas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/MarcaRoupa'
 *       401:
 *         description: Não autorizado
 */
router.get('/', authMiddleware, ctrl.getAll);

/**
 * @swagger
 * /api/marcas/{id}:
 *   get:
 *     tags: [Marcas de roupa]
 *     summary: Busca marca por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Marca encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MarcaRoupa'
 *       404:
 *         description: Não encontrada
 */
router.get('/:id', authMiddleware, ctrl.getById);

/**
 * @swagger
 * /api/marcas:
 *   post:
 *     tags: [Marcas de roupa]
 *     summary: Cria uma nova marca
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MarcaRoupa'
 *     responses:
 *       201:
 *         description: Marca criada
 *       400:
 *         description: Dados inválidos
 */
router.post('/', authMiddleware, ctrl.create);

/**
 * @swagger
 * /api/marcas/{id}:
 *   put:
 *     tags: [Marcas de roupa]
 *     summary: Atualiza uma marca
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
 *             $ref: '#/components/schemas/MarcaRoupa'
 *     responses:
 *       200:
 *         description: Marca atualizada
 *       404:
 *         description: Não encontrada
 */
router.put('/:id', authMiddleware, ctrl.update);

/**
 * @swagger
 * /api/marcas/{id}:
 *   delete:
 *     tags: [Marcas de roupa]
 *     summary: Remove uma marca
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
