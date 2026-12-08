import { Router } from 'express';
import { deletePdf, listPdfs, streamPdf, uploadPdfFile } from '../controllers/pdfController.js';
import { protect } from '../middleware/auth.js';
import { uploadPdf } from '../middleware/upload.js';

const router = Router();
router.use(protect);
router.route('/').get(listPdfs).post(uploadPdf, uploadPdfFile);
router.get('/:id/file', streamPdf);
router.delete('/:id', deletePdf);
export default router;
