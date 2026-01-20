import { NextResponse } from 'next/server';
import { getRazorpay } from '@/lib/razorpay';

export async function POST(req: Request) {
  try {
    const { amount, currency = 'INR', receipt } = await req.json();
    if (!amount) return NextResponse.json({ error: 'Amount required' }, { status: 400 });

    const razorpay = getRazorpay();
    const options = {
      amount: Math.round(amount * 100), // Razorpay expects paise
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);
    return NextResponse.json({ order });
  } catch (err) {
    console.error('Razorpay error:', err);
    return NextResponse.json({
      error: 'Payment initialization failed',
      details: err instanceof Error ? err.message : 'Unknown error'
    }, { status: 500 });
  }
}
