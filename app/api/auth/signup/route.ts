import { NextResponse } from 'next/server';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { PlanType } from '@prisma/client';
import { signJwt } from '@/lib/jwt';
import { sendMail } from '@/lib/mail';
import { cookies } from 'next/headers';
import { randomBytes } from 'crypto';

// Simple in-memory rate limiter (replace with Redis or similar in prod)
const signupAttempts: Record<string, { count: number; lastAttempt: number }> = {};
const RATE_LIMIT = 5; // max attempts
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    if (!signupAttempts[ip]) signupAttempts[ip] = { count: 0, lastAttempt: now };
    if (now - signupAttempts[ip].lastAttempt > WINDOW_MS) {
      signupAttempts[ip] = { count: 0, lastAttempt: now };
    }
    signupAttempts[ip].count++;
    signupAttempts[ip].lastAttempt = now;
    if (signupAttempts[ip].count > RATE_LIMIT) {
      // TODO: Replace with persistent store (e.g., Redis) in production
      return NextResponse.json({ error: 'Too many signup attempts. Please try again later.' }, { status: 429 });
    }

    // Zod validation
    const schema = z.object({
      name: z.string().min(2),
      email: z.string().email(),
      password: z.string().min(8),
    });
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.errors }, { status: 400 });
    }
    const { name, email, password } = parsed.data;

    if (!email || !password || !name) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 409 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const imageUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name,
    )}&background=0D8ABC&color=fff`;

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: hashedPassword,
        avatarUrl: imageUrl,
        oauthProvider: null,
        oauthId: null,
        emailVerified: true,
      },
    });

    // Add 3 free credits
    const creditData = await prisma.credit.create({
      data: {
        userId: newUser.id,
        amount: 3,
        planType: PlanType.EXPLORER,
        isActive: true,
      },
    });

    const token = signJwt({
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    // Set token in httpOnly cookie
    cookies().set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    // Remove sensitive info
    const { passwordHash, ...safeUser } = newUser;

    return NextResponse.json(
      {
        user: safeUser,
        token,
        credit: creditData,
      },
      { status: 201 },
    );
  } catch (err) {
    console.error('Signup error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
