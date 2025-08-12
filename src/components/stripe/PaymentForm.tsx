import { useState } from 'react';
import {
  PaymentElement,
  useStripe,
  useElements,
  Elements,
} from '@stripe/react-stripe-js';
import { stripePromise } from '../../lib/stripe/config';
import { AlertCircle, Check, Loader } from 'lucide-react';

interface PaymentFormProps {
  clientSecret: string;
  amount: number;
  onSuccess: () => void;
  onError: (error: string) => void;
}

function PaymentFormContent({ clientSecret, amount, onSuccess, onError }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    setStatus('processing');

    try {
      const { error: submitError } = await elements.submit();
      if (submitError) {
        throw submitError;
      }

      const { error: paymentError } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment/success`,
        },
        redirect: 'if_required',
      });

      if (paymentError) {
        setMessage(paymentError.message || 'An error occurred during payment processing.');
        setStatus('error');
        onError(paymentError.message || 'Payment failed');
      } else {
        setMessage('Payment successful!');
        setStatus('success');
        onSuccess();
      }
    } catch (error: any) {
      setMessage(error.message || 'An unexpected error occurred.');
      setStatus('error');
      onError(error.message || 'Payment failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      
      {message && (
        <div className={`p-4 rounded-lg flex items-start gap-3 ${
          status === 'error' ? 'bg-red-500/10 text-red-500' : 
          status === 'success' ? 'bg-green-500/10 text-green-500' : 
          'bg-blue-500/10 text-blue-500'
        }`}>
          {status === 'error' && <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />}
          {status === 'success' && <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />}
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={isProcessing || !stripe || !elements}
        className="w-full py-4 bg-gradient text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isProcessing ? (
          <>
            <Loader className="w-5 h-5 animate-spin" />
            Processing...
          </>
        ) : (
          <>Pay ${(amount / 100).toFixed(2)}</>
        )}
      </button>
    </form>
  );
}

export default function PaymentForm({ 
  clientSecret,
  amount,
  onSuccess,
  onError 
}: PaymentFormProps) {
  const options = {
    clientSecret,
    appearance: {
      theme: 'night',
      variables: {
        colorPrimary: '#7928CA',
        colorBackground: '#000000',
        colorText: '#ffffff',
        colorDanger: '#df1b41',
      },
    },
  };

  return (
    <Elements stripe={stripePromise} options={options}>
      <PaymentFormContent
        clientSecret={clientSecret}
        amount={amount}
        onSuccess={onSuccess}
        onError={onError}
      />
    </Elements>
  );
}