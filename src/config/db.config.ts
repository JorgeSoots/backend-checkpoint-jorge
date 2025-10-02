import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Lee la URI de conexión de las variables de entorno
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error("MONGO_URI no está definido en las variables de entorno.");
    }

    const conn = await mongoose.connect(mongoURI);

    console.log(`✅ MongoDB Conectado: ${conn.connection.host}`);
  } catch (err) {
    // Asegura que el error es de tipo Error para imprimir el mensaje
    const error = err as Error;
    console.error(`❌ Error al conectar a MongoDB: ${error.message}`);

    // Finaliza la aplicación si la conexión falla
    process.exit(1); 
  }
};

export default connectDB; 
