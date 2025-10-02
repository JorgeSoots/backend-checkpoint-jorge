 
import { Schema, model } from 'mongoose';
import type { IUser } from '../interfaces/user.interface.ts';
import bcrypt from 'bcryptjs';

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'user', 'truck_driver'], default: 'user' },
}, {
  timestamps: true, // Agrega createdAt y updatedAt automáticamente
  versionKey: false,
});

// Middleware de Mongoose: Hashear la contraseña antes de guardar (pre-save)
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) { 
    return next();
  }
  const salt = await bcrypt.genSalt(10); // Genera un "salt" (protección)
  this.password = await bcrypt.hash(this.password!, salt); // Hashea y reemplaza el password
  next();
});

// Método para comparar contraseñas (uso en el login)
UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password!);
};

export default model<IUser>('User', UserSchema);