import { Router } from 'express';
import { ask } from '../controllers/chatController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.post('/ask', protect, ask);
export default router;
