import express from "express";
import { loginUser } from "../controllers/authController.js";

const router = express.Router();

// Route: POST /api/auth/login
router.post("/login", loginUser);

export default router;