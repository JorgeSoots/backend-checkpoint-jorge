 // src/interfaces/truck.interface.ts
import { Document } from 'mongoose';

export interface ITruck extends Document {
  model: string;
  capacity: number; // Capacidad en kg
  plateNumber: string; // Placa única
  status: 'available' | 'in_service' | 'maintenance';
  currentLocation?: string; // ID de la ubicación actual (opcional)
  createdAt: Date;
  updatedAt: Date;
}
