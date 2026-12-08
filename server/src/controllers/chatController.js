import Chat from '../models/Chat.js';
import Pdf from '../models/Pdf.js';
import { askPdfs } from '../services/ragService.js';
import { HttpError } from '../utils/httpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const ask = asyncHandler(async (req, res) => {
  const { question, pdfIds, chatId } = req.body;
  if (!question?.trim()) throw new HttpError(400, 'Question is required');

  // Only search PDFs that belong to the user and are ready
  const query = { userId: req.user._id, status: 'ready' };
  if (Array.isArray(pdfIds) && pdfIds.length) query._id = { $in: pdfIds };
  const pdfs = await Pdf.find(query).select('_id');
  if (!pdfs.length) throw new HttpError(400, 'Upload and select at least one processed PDF first');
  const ids = pdfs.map((p) => p._id);

  let chat = chatId ? await Chat.findOne({ _id: chatId, userId: req.user._id }) : null;
  if (!chat) chat = new Chat({ userId: req.user._id });
  chat.pdfIds = ids;

  const history = chat.messages.slice(-6).map((m) => ({ role: m.role, content: m.content }));
  const { answer, sources } = await askPdfs({ question, userId: req.user._id, pdfIds: ids, history });

  chat.messages.push({ role: 'user', content: question });
  chat.messages.push({ role: 'assistant', content: answer, sources });
  await chat.save();

  res.json({ chatId: chat._id, answer, sources });
});
