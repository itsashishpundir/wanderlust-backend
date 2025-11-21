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

    // Construct full URL for the uploaded image
    const host = req.protocol + '://' + req.get('host');
    const imageUrl = `${host}/assets/images/${req.file.filename}`;

    return res.status(200).json({
        message: 'Image uploaded successfully',
        imageUrl,
    });
});

export default router;
