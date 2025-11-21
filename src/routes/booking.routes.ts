import express from 'express';
import { createBooking, getMyBookings, getAllBookings, updateBookingStatus } from '../controllers/booking.controller';
import { authenticateUser, authorizePermissions } from '../middleware/auth.middleware';

const router = express.Router();

router.post('/', authenticateUser, createBooking);
router.get('/my-bookings', authenticateUser, getMyBookings);
router.get('/admin/all', authenticateUser, authorizePermissions('ADMIN'), getAllBookings);
router.patch('/:id/status', authenticateUser, authorizePermissions('ADMIN'), updateBookingStatus);

export default router;
