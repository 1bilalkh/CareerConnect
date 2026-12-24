
import mongoose from "mongoose";

export async function connectDB() {
  try {
    // Get MongoDB connection string
    const MONGODB_URI = process.env.MONGODB_URI;

    // Validate connection string
    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI is missing in .env.local");
    }

    // Check existing connection
    if (mongoose.connection.readyState === 1) {
      console.log("MongoDB already connected");
      return mongoose.connection;
    }

    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);

    console.log("MongoDB connected successfully!");

    return mongoose.connection;

  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}
