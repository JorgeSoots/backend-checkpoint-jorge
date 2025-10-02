 import { Router, type Response } from 'express';
import { authMiddleware, type AuthRequest, roleMiddleware } from '../middlewares/auth.middleware.ts';

const router = Router();

// [Ruta de ejemplo 1] Protegida SOLO por Autenticación (cualquier rol)
router.get('/profile', authMiddleware, (req: AuthRequest, res: Response) => {
    // En este punto, sabemos que el token es válido y req.user existe
    res.status(200).json({
        message: `Bienvenido a tu perfil, ${req.user!.email}.`,
        role: req.user!.role,
        data: req.user
    });
});

// [Ruta de ejemplo 2] Protegida y con RESTRICCIÓN DE ROL (Solo para 'admin')
router.get('/admin-dashboard', 
    authMiddleware, 
    roleMiddleware(['admin']), // <<-- Solo permite a los usuarios con rol 'admin'
    (req: AuthRequest, res: Response) => {
        res.status(200).json({
            message: 'Dashboard de Administración visible solo para Administradores.',
            user: req.user
        });
});

export default router;
