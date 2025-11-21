import express from 'express';
import { getAllPackages, getPackage, createPackage, updatePackage, deletePackage } from '../controllers/package.controller';
import { authenticateUser, authorizePermissions } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload';

const router = express.Router();

router.get('/', getAllPackages);
router.get('/:id', getPackage);
router.post('/', authenticateUser, authorizePermissions('ADMIN'), upload.single('image'), createPackage);
router.put('/:id', authenticateUser, authorizePermissions('ADMIN'), updatePackage);
router.delete('/:id', authenticateUser, authorizePermissions('ADMIN'), deletePackage);

export default router;
