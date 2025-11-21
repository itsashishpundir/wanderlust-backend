import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import packageRoutes from './routes/package.routes';
import hotelRoutes from './routes/hotel.routes';
import taxiRoutes from './routes/taxi.routes';
import bookingRoutes from './routes/booking.routes';
import homestayRoutes from './routes/homestay.routes';
import blogRoutes from './routes/blog.routes';
import uploadRoutes from './routes/upload.routes';
import path from 'path';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));
// Also serve from root public if running from src (dev mode)
app.use(express.static(path.join(process.cwd(), 'public')));

import settingsRoutes from './routes/settings.routes';

app.use('/api/auth', authRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/hotels', hotelRoutes);
app.use('/api/homestays', homestayRoutes);
app.use('/api/taxis', taxiRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/settings', settingsRoutes);

app.get('/', (req, res) => {
    res.send('Wanderlust Backend API is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
