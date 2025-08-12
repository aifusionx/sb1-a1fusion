export interface PaymentIntent {
  clientSecret: string;
  id: string;
}

export interface PaymentLink {
  url: string;
  id: string;
}

export interface StripeError {
  type: string;
  code: string;
  message: string;
}

export interface PaymentMethod {
  id: string;
  type: string;
  card?: {
    brand: string;
    last4: string;
    exp_month: number;
    exp_year: number;
  };
}

export interface CheckoutFormData {
  name: string;
  email: string;
  amount: number;
  currency: string;
  description: string;
  metadata?: Record<string, string>;
}