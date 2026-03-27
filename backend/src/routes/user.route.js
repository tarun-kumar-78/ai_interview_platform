import express from 'express';
import authMiddleware from '../middleware/auth.middleware.js';
import { upload } from '../middleware/multer.middleware.js';
import { analyzeResumeController } from '../controllers/user.controller.js';
const router = express.Router()

router.post("/resume", authMiddleware, upload.single("resume"), analyzeResumeController);
export default router;