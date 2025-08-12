import { motion } from 'framer-motion';
import { ArrowUpRight, Rocket, Code, Palette, Zap } from 'lucide-react';

const services = [
  {
    id: 'mockup',
    title: 'Free Mockup',
    description: 'Get an instant, professionally designed mockup of your website before committing. We understand your industry and brand.',
    icon: Palette,
  },
  {
    id: 'deployment',
    title: 'Rapid Deployment',
    description: 'Quick turnaround with modern development practices for fast, scalable web solutions.',
    icon: Rocket,
  },
  {
    id: 'development',
    title: 'Custom Development',
    description: 'Full-service web development with modern technologies and best practices for optimal performance.',
    icon: Code,
  },
  {
    id: 'features',
    title: 'Smart Features',
    description: 'Enhance your website with modern features like chatbots, recommendation systems, and more.',
    icon: Zap,
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-gradient">Our Services</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Comprehensive web development solutions for your business
            </p>
          </motion.div>

          <div className="grid gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="border-t border-primary/20 pt-8 scroll-mt-24"
              >
                <div className="flex items-start justify-between group">
                  <div>
                    <service.icon className="w-12 h-12 mb-4 text-primary" />
                    <h3 className="text-4xl md:text-6xl font-bold mb-4">{service.title}</h3>
                    <p className="text-gray-400 max-w-2xl">{service.description}</p>
                  </div>
                  <button className="p-4 rounded-full border border-primary/20 group-hover:bg-gradient group-hover:border-transparent transition-all">
                    <ArrowUpRight size={24} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}