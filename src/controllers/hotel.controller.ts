import { Request, Response } from 'express';
import prisma from '../prisma';

export const getAllHotels = async (req: Request, res: Response) => {
    const { location } = req.query;
    const query: any = {};

    if (location) {
        query.location = { contains: location as string, mode: 'insensitive' };
    }

    const hotels = await prisma.hotel.findMany({
        where: query,
    });
    res.status(200).json({ hotels });
};

export const getHotel = async (req: Request, res: Response) => {
    const { id } = req.params;
    const hotel = await prisma.hotel.findUnique({ where: { id } });
    if (!hotel) {
        return res.status(404).json({ message: 'Hotel not found' });
    }
    res.status(200).json({ hotel });
};

export const createHotel = async (req: Request, res: Response) => {
    const hotel = await prisma.hotel.create({ data: req.body });
    res.status(201).json({ hotel });
};

export const updateHotel = async (req: Request, res: Response) => {
    const { id } = req.params;
    const hotel = await prisma.hotel.update({ where: { id }, data: req.body });
    res.status(200).json({ hotel });
};

export const deleteHotel = async (req: Request, res: Response) => {
    const { id } = req.params;
    await prisma.hotel.delete({ where: { id } });
    res.status(200).json({ message: 'Hotel deleted' });
};
