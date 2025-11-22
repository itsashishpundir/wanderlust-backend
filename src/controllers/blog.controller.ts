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

export const getAllBlogPosts = async (req: Request, res: Response) => {
    const { category } = req.query;
    const query: any = {};

    if (category) {
        query.category = { contains: category as string, mode: 'insensitive' };
    }

    const blogs = await prisma.blogPost.findMany({
        where: query,
        orderBy: { createdAt: 'desc' }
    });
    res.status(200).json({ blogs });
};

export const getBlogPost = async (req: Request, res: Response) => {
    const { id } = req.params;
    let blogPost;
    const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    if (isUUID) {
        blogPost = await prisma.blogPost.findUnique({ where: { id } });
    } else {
        blogPost = await prisma.blogPost.findUnique({ where: { slug: id } });
    }

    if (!blogPost) {
        return res.status(404).json({ message: 'Blog post not found' });
    }
    res.status(200).json({ blogPost });
};

export const createBlogPost = async (req: Request, res: Response) => {
    const { title, excerpt, content, author, category, image } = req.body;

    const slug = req.body.slug || slugify(title);

    const blogPost = await prisma.blogPost.create({
        data: {
            title,
            excerpt,
            content,
            author,
            category,
            slug,
            image: image || null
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
