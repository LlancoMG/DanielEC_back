import { Router, Response } from 'express';
import { OrderService } from '../services/order.service';
import { verifyToken, AuthRequest } from '../middlewares/auth';

const router = Router();
const orderService = new OrderService();

// Crear orden
router.post('/', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'No autenticado' });
    }
    const { items } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Items requeridos' });
    }
    const order = await orderService.createOrder(req.user.id, items);
    res.status(201).json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// Obtener órdenes del usuario autenticado
router.get('/', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'No autenticado' });
    }
    const orders = await orderService.getOrdersByUser(req.user.id);
    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener orden por ID
router.get('/:id', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const order = await orderService.getOrderById(parseInt(id));
    if (!order) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }
    res.json(order);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Actualizar estado de orden
router.patch('/:id/status', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ error: 'Estado requerido' });
    }
    const order = await orderService.updateOrderStatus(parseInt(id), status);
    res.json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
