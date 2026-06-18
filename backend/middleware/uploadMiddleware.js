import multer from "multer";
import path from "path";
import fs from "fs";

// Configure Disk Engine Layout Properties
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // 1. Extract the authenticated client's database id appended by your protect middleware
    const clientId = req.user.id;
    
    // 2. Define the exact path directory for this specific client
    const uploadPath = path.join("uploads", `client_${clientId}`);

    // 3. If the folder workspace does not exist yet, create it recursively
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // 4. Sanitize the string format and prepend a unique timestamp token
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const cleanExt = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, cleanExt).replace(/\s+/g, "_");

    cb(null, `${baseName}-${uniqueSuffix}${cleanExt}`);
  }
});

// Initialize Multer Engine with Size Restraints (e.g., Max 10MB limit per file payload)
export const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } 
});