import Document from "../models/Document.js";

// 1. UPLOAD NEW DOCUMENT FILE
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file object detected in the upload payload." });
    }

    // Capture uploaded file attributes processed by Multer
    const newDoc = new Document({
      title: req.body.title || req.file.originalname,
      fileName: req.file.filename,
      filePath: req.file.path.replace(/\\/g, "/"), // Enforce clean web url paths for cross-platform stability
      uploadedBy: req.user.id,
      fileSize: req.file.size,
      mimeType: req.file.mimetype
    });

    await newDoc.save();

    res.status(201).json({
      message: "Document indexed and saved successfully!",
      document: newDoc
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. FETCH DOCUMENTS FOR LOGGED-IN CLIENT
export const getMyDocuments = async (req, res) => {
  try {
    // Regular clients can only view files where uploadedBy matches their JWT sub-claim ID
    const docs = await Document.find({ uploadedBy: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(docs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};