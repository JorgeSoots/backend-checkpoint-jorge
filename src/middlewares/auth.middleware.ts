 
import { type Request, type Response, type NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import type { ITokenPayload } from '../interfaces/user.interface.ts'; // Usamos la extensión .ts que ya funciona


// Interfaz para la Request con la data del usuario inyectada
export interface AuthRequest extends Request {
    user?: ITokenPayload;
}


export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  // 1. Obtener el token del encabezado (Header)
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'Acceso denegado. No hay token proporcionado.' });
  }

  try {
    // 2. Verificar el token
    const secret = process.env.JWT_SECRET!;
    // Verificar y decodificar el payload del token
    const payload = jwt.verify(token, secret) as ITokenPayload;

    // 3. Inyectar el usuario en la request (para usarlo en los controladores)
    req.user = payload;

    next(); // Continuar con el siguiente middleware/controlador

  } catch (error) {
    // Si la verificación falla (token expirado o inválido)
    res.status(401).json({ message: 'Token inválido o expirado.' });
  }
};

// Esta función es un *closure* que acepta los roles permitidos
export const roleMiddleware = (roles: Array<'admin' | 'user' | 'truck_driver'>) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    
    // El 'authMiddleware' ya inyectó el objeto req.user
    const userRole = req.user?.role; 

    if (!userRole) {
      // Esto no debería pasar si el authMiddleware se ejecuta primero
      return res.status(500).json({ message: 'Error interno: Rol de usuario no encontrado.' });
    }

    // 1. Verificar si el rol del usuario está incluido en los roles permitidos
    if (roles.includes(userRole as any)) {
      next(); // El rol es correcto, continuar
    } else {
      // 2. Acceso denegado
      res.status(403).json({ 
        message: `Acceso prohibido. Requiere uno de los siguientes roles: ${roles.join(', ')}. Su rol actual es ${userRole}.` 
      });
    }
  };
};