import express from 'express';
import { getAllHotels, getHotel, createHotel, updateHotel, deleteHotel } from '../controllers/hotel.controller';
import { authenticateUser, authorizePermissions } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', getAllHotels);
router.get('/:id', getHotel);
router.post('/', authenticateUser, authorizePermissions('ADMIN'), createHotel);
router.put('/:id', authenticateUser, authorizePermissions('ADMIN'), updateHotel);
router.delete('/:id', authenticateUser, authorizePermissions('ADMIN'), deleteHotel);

export default router;
