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
      return NextResponse.json({ transactions: [] });
    }

    const payload = verifyJwt(token);
    if (!payload) {
      return NextResponse.json({ transactions: [] });
    }

    const transactions = await prisma.transaction.findMany({
      where: { userId: payload.id },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ transactions });
  } catch (err) {
    console.error('Error fetching transactions:', err);
    return NextResponse.json({ transactions: [] });
  }
}
