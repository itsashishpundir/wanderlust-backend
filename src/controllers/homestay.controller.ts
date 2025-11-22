import { Request, Response } from 'express';
import prisma from '../prisma';

const slugify = (text: string) => {
    return text.toString().toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
};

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
    let homestay;
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    if (isUUID) {
        homestay = await prisma.homestay.findUnique({ where: { id } });
    } else {
        homestay = await prisma.homestay.findUnique({ where: { slug: id } });
    }

    if (!homestay) {
        return res.status(404).json({ message: 'Homestay not found' });
    }
    res.status(200).json({ homestay });
};

export const createHomestay = async (req: Request, res: Response) => {
    const { name } = req.body;
    const slug = req.body.slug || slugify(name);
    const homestay = await prisma.homestay.create({
        data: {
            ...req.body,
            slug
        }
    });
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
