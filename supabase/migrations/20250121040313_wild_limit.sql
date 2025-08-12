/*
  # Stripe Integration Schema

  1. New Tables
    - customers (links to auth.users)
    - payments (tracks payment history)
    - subscriptions (manages subscription status)
  
  2. Security
    - RLS enabled on all tables
    - Policies for user data access
    - Service role access for system operations
  
  3. Automation
    - Updated_at triggers for all tables
*/

-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  stripe_customer_id text UNIQUE,
  email text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create payments table
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id) NOT NULL,
  stripe_payment_id text UNIQUE,
  amount integer NOT NULL,
  currency text NOT NULL DEFAULT 'usd',
  status text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id) NOT NULL,
  stripe_subscription_id text UNIQUE,
  status text NOT NULL,
  current_period_start timestamptz NOT NULL,
  current_period_end timestamptz NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DO $$ 
BEGIN
    DROP POLICY IF EXISTS "Users can read own customer data" ON customers;
    DROP POLICY IF EXISTS "Service can manage all customer data" ON customers;
    DROP POLICY IF EXISTS "Users can read own payments" ON payments;
    DROP POLICY IF EXISTS "Service can manage all payments" ON payments;
    DROP POLICY IF EXISTS "Users can read own subscriptions" ON subscriptions;
    DROP POLICY IF EXISTS "Service can manage all subscriptions" ON subscriptions;
EXCEPTION 
    WHEN undefined_object THEN 
        NULL;
END $$;

-- Create policies for customers table
CREATE POLICY "Users can read own customer data"
  ON customers
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Service can manage all customer data"
  ON customers
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Create policies for payments table
CREATE POLICY "Users can read own payments"
  ON payments
  FOR SELECT
  TO authenticated
  USING (customer_id = auth.uid());

CREATE POLICY "Service can manage all payments"
  ON payments
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Create policies for subscriptions table
CREATE POLICY "Users can read own subscriptions"
  ON subscriptions
  FOR SELECT
  TO authenticated
  USING (customer_id = auth.uid());

CREATE POLICY "Service can manage all subscriptions"
  ON subscriptions
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Create or replace updated_at function
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop existing triggers if they exist
DROP TRIGGER IF EXISTS customers_updated_at ON customers;
DROP TRIGGER IF EXISTS payments_updated_at ON payments;
DROP TRIGGER IF EXISTS subscriptions_updated_at ON subscriptions;

-- Create triggers
CREATE TRIGGER customers_updated_at
  BEFORE UPDATE ON customers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER payments_updated_at
  BEFORE UPDATE ON payments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER subscriptions_updated_at
  BEFORE UPDATE ON subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();