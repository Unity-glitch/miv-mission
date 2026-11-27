import type { VercelRequest, VercelResponse } from '@vercel/node';
import Stripe from 'stripe';

const allowedCurrencies = ['NGN', 'USD', 'GBP', 'EUR'];
const allowedFrequencies = ['one-off', 'weekly', 'monthly', 'annually'];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    return res.status(500).json({
      message: 'Stripe secret key is not configured.',
    });
  }

  try {
    const stripe = new Stripe(secretKey);

    const {
      missionFieldId,
      missionFieldName,
      amount,
      currency,
      frequency,
      donorName,
      donorEmail,
      donorPhone,
    } = req.body;

    if (
      !missionFieldId ||
      !missionFieldName ||
      !donorName ||
      !donorEmail ||
      !donorPhone ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ||
      !allowedCurrencies.includes(currency) ||
      !allowedFrequencies.includes(frequency)
    ) {
      return res.status(400).json({
        message: 'Invalid donation details.',
      });
    }

    const appUrl = process.env.APP_URL;

    if (!appUrl) {
      return res.status(500).json({
        message: 'Application URL is not configured.',
      });
    }

    const recurringIntervals: Record<string, 'week' | 'month' | 'year'> = {
      weekly: 'week',
      monthly: 'month',
      annually: 'year',
    };

    const isRecurring = frequency !== 'one-off';

    const session = await stripe.checkout.sessions.create({
      mode: isRecurring ? 'subscription' : 'payment',

      line_items: [
        {
          price_data: {
            currency: currency.toLowerCase(),
            unit_amount:
              currency === 'NGN' ? Math.round(Number(amount)) : Math.round(Number(amount) * 100),
            product_data: {
              name: `MIV Mission Donation - ${missionFieldName}`,
              description: `Donation to Men Of Issachar Vision Mission`,
            },
            ...(isRecurring
              ? {
                  recurring: {
                    interval: recurringIntervals[frequency],
                  },
                }
              : {}),
          },
          quantity: 1,
        },
      ],

      customer_email: donorEmail,

      metadata: {
        missionFieldId: String(missionFieldId),
        missionFieldName: String(missionFieldName),
        donorName: String(donorName),
        donorPhone: String(donorPhone),
        frequency: String(frequency),
      },

      success_url: `${appUrl}/donate?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/donate?payment=cancelled`,
    });

    return res.status(200).json({
      checkoutUrl: session.url,
      reference: session.id,
    });
  } catch (error) {
    console.error('Stripe checkout error:', error);

    return res.status(500).json({
      message: 'Unable to create Stripe checkout session.',
    });
  }
}
