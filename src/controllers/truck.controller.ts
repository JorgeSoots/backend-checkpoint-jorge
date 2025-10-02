 // src/controllers/truck.controller.ts
import { type Request, type Response } from 'express';
import Truck from '../models/truck.model.ts';
import type { AuthRequest } from '../middlewares/auth.middleware.ts'; // Importamos la interfaz de la Request de Auth

// [GET /api/trucks] Obtener todos los camiones
export const getAllTrucks = async (req: Request, res: Response) => {
  try {
    const trucks = await Truck.find().select('-__v');
    res.status(200).json(trucks);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los camiones.' });
  }
};

// [POST /api/trucks] Crear un nuevo camión
// Requiere rol 'admin'
export const createTruck = async (req: AuthRequest, res: Response) => {
  try {
    const { model, capacity, plateNumber } = req.body;
    
    // Validar datos esenciales
    if (!model || !capacity || !plateNumber) {
        return res.status(400).json({ message: 'Faltan campos esenciales: modelo, capacidad y placa.' });
    }

    const newTruck = new Truck({ model, capacity, plateNumber });
    await newTruck.save();
    res.status(201).json({ message: 'Camión creado exitosamente', truck: newTruck });

  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Ya existe un camión con esta placa.' });
    }
    res.status(500).json({ message: 'Error al crear el camión.', error: error.message });
  }
};

// [PUT /api/trucks/:id] Actualizar un camión
// Requiere rol 'admin'
export const updateTruck = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const truck = await Truck.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

    if (!truck) {
      return res.status(404).json({ message: 'Camión no encontrado.' });
    }

    res.status(200).json({ message: 'Camión actualizado exitosamente', truck });
  } catch (error: any) {
    res.status(500).json({ message: 'Error al actualizar el camión.', error: error.message });
  }
};

// [DELETE /api/trucks/:id] Eliminar un camión
// Requiere rol 'admin'
export const deleteTruck = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const truck = await Truck.findByIdAndDelete(id);

    if (!truck) {
      return res.status(404).json({ message: 'Camión no encontrado.' });
    }

    res.status(200).json({ message: 'Camión eliminado exitosamente.' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error al eliminar el camión.', error: error.message });
  }
};
