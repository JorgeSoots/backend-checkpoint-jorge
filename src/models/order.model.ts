 
// src/models/order.model.ts
import { Schema, model, Types } from 'mongoose';
import type { IOrder } from '../interfaces/order.interface.ts';

const OrderSchema = new Schema<IOrder>({
  // Referencias a otros modelos
  client: { type: Types.ObjectId, ref: 'User', required: true },
  truck: { type: Types.ObjectId, ref: 'Truck', required: false },
  origin: { type: Types.ObjectId, ref: 'Location', required: true },
  destination: { type: Types.ObjectId, ref: 'Location', required: true },
  
  // Datos del pedido
  weight: { type: Number, required: true, min: 1 },
  deliveryDate: { type: Date, required: true },
  estimatedArrival: { type: Date, required: true },
  
  // Estado
  status: { 
    type: String, 
    enum: ['pending', 'assigned', 'in_transit', 'delivered', 'cancelled'], 
    default: 'pending' 
  },
}, {
  timestamps: true,
  versionKey: false,
});

export default model<IOrder>('Order', OrderSchema);