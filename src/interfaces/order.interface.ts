 // src/interfaces/order.interface.ts
import { Document, Types } from 'mongoose';

export interface IOrder extends Document {
  client: Types.ObjectId; // Referencia al usuario que creó el pedido
  truck?: Types.ObjectId; // Referencia al camión asignado 
  origin: Types.ObjectId; // Referencia a la ubicación de recogida
  destination: Types.ObjectId; // Referencia a la ubicación de entrega
  status: 'pending' | 'assigned' | 'in_transit' | 'delivered' | 'cancelled';
  weight: number; // Peso del pedido en kg
  deliveryDate: Date;
  estimatedArrival: Date;
  createdAt: Date;
  updatedAt: Date;
}
