import express, { Request, Response } from 'express';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

// POST /api/upload
router.post('/', upload.single('image'), (req: Request, res: Response) => {
    console.log('Upload request received');
    if (!req.file) {
        console.error('No file uploaded');
        return res.status(400).json({ message: 'No file uploaded' });
    }
    console.log('File uploaded:', req.file.filename);

    // Return relative path for frontend to consume directly
    // Files are saved to frontend's public/assets/images, so they are available at /assets/images/...
    const imageUrl = `/assets/images/${req.file.filename}`;

    return res.status(200).json({
        message: 'Image uploaded successfully',
        imageUrl,
    });
});

export default router;
