import { motion } from 'framer-motion';
import { ArrowUpRight, Rocket, Code, Palette, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Free Mockup',
    description: 'Get an instant, professionally designed mockup of your website before committing. We understand your industry and brand.',
    price: 'Free',
    features: ['Custom design mockup', 'Industry-specific layout', 'Brand color integration'],
    icon: Palette,
  },
  {
    title: 'Starter Package',
    description: 'Perfect for small businesses getting started. Up to 5 pages with essential features and basic SEO optimization.',
    price: '$997',
    features: ['5 pages', 'Basic SEO setup', 'Mobile responsive', 'Contact form'],
    icon: Rocket,
  },
  {
    title: 'Professional Package',
    description: 'Ideal for growing businesses. Up to 10 pages with advanced features and comprehensive SEO optimization.',
    price: '$2,497',
    features: ['10 pages', 'Advanced SEO', 'Custom animations', 'Blog integration'],
    icon: Code,
  },
  {
    title: 'Enterprise Solution',
    description: 'Complete solution for large organizations with unlimited pages and premium features.',
    price: '$4,997',
    features: ['Unlimited pages', 'Premium SEO suite', 'Custom functionality', '24/7 support'],
    icon: Zap,
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 text-sm text-primary mb-4">
          <span>02</span>
          <span>/</span>
          <span>Our Services</span>
        </div>

        <div className="grid gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="border-t border-primary/20 pt-8"
            >
              <div className="flex items-start justify-between group">
                <div className="flex-1">
                  <service.icon className="w-12 h-12 mb-4 text-primary" />
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-4xl md:text-6xl font-bold">{service.title}</h3>
                    <span className="text-2xl md:text-3xl font-bold text-gradient">
                      {service.price}
                      {service.price !== 'Free' && <span className="text-lg text-gray-400 ml-2">one-time</span>}
                    </span>
                  </div>
                  <p className="text-gray-400 max-w-2xl mb-6">{service.description}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link 
                  to="/pricing"
                  className="p-4 rounded-full border border-primary/20 group-hover:bg-gradient group-hover:border-transparent transition-all"
                >
                  <ArrowUpRight size={24} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 text-center"
        >
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient text-white rounded-full hover:opacity-90 transition-opacity"
          >
            View Full Pricing <ArrowUpRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}