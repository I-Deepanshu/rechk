import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { signJwt } from '@/lib/jwt';
import { cookies } from 'next/headers';
import { z } from 'zod';

const prisma = new PrismaClient();

// Simple in-memory rate limiter (replace with Redis or similar in prod)
const loginAttempts: Record<string, { count: number; lastAttempt: number }> = {};
const RATE_LIMIT = 5; // max attempts
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    if (!loginAttempts[ip]) loginAttempts[ip] = { count: 0, lastAttempt: now };
    if (now - loginAttempts[ip].lastAttempt > WINDOW_MS) {
      loginAttempts[ip] = { count: 0, lastAttempt: now };
    }
    loginAttempts[ip].count++;
    loginAttempts[ip].lastAttempt = now;
    if (loginAttempts[ip].count > RATE_LIMIT) {
      // TODO: Replace with persistent store (e.g., Redis) in production
      return NextResponse.json({ error: 'Too many login attempts. Please try again later.' }, { status: 429 });
    }

    // Zod validation
    const schema = z.object({
      email: z.string().email(),
      password: z.string().min(8),
    });
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.errors }, { status: 400 });
    }
    const { email, password } = parsed.data;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password required' },
        { status: 400 },
      );
    }

    // Include user's credits
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        Credit: {
          where: { isActive: true },
        },
      },
    });

    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 },
      );
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 },
      );
    }

    const token = signJwt({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    // Store token securely in cookie
    cookies().set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    // Remove passwordHash before sending to frontend
    const { passwordHash, ...safeUser } = user;

    return NextResponse.json(
      {
        user: safeUser,
        token,
      },
      { status: 200 },
    );
  } catch (err) {
    console.error('Login error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
