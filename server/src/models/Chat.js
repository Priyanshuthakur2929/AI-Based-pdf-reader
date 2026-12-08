import mongoose from 'mongoose';

const sourceSchema = new mongoose.Schema(
  { pdfId: String, fileName: String, page: Number, paragraph: Number, snippet: String },
  { _id: false }
);

const messageSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ['user', 'assistant'], required: true },
    content: { type: String, required: true },
    sources: [sourceSchema],
  },
  { timestamps: true }
);

const chatSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    pdfIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Pdf' }],
    messages: [messageSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Chat', chatSchema);
