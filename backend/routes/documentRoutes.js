import express from "express";
import { uploadDocument, getMyDocuments } from "../controllers/documentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Enforce global authorization checks across file paths
router.use(protect);

// Route: POST /api/documents/upload -> Handles single binary file key name 'file'
router.post("/upload", upload.single("file"), uploadDocument);

// Route: GET /api/documents -> Returns all custom documents owned by user instance
router.get("/", getMyDocuments);

// 🚨 THIS IS THE EXACT LINE SERVER.JS IS LOOKING FOR:
export default router;