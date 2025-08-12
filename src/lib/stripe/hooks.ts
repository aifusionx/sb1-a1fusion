import { useState, useEffect } from 'react';
import { supabase } from '../supabase/client';
import type { Payment, Subscription } from '../supabase/types';

export function usePaymentHistory(userId: string) {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchPayments() {
      try {
        const { data, error } = await supabase
          .from('payments')
          .select('*')
          .eq('customer_id', userId)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setPayments(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    }

    if (userId) {
      fetchPayments();
    }
  }, [userId]);

  return { payments, loading, error };
}

export function useSubscription(userId: string) {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchSubscription() {
      try {
        const { data, error } = await supabase
          .from('subscriptions')
          .select('*')
          .eq('customer_id', userId)
          .eq('status', 'active')
          .single();

        if (error && error.code !== 'PGRST116') throw error;
        setSubscription(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    }

    if (userId) {
      fetchSubscription();
    }
  }, [userId]);

  return { subscription, loading, error };
}