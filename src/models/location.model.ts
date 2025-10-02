 // src/models/location.model.ts
import { Schema, model } from 'mongoose';
import type { ILocation } from '../interfaces/location.interface.ts'; // Usamos .ts y type

const LocationSchema = new Schema<ILocation>({
  name: { type: String, required: true, unique: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  latitude: { type: Number, required: false },
  longitude: { type: Number, required: false },
}, {
  timestamps: true,
  versionKey: false,
});

export default model<ILocation>('Location', LocationSchema);
