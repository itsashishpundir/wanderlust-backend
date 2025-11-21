import express from 'express';
import { getAllTaxis, getTaxi, createTaxi, updateTaxi, deleteTaxi } from '../controllers/taxi.controller';
import { authenticateUser, authorizePermissions } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', getAllTaxis);
router.get('/:id', getTaxi);
router.post('/', authenticateUser, authorizePermissions('ADMIN'), createTaxi);
router.put('/:id', authenticateUser, authorizePermissions('ADMIN'), updateTaxi);
router.delete('/:id', authenticateUser, authorizePermissions('ADMIN'), deleteTaxi);

export default router;
