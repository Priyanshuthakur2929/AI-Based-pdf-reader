import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { HttpError } from '../utils/httpError.js';
import { env } from '../config/env.js';

export const UPLOAD_DIR = path.resolve(env.uploadDir);
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (_req, _file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(6).toString('hex')}.pdf`),
});

export const uploadPdf = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    file.mimetype === 'application/pdf' ? cb(null, true) : cb(new HttpError(400, 'Only PDF files are allowed')),
}).single('file');
