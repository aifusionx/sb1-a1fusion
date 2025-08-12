import { motion } from 'framer-motion';
import { Check, ArrowRight, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const tiers = [
  {
    name: 'Starter',
    price: 997,
    description: 'Perfect for small businesses getting started',
    features: [
      'Up to 5 pages',
      'Basic SEO setup',
      'Mobile responsive design',
      'Contact form',
      'Google Analytics integration',
      'Basic meta tags',
      '1 revision round',
      'SSL certificate'
    ],
    seoFeatures: [
      'Basic keyword research',
      'Standard meta descriptions',
      'Simple sitemap',
      'Basic image optimization'
    ],
    popular: false,
    paymentLink: 'https://buy.stripe.com/4gw8Ar2dP7Mt7EAcMN'
  },
  {
    name: 'Professional',
    price: 2497,
    description: 'Ideal for growing businesses',
    features: [
      'Up to 10 pages',
      'Advanced SEO optimization',
      'Custom animations',
      'Blog integration',
      'Social media integration',
      'Priority support',
      '3 revision rounds',
      'Performance optimization',
      'Custom 404 page'
    ],
    seoFeatures: [
      'Comprehensive keyword research',
      'Advanced meta optimization',
      'XML sitemap',
      'Schema markup',
      'Local SEO setup',
      'Monthly SEO report'
    ],
    popular: true,
    paymentLink: 'https://buy.stripe.com/6oEg2T05H9UB8IE3ce'
  },
  {
    name: 'Enterprise',
    price: 4997,
    description: 'Complete solution for large organizations',
    features: [
      'Unlimited pages',
      'Premium SEO suite',
      'Custom functionality',
      'E-commerce integration',
      'Multi-language support',
      'Advanced analytics',
      'Unlimited revisions',
      '24/7 priority support',
      'Custom admin dashboard'
    ],
    seoFeatures: [
      'AI-powered SEO optimization',
      'Competitor analysis',
      'Content strategy',
      'Advanced schema markup',
      'International SEO',
      'Weekly SEO reports',
      'Technical SEO audit',
      'Conversion optimization'
    ],
    popular: false,
    paymentLink: 'https://buy.stripe.com/28o7wn7y9feV7EA6or'
  }
];

export default function Pricing() {
  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  };

  const getActionButton = (tier: typeof tiers[0]) => {
    if (tier.paymentLink) {
      return (
        <a
          href={tier.paymentLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-lg gap-2 transition-all ${
            tier.popular
              ? 'bg-gradient text-white hover:opacity-90'
              : 'border border-primary text-primary hover:bg-primary hover:text-white'
          }`}
        >
          Get Started <ArrowRight className="w-4 h-4" />
        </a>
      );
    }

    return (
      <Link
        to={`/checkout?plan=${tier.name.toLowerCase()}`}
        className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-lg gap-2 transition-all ${
          tier.popular
            ? 'bg-gradient text-white hover:opacity-90'
            : 'border border-primary text-primary hover:bg-primary hover:text-white'
        }`}
      >
        Get Started <ArrowRight className="w-4 h-4" />
      </Link>
    );
  };

  return (
    <div className="pt-20">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h1 className="heading-lg mb-6">
              <span className="text-gradient">Simple, Transparent Pricing</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Choose the perfect plan for your business needs
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-8 rounded-2xl border backdrop-blur-sm ${
                  tier.popular
                    ? 'border-primary bg-primary/5 dark:bg-primary/5 shadow-lg shadow-primary/20'
                    : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-black/50'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                  <div className="text-4xl font-bold mb-2">
                    {formatPrice(tier.price)}
                    <span className="text-lg text-gray-400 ml-1">one-time</span>
                  </div>
                  <p className="text-gray-400">{tier.description}</p>
                </div>

                <div className="space-y-6 mb-8">
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Features</h4>
                    <ul className="space-y-4">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-4">SEO Features</h4>
                    <ul className="space-y-4">
                      {tier.seoFeatures.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {getActionButton(tier)}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 max-w-3xl mx-auto bg-white dark:bg-black/50 border border-gray-200 dark:border-primary/20 rounded-xl p-6 backdrop-blur-sm"
          >
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-2">Custom Requirements?</h3>
                <p className="text-gray-400">
                  Need a custom solution? Contact us for a tailored package that meets your specific needs. 
                  We offer flexible options for enterprises and special projects.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-primary hover:text-white hover:bg-primary px-4 py-2 rounded-lg mt-4 transition-colors"
                >
                  Contact Sales <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}