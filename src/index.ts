import { connectDB } from "configs/db";
import { Hono } from "hono";
import mongoose from "mongoose";

const app = new Hono();

await connectDB();
console.log('Database connection established!');

app.get("/health-check", (c) => {
  return c.json({ status: "Good" }, 200)
})

export default {
  port: 4000,
  fetch: app.fetch
}

const gracefullShutdown = async () => {
    await mongoose.disconnect();
    console.log("Mongoose connection closed.");
    process.exit(0);
}

process.on('SIGINT', gracefullShutdown);
process.on('SIGTERM', gracefullShutdown);