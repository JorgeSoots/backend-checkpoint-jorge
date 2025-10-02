// src/routes/order.routes.ts
import { Router } from 'express';
import * as orderController from '../controllers/order.controller.ts';
import { authMiddleware, roleMiddleware } from '../middlewares/auth.middleware.ts';

const router = Router();

// 1. Obtener pedidos (Filtrado por rol en el controlador)
router.get('/', authMiddleware, orderController.getOrders);

// 2. Crear pedido (Permitido para user, admin, truck_driver)
router.post('/', 
    authMiddleware, 
    roleMiddleware(['admin', 'user', 'truck_driver']), 
    orderController.createOrder
);

// 3. Asignar camión y cambiar estado a 'assigned' (Solo Administradores)
router.put('/:id/assign', 
    authMiddleware, 
    roleMiddleware(['admin']), 
    orderController.assignTruck
);



export default router;
