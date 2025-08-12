import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Lock, AlertCircle, Loader } from 'lucide-react';
import { createPaymentLink } from '../lib/stripe/api';

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const plan = searchParams.get('plan') || 'starter';

  const getPlanPrice = (planName: string): number => {
    switch (planName.toLowerCase()) {
      case 'professional':
        return 2497;
      case 'enterprise':
        return 4997;
      default: // starter
        return 997;
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const formData = new FormData(e.currentTarget);
      const firstName = formData.get('firstName') as string;
      const lastName = formData.get('lastName') as string;
      const email = formData.get('email') as string;
      const amount = getPlanPrice(plan);

      const paymentLink = await createPaymentLink({
        name: `${firstName} ${lastName}`,
        email,
        amount: amount * 100, // Convert to cents for Stripe
        currency: 'usd',
        description: `${plan.charAt(0).toUpperCase() + plan.slice(1)} Package`,
        metadata: {
          plan,
          customerName: `${firstName} ${lastName}`
        }
      });

      // Redirect to Stripe hosted payment page
      window.location.href = paymentLink.url;
    } catch (error: any) {
      console.error('Checkout Error:', error);
      setError(error.message || 'An error occurred during checkout. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h1 className="heading-lg mb-6">
                <span className="text-gradient">Complete Your Purchase</span>
              </h1>
              <p className="text-gray-400 text-lg">
                You're selecting the {plan.charAt(0).toUpperCase() + plan.slice(1)} package
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <form className="space-y-6" onSubmit={handleSubmit}>
                {error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500">
                    {error}
                  </div>
                )}

                <div>
                  <h2 className="text-xl font-bold mb-4">Billing Information</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          className="form-input"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-primary/5 border border-gray-200 dark:border-primary/20 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-400">
                      This is a one-time payment of {formatPrice(getPlanPrice(plan))}. You'll get instant access to all features 
                      included in the {plan.charAt(0).toUpperCase() + plan.slice(1)} package. Need help? Contact our 
                      support team 24/7.
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Preparing Secure Checkout...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Continue to Secure Payment
                    </>
                  )}
                </button>
              </form>

              <div className="bg-white dark:bg-black/50 border border-gray-200 dark:border-primary/20 rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>{plan.charAt(0).toUpperCase() + plan.slice(1)} Package</span>
                    <span>{formatPrice(getPlanPrice(plan))}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Tax</span>
                    <span>$0</span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-primary/20 pt-4">
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span>{formatPrice(getPlanPrice(plan))}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Lock className="w-4 h-4" />
                    <span>Secure checkout</span>
                  </div>
                  <p className="text-sm text-gray-400">
                    Your payment information is encrypted and secure. We never store your full card details.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}