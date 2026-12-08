import fs from 'fs/promises';
import path from 'path';
import Pdf from '../models/Pdf.js';
import { UPLOAD_DIR } from '../middleware/upload.js';
import { ingestPdf } from '../services/ingestService.js';
import { deletePdfVectors } from '../services/vectorService.js';
import { HttpError } from '../utils/httpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const filePathOf = (pdf) => path.join(UPLOAD_DIR, pdf.fileName);

const findOwned = async (id, userId) => {
  const pdf = await Pdf.findOne({ _id: id, userId });
  if (!pdf) throw new HttpError(404, 'PDF not found');
  return pdf;
};

export const uploadPdfFile = asyncHandler(async (req, res) => {
  if (!req.file) throw new HttpError(400, 'No PDF uploaded');

  const pdf = await Pdf.create({
    userId: req.user._id,
    fileName: req.file.filename,
    originalName: req.file.originalname,
    fileSize: req.file.size,
  });

  try {
    await ingestPdf(pdf, req.file.path);
  } catch (err) {
    pdf.status = 'failed';
    pdf.error = err.message;
    await pdf.save();
    throw new HttpError(422, `Could not process PDF: ${err.message}`);
  }

  res.status(201).json({ pdf: await Pdf.findById(pdf._id) });
});

export const listPdfs = asyncHandler(async (req, res) => {
  const pdfs = await Pdf.find({ userId: req.user._id }).sort({ uploadDate: -1 });
  res.json({ pdfs });
});

export const streamPdf = asyncHandler(async (req, res) => {
  const pdf = await findOwned(req.params.id, req.user._id);
  res.type('application/pdf').sendFile(filePathOf(pdf));
});

export const deletePdf = asyncHandler(async (req, res) => {
  const pdf = await findOwned(req.params.id, req.user._id);
  await deletePdfVectors(pdf._id);
  await fs.unlink(filePathOf(pdf)).catch(() => {});
  await pdf.deleteOne();
  res.json({ message: 'Deleted' });
});
