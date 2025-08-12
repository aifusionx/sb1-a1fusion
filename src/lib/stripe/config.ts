import { loadStripe } from '@stripe/stripe-js';

const STRIPE_PUBLISHABLE_KEY = 'pk_test_51PmJbYLufdnTEWaUJ4XlYEpT9cAcqysxaHEV47Mssvfn7ar6rUnYxne8QGaIcZ5Yqhdmy6aYhB4ig7eVpGg5uZdn00PRAOZKw6';

if (!STRIPE_PUBLISHABLE_KEY) {
  throw new Error('Missing Stripe publishable key');
}

export const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);