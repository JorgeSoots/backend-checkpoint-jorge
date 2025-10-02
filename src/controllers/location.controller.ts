 // src/controllers/location.controller.ts
import { type Request, type Response } from 'express';
import Location from '../models/location.model.ts';
import type { AuthRequest } from '../middlewares/auth.middleware.ts';

// [GET /api/locations] Obtener todas las ubicaciones
export const getAllLocations = async (req: Request, res: Response) => {
  try {
    const locations = await Location.find().select('-__v');
    res.status(200).json(locations);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las ubicaciones.' });
  }
};

// [POST /api/locations] Crear una nueva ubicación
// Requiere rol 'admin'
export const createLocation = async (req: AuthRequest, res: Response) => {
  try {
    const { name, address, city, state, zipCode } = req.body;
    
    if (!name || !address || !city || !state || !zipCode) {
        return res.status(400).json({ message: 'Faltan campos esenciales: nombre, dirección, ciudad, estado y código postal.' });
    }

    const newLocation = new Location({ name, address, city, state, zipCode });
    await newLocation.save();
    res.status(201).json({ message: 'Ubicación creada exitosamente', location: newLocation });

  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Ya existe una ubicación con este nombre.' });
    }
    res.status(500).json({ message: 'Error al crear la ubicación.', error: error.message });
  }
};

// [PUT /api/locations/:id] Actualizar una ubicación
// Requiere rol 'admin'
export const updateLocation = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const location = await Location.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

    if (!location) {
      return res.status(404).json({ message: 'Ubicación no encontrada.' });
    }

    res.status(200).json({ message: 'Ubicación actualizada exitosamente', location });
  } catch (error: any) {
    res.status(500).json({ message: 'Error al actualizar la ubicación.', error: error.message });
  }
};

// [DELETE /api/locations/:id] Eliminar una ubicación
// Requiere rol 'admin'
export const deleteLocation = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const location = await Location.findByIdAndDelete(id);

    if (!location) {
      return res.status(404).json({ message: 'Ubicación no encontrada.' });
    }

    res.status(200).json({ message: 'Ubicación eliminada exitosamente.' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error al eliminar la ubicación.', error: error.message });
  }
};
