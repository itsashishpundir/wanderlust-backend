import express from 'express';
import { register, login, getCurrentUser, sendOtp, updateProfile } from '../controllers/auth.controller';
import { authenticateUser } from '../middleware/auth.middleware';

const router = express.Router();

router.post('/register', register);
router.post('/send-otp', sendOtp);
router.post('/login', login);
router.get('/me', authenticateUser, getCurrentUser);
router.put('/profile', authenticateUser, updateProfile);

export default router;
