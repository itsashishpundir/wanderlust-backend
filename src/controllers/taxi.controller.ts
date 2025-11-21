import { Request, Response } from 'express';
import prisma from '../prisma';

export const getAllTaxis = async (req: Request, res: Response) => {
    const { type } = req.query;
    const query: any = {};

    if (type) {
        query.type = { contains: type as string, mode: 'insensitive' };
    }

    const taxis = await prisma.taxi.findMany({
        where: query,
    });
    res.status(200).json({ taxis });
};

export const getTaxi = async (req: Request, res: Response) => {
    const { id } = req.params;
    const taxi = await prisma.taxi.findUnique({ where: { id } });
    if (!taxi) {
        return res.status(404).json({ message: 'Taxi not found' });
    }
    res.status(200).json({ taxi });
};

export const createTaxi = async (req: Request, res: Response) => {
    const taxi = await prisma.taxi.create({ data: req.body });
    res.status(201).json({ taxi });
};

export const updateTaxi = async (req: Request, res: Response) => {
    const { id } = req.params;
    const taxi = await prisma.taxi.update({ where: { id }, data: req.body });
    res.status(200).json({ taxi });
};

export const deleteTaxi = async (req: Request, res: Response) => {
    const { id } = req.params;
    await prisma.taxi.delete({ where: { id } });
    res.status(200).json({ message: 'Taxi deleted' });
};
