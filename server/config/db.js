import mongoose from 'mongoose';

/**
 * Connects to MongoDB with short timeout. Disables buffering so operations
 * fall back gracefully to memory store instantly if local MongoDB is stopped.
 */
const connectDB = async () => {
  mongoose.set('bufferCommands', false);
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/task-manager-pro';
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`MongoDB not running locally (${error.message}). Active fallback store ready.`);
  }
};

export default connectDB;
