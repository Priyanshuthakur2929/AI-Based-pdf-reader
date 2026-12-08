import multer from 'multer';
import { HttpError } from '../utils/httpError.js';

export const uploadPdf = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    file.mimetype === 'application/pdf' ? cb(null, true) : cb(new HttpError(400, 'Only PDF files are allowed')),
}).single('file');
