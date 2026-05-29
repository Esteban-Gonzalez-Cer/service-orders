import { Router } from 'express'
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
} from '../controllers/orden_controller.js'
import { validateOrden } from '../middleware/validate.js'

const router = Router()

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Obtener todas las ordenes
 *     responses:
 *       200:
 *         description: Lista de ordenes
 */
router.get('/', getOrders)

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Obtener orden por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Orden encontrada
 *       404:
 *         description: Orden no encontrada
 */
router.get('/:id', getOrderById)

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Crear una orden
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *               availability:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Orden creada
 */
router.post('/', validateOrder, createOrder)

/**
 * @swagger
 * /api/orders/{id}:
 *   put:
 *     summary: Actualizar una orden
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Orden actualizada
 *       404:
 *         description: Orden no encontrada
 */
router.put('/:id', validateOrder, updateOrder)

/**
 * @swagger
 * /api/orders/{id}:
 *   delete:
 *     summary: Eliminar una orden
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Orden eliminada
 *       404:
 *         description: Orden no encontrada
 */
router.delete('/:id', deleteOrder)

export default router