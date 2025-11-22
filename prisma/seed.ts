import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    // Create Admin User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin@123', salt);

    const admin = await prisma.user.upsert({
        where: { email: 'admin@wanderlust.com' },
        update: {},
        create: {
            email: 'admin@wanderlust.com',
            name: 'Admin User',
            password: hashedPassword,
            role: Role.ADMIN,
        },
    });

    console.log({ admin });

    // Seed Packages
    const packages = [
        {
            title: 'Bali Bliss',
            location: 'Bali, Indonesia',
            price: 1200,
            durationDays: 7,
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
            description: 'Experience the tropical paradise of Bali with our 7-day all-inclusive package.',
            category: 'Beach',
            rating: 4.8,
            reviewsCount: 120,
            itinerary: ['Day 1: Arrival', 'Day 2: Beach Day', 'Day 3: Temple Tour', 'Day 4: Ubud', 'Day 5: Free Time', 'Day 6: Sunset Dinner', 'Day 7: Departure'],
        },
        {
            title: 'Swiss Alps Adventure',
            location: 'Interlaken, Switzerland',
            price: 2500,
            durationDays: 5,
            image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7',
            description: 'Explore the breathtaking Swiss Alps with guided hiking and skiing tours.',
            category: 'Adventure',
            rating: 4.9,
            reviewsCount: 85,
            itinerary: ['Day 1: Arrival', 'Day 2: Hiking', 'Day 3: Skiing', 'Day 4: Village Tour', 'Day 5: Departure'],
        },
    ];

    for (const pkg of packages) {
        await prisma.package.create({ data: pkg });
    }

    // Seed Hotels
    const hotels = [
        {
            name: 'Grand Hyatt Bali',
            location: 'Bali, Indonesia',
            pricePerNight: 250,
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
            amenities: ['Pool', 'Spa', 'Gym', 'WiFi'],
            description: 'Luxury beachfront resort in Nusa Dua.',
        },
        {
            name: 'Hotel Victoria',
            location: 'Interlaken, Switzerland',
            pricePerNight: 400,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
            amenities: ['Mountain View', 'Restaurant', 'Bar', 'WiFi'],
            description: 'Historic hotel with stunning views of the Jungfrau.',
        },
    ];

    for (const hotel of hotels) {
        await prisma.hotel.create({ data: hotel });
    }

    // Seed Taxis
    const taxis = [
        {
            name: 'Bali Blue Bird',
            type: 'Sedan',
            pricePerKm: 0.5,
            baseFare: 2.0,
            capacity: 4,
            image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2',
            features: ['AC', 'English Speaking Driver'],
        },
        {
            name: 'Swiss Transfer',
            type: 'Van',
            pricePerKm: 1.5,
            baseFare: 10.0,
            capacity: 7,
            image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f',
            features: ['Luxury', 'WiFi', 'Ski Rack'],
        },
    ];

    for (const taxi of taxis) {
        await prisma.taxi.create({ data: taxi });
    }

    console.log('Seeding completed.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
