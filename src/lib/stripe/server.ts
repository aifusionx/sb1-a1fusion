import Stripe from 'stripe';
import { supabase } from '../supabase/client';
import type { Customer, Payment, Subscription } from '../supabase/types';

const stripe = new Stripe(import.meta.env.VITE_STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export async function createOrRetrieveCustomer(userId: string, email: string) {
  // Check if customer exists in Supabase
  const { data: customer } = await supabase
    .from('customers')
    .select()
    .eq('id', userId)
    .single();

  if (customer?.stripe_customer_id) {
    return customer.stripe_customer_id;
  }

  // Create new Stripe customer
  const stripeCustomer = await stripe.customers.create({
    email,
    metadata: {
      supabaseUUID: userId,
    },
  });

  // Store customer in Supabase
  await supabase.from('customers').upsert({
    id: userId,
    stripe_customer_id: stripeCustomer.id,
    email,
  });

  return stripeCustomer.id;
}

export async function createPaymentIntent({
  amount,
  currency = 'usd',
  customerId,
}: {
  amount: number;
  currency?: string;
  customerId: string;
}) {
  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency,
    customer: customerId,
    automatic_payment_methods: {
      enabled: true,
    },
  });

  // Store payment intent in Supabase
  await supabase.from('payments').insert({
    customer_id: customerId,
    stripe_payment_id: paymentIntent.id,
    amount,
    currency,
    status: paymentIntent.status,
  });

  return paymentIntent;
}

export async function handleWebhookEvent(event: Stripe.Event) {
  const { type, data } = event;

  switch (type) {
    case 'payment_intent.succeeded':
      const paymentIntent = data.object as Stripe.PaymentIntent;
      await supabase
        .from('payments')
        .update({ status: 'succeeded' })
        .eq('stripe_payment_id', paymentIntent.id);
      break;

    case 'payment_intent.payment_failed':
      const failedPayment = data.object as Stripe.PaymentIntent;
      await supabase
        .from('payments')
        .update({ status: 'failed' })
        .eq('stripe_payment_id', failedPayment.id);
      break;

    case 'customer.subscription.created':
    case 'customer.subscription.updated':
      const subscription = data.object as Stripe.Subscription;
      await supabase.from('subscriptions').upsert({
        stripe_subscription_id: subscription.id,
        customer_id: subscription.metadata.supabaseUUID,
        status: subscription.status,
        current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
        current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
      });
      break;

    case 'customer.subscription.deleted':
      const deletedSubscription = data.object as Stripe.Subscription;
      await supabase
        .from('subscriptions')
        .update({ status: 'canceled' })
        .eq('stripe_subscription_id', deletedSubscription.id);
      break;
  }
}