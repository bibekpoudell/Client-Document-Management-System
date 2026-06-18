import express from "express";
import { createClient, getAllClients, toggleClientStatus } from "../controllers/clientController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Apply global protection layers across all management routes
router.use(protect);
router.use(adminOnly);

// Route: POST /api/clients (Create Client)
router.post("/", createClient);

// Route: GET /api/clients (List all registered clients)
router.get("/", getAllClients);

// Route: PATCH /api/clients/:id/status (Toggle activation lock)
router.patch("/:id/status", toggleClientStatus);

export default router;