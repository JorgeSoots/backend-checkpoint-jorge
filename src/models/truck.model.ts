 // src/models/truck.model.ts
import { Schema, model } from 'mongoose';
import type { ITruck } from '../interfaces/truck.interface.ts'; // Usamos .ts y type

const TruckSchema = new Schema<ITruck>({
  model: { type: String, required: true },
  capacity: { type: Number, required: true, min: 100 },
  plateNumber: { type: String, required: true, unique: true },
  status: { type: String, enum: ['available', 'in_service', 'maintenance'], default: 'available' },
  
  currentLocation: { type: String, required: false, default: null }, 
}, {
  timestamps: true,
  versionKey: false,
});

export default model<ITruck>('Truck', TruckSchema);
