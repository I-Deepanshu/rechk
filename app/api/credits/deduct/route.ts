import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { cookies } from 'next/headers';
import { verifyJwt } from '@/lib/jwt';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    // Get user from JWT token
    const cookieStore = cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const payload = verifyJwt(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { amount, analysisData } = await req.json();
    const userId = payload.id;

    // Update credit
    const credit = await prisma.credit.findFirst({ where: { userId, isActive: true } });
    if (!credit || credit.amount < amount) {
      return NextResponse.json({ error: 'Insufficient credits' }, { status: 400 });
    }

    await prisma.credit.update({ where: { id: credit.id }, data: { amount: credit.amount - amount } });

    // Create analysis record
    if (analysisData) {
      await prisma.analysis.create({
        data: {
          userId,
          fileName: analysisData.fileName || 'Unknown',
          fileSize: 0,
          fileType: 'application/pdf',
          targetTier: 'Q1',
          hasZipFile: analysisData.hasDPI || false,
          creditsUsed: amount,
          status: 'processing',
        },
      });
    }

    return NextResponse.json({ success: true, remainingCredits: credit.amount - amount });
  } catch (err) {
    console.error('Error deducting credits:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
