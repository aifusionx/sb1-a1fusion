import { CheckoutFormData, PaymentLink } from './types';

export async function createPaymentLink(data: CheckoutFormData): Promise<PaymentLink> {
  try {
    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-payment-link`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create payment link');
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    }

    const paymentLink = await response.json();
    if (!paymentLink || !paymentLink.url) {
      throw new Error('Invalid payment link response');
    }

    return paymentLink;
  } catch (error: any) {
    console.error('Payment link creation failed:', error);
    throw new Error(error.message || 'Failed to create payment link');
  }
}