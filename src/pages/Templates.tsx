import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const templates = [
  {
    title: 'Personal AI Assistant',
    description: 'Modern chat interface with AI integration',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'AI',
  },
  {
    title: 'E-commerce Store',
    description: 'Feature-rich online store template',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'E-commerce',
  },
  {
    title: 'Portfolio Showcase',
    description: 'Creative portfolio for professionals',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'Portfolio',
  },
  {
    title: 'Business Landing',
    description: 'Professional business landing page',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'Business',
  },
  {
    title: 'Restaurant Website',
    description: 'Elegant restaurant presentation',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'Restaurant',
  },
  {
    title: 'Fitness App',
    description: 'Health and fitness tracking interface',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    category: 'Health',
  },
];

export default function Templates() {
  return (
    <div className="pt-20">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <h1 className="heading-lg mb-6">
              <span className="text-gradient">Website Templates</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Professional templates for every industry
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template, index) => (
              <motion.article
                key={template.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-xl">
                  <img
                    src={template.image}
                    alt={template.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-sm text-white/80 mb-2">{template.category}</p>
                      <h3 className="text-xl font-medium text-white">{template.title}</h3>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm px-3 py-1 rounded-full bg-primary/10 text-primary">
                      {template.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-medium group-hover:text-gradient transition-colors">
                    {template.title}
                  </h3>
                  <p className="text-gray-400">{template.description}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 text-center"
          >
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient text-white rounded-full hover:opacity-90 transition-opacity"
            >
              Get Free Mockup <ArrowUpRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}