import { Request, Response } from 'express';
import prisma from '../prisma';

export const getAllHomestays = async (req: Request, res: Response) => {
    const { location } = req.query;
    const query: any = {};

    if (location) {
        query.location = { contains: location as string, mode: 'insensitive' };
    }

    const homestays = await prisma.homestay.findMany({
        where: query,
    });
    res.status(200).json({ homestays });
};

export const getHomestay = async (req: Request, res: Response) => {
    const { id } = req.params;
    const homestay = await prisma.homestay.findUnique({ where: { id } });
    if (!homestay) {
        return res.status(404).json({ message: 'Homestay not found' });
    }
    res.status(200).json({ homestay });
};

export const createHomestay = async (req: Request, res: Response) => {
    const homestay = await prisma.homestay.create({ data: req.body });
    res.status(201).json({ homestay });
};

export const updateHomestay = async (req: Request, res: Response) => {
    const { id } = req.params;
    const homestay = await prisma.homestay.update({ where: { id }, data: req.body });
    res.status(200).json({ homestay });
};

export const deleteHomestay = async (req: Request, res: Response) => {
    const { id } = req.params;
    await prisma.homestay.delete({ where: { id } });
    res.status(200).json({ message: 'Homestay deleted' });
};
