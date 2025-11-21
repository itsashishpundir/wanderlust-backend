"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBookingStatus = exports.getAllBookings = exports.getMyBookings = exports.createBooking = void 0;
const prisma_1 = __importDefault(require("../prisma"));
const client_1 = require("@prisma/client");
const createBooking = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { serviceType, serviceId, date, amount } = req.body;
    const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    // Fetch service details to snapshot the name
    let serviceName = '';
    if (serviceType === client_1.ServiceType.PACKAGE) {
        const pkg = yield prisma_1.default.package.findUnique({ where: { id: serviceId } });
        if (!pkg)
            return res.status(404).json({ message: 'Package not found' });
        serviceName = pkg.title;
    }
    else if (serviceType === client_1.ServiceType.HOTEL) {
        const hotel = yield prisma_1.default.hotel.findUnique({ where: { id: serviceId } });
        if (!hotel)
            return res.status(404).json({ message: 'Hotel not found' });
        serviceName = hotel.name;
    }
    else if (serviceType === client_1.ServiceType.TAXI) {
        const taxi = yield prisma_1.default.taxi.findUnique({ where: { id: serviceId } });
        if (!taxi)
            return res.status(404).json({ message: 'Taxi not found' });
        serviceName = taxi.name;
    }
    else {
        return res.status(400).json({ message: 'Invalid service type' });
    }
    const booking = yield prisma_1.default.booking.create({
        data: {
            userId,
            serviceType,
            serviceId,
            serviceName,
            date: new Date(date),
            amount,
            status: client_1.BookingStatus.PENDING,
            paymentStatus: client_1.PaymentStatus.UNPAID,
        },
    });
    res.status(201).json({ booking });
});
exports.createBooking = createBooking;
const getMyBookings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    const bookings = yield prisma_1.default.booking.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ bookings });
});
exports.getMyBookings = getMyBookings;
const getAllBookings = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const bookings = yield prisma_1.default.booking.findMany({
        include: { user: { select: { name: true, email: true } } },
        orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ bookings });
});
exports.getAllBookings = getAllBookings;
const updateBookingStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { status } = req.body;
    if (!Object.values(client_1.BookingStatus).includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }
    const booking = yield prisma_1.default.booking.update({
        where: { id },
        data: { status },
    });
    res.status(200).json({ booking });
});
exports.updateBookingStatus = updateBookingStatus;
