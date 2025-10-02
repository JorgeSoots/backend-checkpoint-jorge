 // src/interfaces/location.interface.ts
import { Document } from 'mongoose';

export interface ILocation extends Document {
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  latitude?: number; // Opcional, para futura geolocalización
  longitude?: number; // Opcional, para futura geolocalización
  createdAt: Date;
  updatedAt: Date;
}
