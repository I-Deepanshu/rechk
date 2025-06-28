import { NextResponse } from 'next/server';
import { PrismaClient, PlanType } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const secret = process.env.RAZORPAY_KEY_SECRET as string;
    const signature = req.headers.get('x-razorpay-signature');
    const rawBody = await req.text();
    const expectedSignature = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
    if (signature !== expectedSignature) {
      return new Response('Invalid signature', { status: 400 });
    }
    const event = JSON.parse(rawBody);
    if (event.event === 'payment.captured' || event.event === 'payment.authorized') {
      const payment = event.payload.payment.entity;
      const userId = payment.notes?.userId;
      const credits = parseInt(payment.notes?.credits || '0', 10);
      const planId = payment.notes?.planId || 'EXPLORER';
      const planType = planId === 'SCHOLAR' ? PlanType.SCHOLAR : planId === 'SCIENTIST' ? PlanType.SCIENTIST : PlanType.EXPLORER;
      if (userId && credits > 0) {
        let credit = await prisma.credit.findFirst({ where: { userId, isActive: true } });
        if (credit) {
          await prisma.credit.update({ where: { id: credit.id }, data: { amount: credit.amount + credits } });
        } else {
          await prisma.credit.create({ data: { userId, amount: credits, planType, isActive: true } });
        }
        await prisma.transaction.create({
          data: {
            userId,
            planType,
            amountPaid: payment.amount / 100,
            paymentId: payment.id,
            method: 'razorpay',
            status: 'success',
          },
        });
      }
    }
    return new Response('Webhook received', { status: 200 });
  } catch (err) {
    return new Response('Server error', { status: 500 });
  }
}
