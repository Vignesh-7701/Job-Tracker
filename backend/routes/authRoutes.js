import express from 'express';
import authController from '../controllers/authController.js';
import { loginIpLimiter, loginUserLimiter } from '../middleware/rateLimiter.js';
import upload from '../middleware/upload.js';
import authenticateToken from '../middleware/authMiddleware.js';

const router = express.Router();

// Upload Resume
router.post('/upload-resume', authenticateToken, upload.single('resume'), authController.uploadResume);

// Register
router.post('/register', authController.register);

// Login
router.post('/login', loginIpLimiter, loginUserLimiter, authController.login);

export default router;
