import mongoose from 'mongoose';

const pdfSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  fileName: { type: String, required: true },
  originalName: { type: String, required: true },
  fileSize: { type: Number, required: true },
  uploadDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['processing', 'ready', 'failed'], default: 'processing' },
  error: String,
  pageCount: Number,
  chunkCount: { type: Number, default: 0 },
  // Extracted content, kept out of normal queries
  pages: { type: [{ page: Number, text: String }], select: false },
});

export default mongoose.model('Pdf', pdfSchema);
