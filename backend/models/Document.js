import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    fileName: { type: String, required: true },
    filePath: { type: String, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    fileSize: { type: Number },
    mimeType: { type: String }
  },
  { timestamps: true }
);

const Document = mongoose.model("Document", documentSchema);
export default Document;