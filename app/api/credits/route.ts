import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { cookies } from 'next/headers';
import { verifyJwt } from '@/lib/jwt';

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    // Get user from JWT token
    const cookieStore = cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) {
      return NextResponse.json({ credits: 0 });
    }

    const payload = verifyJwt(token);
    if (!payload) {
      return NextResponse.json({ credits: 0 });
    }

    const credit = await prisma.credit.findFirst({ where: { userId: payload.id, isActive: true } });
    return NextResponse.json({ credits: credit?.amount || 0 });
  } catch (err) {
    console.error('Error fetching credits:', err);
    return NextResponse.json({ credits: 0 });
  }
}
