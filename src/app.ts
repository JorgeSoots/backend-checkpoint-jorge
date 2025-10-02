 
 import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import connectDB from './config/db.config.ts';
import authRoutes from './routes/auth.routes.ts';
import userRoutes from './routes/user.routes.ts';
import truckRoutes from './routes/truck.routes.ts';
import locationRoutes from './routes/location.routes.ts';
import orderRoutes from './routes/order.routes.ts'

// --- 1. CONFIGURACIÓN INICIAL ---
const app = express();
const PORT = process.env.PORT || 5000;

// Conexión a la base de datos
connectDB(); 

// Middlewares esenciales
app.use(express.json()); // Permite a la API recibir JSON en el body

// --- 2. RUTAS ---

// Ruta de prueba
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ 
    message: 'API de Logística en funcionamiento. ¡Listo para el CRUD!',
    status: 'ok' 
  });
});
// Rutas de Autenticación
app.use('/api/auth', authRoutes);


app.use('/api/users', userRoutes);
app.use('/api/trucks', truckRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/orders', orderRoutes);




// --- 3. INICIO DEL SERVIDOR ---
app.listen(PORT, () => {
  console.log(`⚡️ Servidor corriendo en http://localhost:${PORT}`);
});
