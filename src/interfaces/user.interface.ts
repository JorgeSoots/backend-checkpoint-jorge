 
import { Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string; // Es opcional en algunas operaciones
  role: 'admin' | 'user' | 'truck_driver'; // Roles definidos
  createdAt: Date;
  updatedAt: Date;
}

//  token JWT
export interface ITokenPayload {
  id: string;
  email: string;
  role: string;
}