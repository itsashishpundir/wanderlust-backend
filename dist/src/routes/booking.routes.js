"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const booking_controller_1 = require("../controllers/booking.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.post('/', auth_middleware_1.authenticateUser, booking_controller_1.createBooking);
router.get('/my-bookings', auth_middleware_1.authenticateUser, booking_controller_1.getMyBookings);
router.get('/admin/all', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), booking_controller_1.getAllBookings);
router.patch('/:id/status', auth_middleware_1.authenticateUser, (0, auth_middleware_1.authorizePermissions)('ADMIN'), booking_controller_1.updateBookingStatus);
exports.default = router;
