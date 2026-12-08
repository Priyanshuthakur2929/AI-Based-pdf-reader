import Pdf from '../models/Pdf.js';
import { ingestPdf } from '../services/ingestService.js';
import { deletePdfVectors } from '../services/vectorService.js';
import { deletePdfFile, openPdfFile, storePdfFile } from '../services/fileStorageService.js';
import { HttpError } from '../utils/httpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const findOwned = async (id, userId) => {
  const pdf = await Pdf.findOne({ _id: id, userId });
  if (!pdf) throw new HttpError(404, 'PDF not found');
  return pdf;
};

export const uploadPdfFile = asyncHandler(async (req, res) => {
  if (!req.file) throw new HttpError(400, 'No PDF uploaded');

  const fileId = await storePdfFile(req.file.buffer, req.file.originalname);
  let pdf;
  try {
    pdf = await Pdf.create({
      userId: req.user._id,
      fileName: fileId,
      originalName: req.file.originalname,
      fileSize: req.file.size,
    });
  } catch (error) {
    try {
      await deletePdfFile(fileId);
    } catch (cleanupError) {
      console.error('Failed to remove orphaned PDF upload', cleanupError);
    }
    throw error;
  }

  try {
    await ingestPdf(pdf, req.file.buffer);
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

export const streamPdf = asyncHandler(async (req, res, next) => {
  const pdf = await findOwned(req.params.id, req.user._id);
  res.type('application/pdf');
  const stream = openPdfFile(pdf.fileName);
  stream.once('error', (error) => {
    if (res.headersSent) res.destroy(error);
    else next(error);
  });
  stream.pipe(res);
});

export const deletePdf = asyncHandler(async (req, res) => {
  const pdf = await findOwned(req.params.id, req.user._id);
  await deletePdfVectors(pdf._id);
  await deletePdfFile(pdf.fileName);
  await pdf.deleteOne();
  res.json({ message: 'Deleted' });
});
