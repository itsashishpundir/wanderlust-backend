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

export const getAllPackages = async (req: Request, res: Response) => {
    const { category, location } = req.query;
    const query: any = {};

    if (category) {
        query.category = category as string;
    }
    if (location) {
        query.location = { contains: location as string, mode: 'insensitive' };
    }

    const packages = await prisma.package.findMany({
        where: query,
    });
    res.status(200).json({ packages });
};

export const getPackage = async (req: Request, res: Response) => {
    const { id } = req.params;
    let pkg;
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    if (isUUID) {
        pkg = await prisma.package.findUnique({ where: { id } });
    } else {
        pkg = await prisma.package.findUnique({ where: { slug: id } });
    }

    if (!pkg) {
        return res.status(404).json({ message: 'Package not found' });
    }
    res.status(200).json({ package: pkg });
};

export const createPackage = async (req: Request, res: Response) => {
    try {
        const { title, location, price, days, description, category, rating, reviewsCount, itinerary } = req.body;

        let imagePath = req.body.image;
        if (req.file) {
            // Store the relative path that the frontend can access
            imagePath = `/assets/images/${req.file.filename}`;
        }

        // Parse itinerary if it's a string (sent via FormData)
        let parsedItinerary = itinerary;
        if (typeof itinerary === 'string') {
            try {
                parsedItinerary = JSON.parse(itinerary);
            } catch (e) {
                parsedItinerary = [itinerary];
            }
        }

        const slug = req.body.slug || slugify(title);

        const pkg = await prisma.package.create({
            data: {
                title,
                location,
                price: parseFloat(price),
                durationDays: parseInt(days),
                description,
                category,
                rating: rating ? parseFloat(rating) : 0,
                reviewsCount: reviewsCount ? parseInt(reviewsCount) : 0,
                itinerary: parsedItinerary || [],
                image: imagePath,
                slug
            }
        });
        res.status(201).json({ package: pkg });
    } catch (error) {
        console.error('Error creating package:', error);
        res.status(500).json({ message: 'Failed to create package', error });
    }
};

export const updatePackage = async (req: Request, res: Response) => {
    const { id } = req.params;
    const pkg = await prisma.package.update({ where: { id }, data: req.body });
    res.status(200).json({ package: pkg });
};

export const deletePackage = async (req: Request, res: Response) => {
    const { id } = req.params;
    await prisma.package.delete({ where: { id } });
    res.status(200).json({ message: 'Package deleted' });
};
