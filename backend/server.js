import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import clientRoutes from "./routes/clientRoutes.js";
import documentRoutes from "./routes/documentRoutes.js"; // 👈 1. Import Document Routes

dotenv.config();

const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());

// Expose 'uploads' directory route globally to download files cleanly via web views later
app.use("/uploads", express.static("uploads"));

// Route Mounts
app.use("/api/auth", authRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/documents", documentRoutes); // 👈 2. Mount Document Router

// Base Connection Verification Route
app.get("/", (req, res) => {
  res.send("Client Document Management System API running perfectly.");
});

// Database Connection & Server Initialization
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("🚀 Connected straight to MongoDB Atlas Production Shards!");
    app.listen(PORT, () => console.log(`💻 Server running smoothly on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Critical Database Connection Refusal:", err.message);
  });