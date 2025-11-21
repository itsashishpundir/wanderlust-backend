import { Request, Response } from 'express';
import prisma from '../prisma';

export const getSettings = async (req: Request, res: Response) => {
    try {
        // We assume there's only one settings record, or we take the first one
        const settings = await prisma.siteSettings.findFirst();
        res.status(200).json(settings || {});
    } catch (error) {
        console.error('Error fetching settings:', error);
        res.status(500).json({ message: 'Failed to fetch settings' });
    }
};

export const updateSettings = async (req: Request, res: Response) => {
    const { logo, favicon, siteName } = req.body;

    try {
        // Check if settings exist
        const existingSettings = await prisma.siteSettings.findFirst();

        let settings;
        if (existingSettings) {
            settings = await prisma.siteSettings.update({
                where: { id: existingSettings.id },
                data: {
                    logo,
                    favicon,
                    siteName
                }
            });
        } else {
            settings = await prisma.siteSettings.create({
                data: {
                    logo,
                    favicon,
                    siteName
                }
            });
        }

        res.status(200).json({ settings, message: 'Settings updated successfully' });
    } catch (error) {
        console.error('Error updating settings:', error);
        res.status(500).json({ message: 'Failed to update settings' });
    }
};
