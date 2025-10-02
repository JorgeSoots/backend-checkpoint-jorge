 // src/routes/location.routes.ts
import { Router } from 'express';
import * as locationController from '../controllers/location.controller.ts';
import { authMiddleware, roleMiddleware } from '../middlewares/auth.middleware.ts';

const router = Router();

// 1. Obtener todas (Lectura para cualquier usuario autenticado)
router.get('/', authMiddleware, locationController.getAllLocations);

// 2. Crear (Solo Administradores)
router.post('/', 
    authMiddleware, 
    roleMiddleware(['admin']), 
    locationController.createLocation
);

// 3. Actualizar (Solo Administradores)
router.put('/:id', 
    authMiddleware, 
    roleMiddleware(['admin']), 
    locationController.updateLocation
);

// 4. Eliminar (Solo Administradores)
router.delete('/:id', 
    authMiddleware, 
    roleMiddleware(['admin']), 
    locationController.deleteLocation
);

export default router;
