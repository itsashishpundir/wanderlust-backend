import { Request, Response } from 'express';
import prisma from '../prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { AuthRequest } from '../middleware/auth.middleware';

import { sendEmail } from '../utils/email';

export const sendOtp = async (req: Request, res: Response) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    try {
        await prisma.otp.create({
            data: {
                email,
                otp,
                expiresAt
            }
        });

        await sendEmail(email, 'Your OTP for WanderLust', `Your OTP is ${otp}. It expires in 10 minutes.`);

        res.status(200).json({ message: 'OTP sent successfully' });
    } catch (error) {
        console.error('Error sending OTP:', error);
        res.status(500).json({ message: 'Failed to send OTP' });
    }
};

export const register = async (req: Request, res: Response) => {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ message: 'Please provide all values' });
    }

    // OTP verification removed for now
    /*
    const validOtp = await prisma.otp.findFirst({
        where: {
            email,
            otp,
            expiresAt: { gt: new Date() }
        }
    });

    if (!validOtp) {
        return res.status(400).json({ message: 'Invalid or expired OTP' });
    }
    */

    const userAlreadyExists = await prisma.user.findUnique({ where: { email } });
    if (userAlreadyExists) {
        return res.status(400).json({ message: 'Email already in use' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
        },
    });

    // Clean up OTPs for this email
    await prisma.otp.deleteMany({ where: { email } });

    const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET as string, {
        expiresIn: '30d',
    });

    res.status(201).json({ user: { name: user.name, email: user.email, role: user.role, avatar: user.avatar }, token });
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Please provide all values' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        return res.status(401).json({ message: 'Invalid Credentials' });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
        return res.status(401).json({ message: 'Invalid Credentials' });
    }

    const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET as string, {
        expiresIn: '30d',
    });

    res.status(200).json({ user: { name: user.name, email: user.email, role: user.role, avatar: user.avatar }, token });
};

export const getCurrentUser = async (req: AuthRequest, res: Response) => {
    const user = await prisma.user.findUnique({
        where: { id: req.user?.userId },
        select: { id: true, name: true, email: true, role: true, avatar: true },
    });
    res.status(200).json({ user });
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
    const { name, avatar } = req.body;
    const userId = req.user?.userId;

    try {
        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                name,
                avatar
            },
            select: { id: true, name: true, email: true, role: true, avatar: true }
        });
        res.status(200).json({ user: updatedUser, message: 'Profile updated successfully' });
    } catch (error) {
        console.error('Error updating profile:', error);
        res.status(500).json({ message: 'Failed to update profile' });
    }
};
