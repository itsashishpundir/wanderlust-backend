import { Request, Response } from 'express';
import prisma from '../prisma';
import { AuthRequest } from '../middleware/auth.middleware';
import { ServiceType, BookingStatus, PaymentStatus } from '@prisma/client';

export const createBooking = async (req: AuthRequest, res: Response) => {
    const { serviceType, serviceId, date, amount } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    // Fetch service details to snapshot the name
    let serviceName = '';
    if (serviceType === ServiceType.PACKAGE) {
        const pkg = await prisma.package.findUnique({ where: { id: serviceId } });
        if (!pkg) return res.status(404).json({ message: 'Package not found' });
        serviceName = pkg.title;
    } else if (serviceType === ServiceType.HOTEL) {
        const hotel = await prisma.hotel.findUnique({ where: { id: serviceId } });
        if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
        serviceName = hotel.name;
    } else if (serviceType === ServiceType.TAXI) {
        const taxi = await prisma.taxi.findUnique({ where: { id: serviceId } });
        if (!taxi) return res.status(404).json({ message: 'Taxi not found' });
        serviceName = taxi.name;
    } else {
        return res.status(400).json({ message: 'Invalid service type' });
    }

    const booking = await prisma.booking.create({
        data: {
            userId,
            serviceType,
            serviceId,
            serviceName,
            date: new Date(date),
            amount,
            details: req.body.details,
            status: BookingStatus.PENDING,
            paymentStatus: PaymentStatus.UNPAID,
        },
    });

    res.status(201).json({ booking });
};

export const getMyBookings = async (req: AuthRequest, res: Response) => {
    const userId = req.user?.userId;
    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const bookings = await prisma.booking.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({ bookings });
};

export const getAllBookings = async (req: Request, res: Response) => {
    const bookings = await prisma.booking.findMany({
        include: { user: { select: { name: true, email: true } } },
        orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ bookings });
};

export const updateBookingStatus = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!Object.values(BookingStatus).includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }

    const booking = await prisma.booking.update({
        where: { id },
        data: { status },
    });

    res.status(200).json({ booking });
};
