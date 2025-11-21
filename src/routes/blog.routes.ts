import express from 'express';
import {
    getAllBlogPosts,
    getBlogPost,
    createBlogPost,
    updateBlogPost,
    deleteBlogPost,
} from '../controllers/blog.controller';
import { authenticateUser, authorizePermissions } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', getAllBlogPosts);
router.get('/:id', getBlogPost);
router.post('/', authenticateUser, authorizePermissions('ADMIN'), createBlogPost);
router.put('/:id', authenticateUser, authorizePermissions('ADMIN'), updateBlogPost);
router.delete('/:id', authenticateUser, authorizePermissions('ADMIN'), deleteBlogPost);

export default router;
