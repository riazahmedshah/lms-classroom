import mongoose from "mongoose";

export async function connectDB(){
  try {
    await mongoose.connect(process.env.DB_URL!,{
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000,
      family: 4
    });
  } catch (error) {
    console.error(`Error: ${error instanceof Error ? error.message : error}`);
    process.exit(1);
  }
} 