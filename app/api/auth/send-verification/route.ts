import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { sendMail } from '@/lib/mail';
import { z } from 'zod';
import { randomBytes } from 'crypto';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const schema = z.object({ email: z.string().email() });
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.errors }, { status: 400 });
    }
    const { email } = parsed.data;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    const token = randomBytes(32).toString('hex');
    const expires = new Date(Date.now() + 1000 * 60 * 60); // 1 hour
    await prisma.user.update({
      where: { email },
      data: {
        emailVerificationToken: token,
        emailVerificationTokenExpires: expires,
      },
    });
    const verifyUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/verify-email?token=${token}`;
    await sendMail({
      to: email,
      subject: 'Verify your email',
      html: `<p>Click <a href="${verifyUrl}">here</a> to verify your email. This link expires in 1 hour.</p>`
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    // TODO: Replace with production logging
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
