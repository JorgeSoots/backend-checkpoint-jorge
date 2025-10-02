 
import { type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/user.models.ts';
import type { ITokenPayload } from '../interfaces/user.interface.ts';

// generar el token JWT
const generateToken = (payload: ITokenPayload): string => {
  // Usamos la clave secreta de tu archivo .env
  const secret = process.env.JWT_SECRET!;
  return jwt.sign(payload, secret, { expiresIn: '1d' }); // Expira en 1 día
};

// [Ruta: POST /api/auth/register] Crea un nuevo usuario
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;

    // 1. Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'El correo ya está registrado.' });
    }

    // 2. Crear y guardar el nuevo usuario (el hash se hace en el middleware pre-save)
    const newUser = new User({ name, email, password, role });
    await newUser.save();

    // 3. Generar token
    const tokenPayload: ITokenPayload = { id: newUser._id.toString(), email: newUser.email, role: newUser.role };
    const token = generateToken(tokenPayload);

    res.status(201).json({ 
      message: 'Usuario registrado exitosamente',
      token,
      user: { name: newUser.name, email: newUser.email, role: newUser.role } 
    });

  } catch (error) {
    console.error('Error en register:', error);
    res.status(500).json({ message: 'Error del servidor durante el registro.' });
  }
};

// [Ruta: POST /api/auth/login] Inicia sesión y devuelve un token
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // 1. Buscar usuario
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Credenciales inválidas.' });
    }

    // 2. Comparar contraseña (usando el método que definimos en el modelo)
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Credenciales inválidas.' });
    }

    // 3. Generar token
    const tokenPayload: ITokenPayload = { id: user._id.toString(), email: user.email, role: user.role };
    const token = generateToken(tokenPayload);

    res.status(200).json({ 
      message: 'Inicio de sesión exitoso',
      token,
      user: { name: user.name, email: user.email, role: user.role }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ message: 'Error del servidor durante el inicio de sesión.' });
  }
};