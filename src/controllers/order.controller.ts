 // src/controllers/order.controller.ts
import { type Request, type Response } from 'express';
import Order from '../models/order.model.ts';
import Truck from '../models/truck.model.ts';
import type { AuthRequest } from '../middlewares/auth.middleware.ts';
import type { IOrder } from '../interfaces/order.interface.ts';
import { Types } from 'mongoose';

// [POST /api/orders] Crear un nuevo pedido
// Requiere rol 'user' o 'admin'
export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    // El cliente es el usuario autenticado
    const client = req.user!.id; 
    const { origin, destination, weight, deliveryDate, estimatedArrival } = req.body;

    if (!origin || !destination || !weight || !deliveryDate || !estimatedArrival) {
        return res.status(400).json({ message: 'Faltan campos esenciales del pedido.' });
    }

    const newOrder = new Order({ 
        client, 
        origin, 
        destination, 
        weight, 
        deliveryDate, 
        estimatedArrival 
    });

    await newOrder.save();
    res.status(201).json({ message: 'Pedido creado exitosamente', order: newOrder });

  } catch (error: any) {
    res.status(500).json({ message: 'Error al crear el pedido.', error: error.message });
  }
};

// [GET /api/orders] Obtener todos los pedidos (Solo Admin) o solo los propios (User/Driver)
export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const userRole = req.user!.role;
    const userId = req.user!.id;
    let query: any = {};

    // 1. Lógica de filtrado por rol (RBAC en el controlador)
    if (userRole === 'user') {
        // Un usuario normal solo ve sus propios pedidos
        query.client = userId; 
    } else if (userRole === 'truck_driver') {
        // Un conductor solo ve pedidos asignados a su camión
        const truck = await Truck.findOne({ 'currentLocation': userId }); // Asumiendo que el driver tiene un camión asignado (lógica simple)
        if (truck) {
            query.truck = truck._id;
        } else {
            return res.status(200).json({ message: 'No hay pedidos asignados a su camión.', orders: [] });
        }
    } 
    // Si es 'admin', la query es vacía, ve todo

    // 2. Ejecutar la búsqueda con 'populate' para mostrar los datos relacionados
    const orders = await Order.find(query)
      .populate('client', 'name email') // Mostrar nombre y email del cliente
      .populate('truck', 'plateNumber model') // Mostrar placa y modelo del camión
      .populate('origin', 'name address') // Mostrar nombre y dirección de origen
      .populate('destination', 'name address') // Mostrar nombre y dirección de destino
      .select('-__v');

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los pedidos.' });
  }
};


// [PUT /api/orders/:id/assign] Lógica de asignación de camión y cambio de estado
// Requiere rol 'admin'
export const assignTruck = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { truckId } = req.body; // El ID del camión a asignar
        
        // 1. Verificar el pedido y el camión
        const order = await Order.findById(id);
        if (!order) return res.status(404).json({ message: 'Pedido no encontrado.' });
        if (order.status !== 'pending') return res.status(400).json({ message: `Solo se pueden asignar camiones a pedidos pendientes. Estado actual: ${order.status}` });

        const truck = await Truck.findById(truckId);
        if (!truck) return res.status(404).json({ message: 'Camión no encontrado.' });
        if (truck.status !== 'available') return res.status(400).json({ message: 'El camión no está disponible para asignación.' });

        // 2. Actualizar el pedido y el camión
        order.truck = new Types.ObjectId(truckId);
        order.status = 'assigned';
        await order.save();
        
        // Opcional: Cambiar el estado del camión a 'in_service'
        truck.status = 'in_service';
        await truck.save();

        res.status(200).json({ message: 'Camión asignado y pedido actualizado a "assigned"', order });

    } catch (error: any) {
        res.status(500).json({ message: 'Error en la asignación del camión.', error: error.message });
    }
};
