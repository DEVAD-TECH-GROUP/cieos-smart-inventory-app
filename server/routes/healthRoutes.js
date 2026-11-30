import express from "express";
import mongoose from "mongoose";

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart Inventory API is running",
    data: {
      server: "online",
      database:
        mongoose.connection.readyState === 1
          ? "connected"
          : "disconnected",
      environment: process.env.NODE_ENV
    }
  });
});

export default router;
