import { NextResponse } from 'next/server';
import { PrismaClient, PlanType } from '@prisma/client';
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

    const { amount, creditsToAdd, gateway, transactionId } = await req.json();
    const userId = payload.id;

    // Update or create credit
    let credit = await prisma.credit.findFirst({ where: { userId, isActive: true } });
    if (credit) {
      credit = await prisma.credit.update({ where: { id: credit.id }, data: { amount: credit.amount + creditsToAdd } });
    } else {
      credit = await prisma.credit.create({ data: { userId, amount: creditsToAdd, planType: PlanType.EXPLORER, isActive: true } });
    }

    // Create transaction
    await prisma.transaction.create({
      data: {
        userId,
        planType: PlanType.EXPLORER,
        amountPaid: amount,
        paymentId: transactionId,
        method: gateway,
        status: 'success'
      }
    });

    return NextResponse.json({ success: true, credits: credit.amount });
  } catch (err) {
    console.error('Error adding credits:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
