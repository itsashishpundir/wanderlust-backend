import express from 'express';
import {
    getAllHomestays,
    getHomestay,
    createHomestay,
    updateHomestay,
    deleteHomestay,
} from '../controllers/homestay.controller';
import { authenticateUser, authorizePermissions } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', getAllHomestays);
router.get('/:id', getHomestay);
router.post('/', authenticateUser, authorizePermissions('ADMIN'), createHomestay);
router.put('/:id', authenticateUser, authorizePermissions('ADMIN'), updateHomestay);
router.delete('/:id', authenticateUser, authorizePermissions('ADMIN'), deleteHomestay);

export default router;
