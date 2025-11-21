import { Request, Response } from 'express';
import prisma from '../prisma';

export const getAllBlogPosts = async (req: Request, res: Response) => {
    const { category } = req.query;
    const query: any = {};

    if (category) {
        query.category = { contains: category as string, mode: 'insensitive' };
    }

    const blogPosts = await prisma.blogPost.findMany({
        where: query,
        orderBy: { createdAt: 'desc' }
    });
    res.status(200).json({ blogPosts });
};

export const getBlogPost = async (req: Request, res: Response) => {
    const { id } = req.params;
    const blogPost = await prisma.blogPost.findUnique({ where: { id } });
    if (!blogPost) {
        return res.status(404).json({ message: 'Blog post not found' });
    }
    res.status(200).json({ blogPost });
};

export const createBlogPost = async (req: Request, res: Response) => {
    const { title, excerpt, content, author, category, image } = req.body;

    // If image is not provided, it will be null/undefined, which is allowed by the schema.
    // The frontend should handle displaying alt text or a placeholder if image is missing.
    // However, the user request says "if doesn't have image then show alt text blog also".
    // This implies the frontend logic, but we can ensure the backend handles the optional field correctly.

    const blogPost = await prisma.blogPost.create({
        data: {
            title,
            excerpt,
            content,
            author,
            category,
            image: image || null // Ensure it's null if empty string or undefined
        }
    });
    res.status(201).json({ blogPost });
};

export const updateBlogPost = async (req: Request, res: Response) => {
    const { id } = req.params;
    const blogPost = await prisma.blogPost.update({ where: { id }, data: req.body });
    res.status(200).json({ blogPost });
};

export const deleteBlogPost = async (req: Request, res: Response) => {
    const { id } = req.params;
    await prisma.blogPost.delete({ where: { id } });
    res.status(200).json({ message: 'Blog post deleted' });
};
