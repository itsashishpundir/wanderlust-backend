import express from 'express';
import { getSettings, updateSettings } from '../controllers/settings.controller';
import { authenticateUser, authorizeAdmin } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', getSettings);
router.put('/', authenticateUser, authorizeAdmin, updateSettings);

export default router;
