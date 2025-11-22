import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const email = 'admin@wanderlust.com';
    const password = 'admin@123';

    console.log(`Resetting password for ${email}...`);

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.upsert({
        where: { email },
        update: {
            password: hashedPassword,
            role: Role.ADMIN,
        },
        create: {
            email,
            name: 'Admin User',
            password: hashedPassword,
            role: Role.ADMIN,
        },
    });

    console.log('Admin user updated successfully:');
    console.log({
        id: user.id,
        email: user.email,
        role: user.role,
        passwordHash: user.password.substring(0, 20) + '...'
    });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
