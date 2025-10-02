 
// src/routes/truck.routes.ts
import { Router } from 'express';
import * as truckController from '../controllers/truck.controller.ts'; // Importamos todo como objeto
import { authMiddleware, roleMiddleware } from '../middlewares/auth.middleware.ts';

const router = Router();

// 1. Obtener todos (Lectura pública o para cualquier usuario autenticado)
router.get('/', authMiddleware, truckController.getAllTrucks);

// 2. Crear (Solo Administradores)
router.post('/', 
    authMiddleware, 
    roleMiddleware(['admin']), 
    truckController.createTruck
);

// 3. Actualizar (Solo Administradores)
router.put('/:id', 
    authMiddleware, 
    roleMiddleware(['admin']), 
    truckController.updateTruck
);

// 4. Eliminar (Solo Administradores)
router.delete('/:id', 
    authMiddleware, 
    roleMiddleware(['admin']), 
    truckController.deleteTruck
);

export default router;