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
      donationType = 'mission-field',
      missionFieldId,
      missionFieldName,
      programId,
      programName,
      amount,
      currency,
      frequency,
      donorName,
      donorEmail,
      donorPhone,
    } = req.body;

    const isProgramDonation = donationType === 'program';
    const isMissionDonation = donationType === 'mission-field';

    const validDonationTarget = isProgramDonation
      ? Boolean(programId && programName)
      : isMissionDonation && Boolean(missionFieldId && missionFieldName);

    if (
      !validDonationTarget ||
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

    const donationName = isProgramDonation ? programName : missionFieldName;

    const metadata: Record<string, string> = {
      donationType: String(donationType),
      donorName: String(donorName),
      donorPhone: String(donorPhone || ''),
      frequency: String(frequency),
    };

    if (isProgramDonation) {
      metadata.programId = String(programId);
      metadata.programName = String(programName);
    } else {
      metadata.missionFieldId = String(missionFieldId);
      metadata.missionFieldName = String(missionFieldName);
    }

    const session = await stripe.checkout.sessions.create({
      mode: isRecurring ? 'subscription' : 'payment',

      line_items: [
        {
          price_data: {
            currency: currency.toLowerCase(),
            unit_amount:
              currency === 'NGN' ? Math.round(Number(amount)) : Math.round(Number(amount) * 100),
            product_data: {
              name: isProgramDonation
                ? `MIV Program Donation - ${donationName}`
                : `MIV Mission Donation - ${donationName}`,
              description: isProgramDonation
                ? `Program donation to Men Of Issachar Vision Mission`
                : `Mission field donation to Men Of Issachar Vision Mission`,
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

      metadata,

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
