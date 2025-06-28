import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';

export async function POST(req: Request) {
  try {
    const { planId, credits, amount } = await req.json();
    // TODO: Replace with real user/session extraction
    const userId = req.headers.get('x-user-id'); // placeholder
    if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: `Credit Pack (${credits} credits)`,
            },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
      metadata: {
        userId,
        credits,
        planId,
      },
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard?purchase=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/pricing?purchase=cancel`,
    });

    return NextResponse.json({ sessionUrl: session.url });
  } catch (err) {
    return NextResponse.json({ error: 'Stripe error' }, { status: 500 });
  }
}
