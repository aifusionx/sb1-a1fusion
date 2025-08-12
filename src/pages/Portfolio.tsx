import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'Sora',
    description: 'Modern e-commerce website with product recommendations',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    url: 'https://lovely-starburst-0408a9.netlify.app/',
  },
  {
    title: 'Justice & Associates',
    description: 'Professional law firm website with client portal integration',
    category: 'Legal',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    url: 'https://transcendent-smakager-1dafe5.netlify.app/',
  },
  {
    title: 'GreenScape Solutions',
    description: 'Landscaping service platform with project showcase',
    category: 'Landscaping',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    url: 'https://playful-dolphin-d8e6d9.netlify.app/',
  },
  {
    title: 'PrimeView Properties',
    description: 'Real estate platform with virtual tour capabilities',
    category: 'Real Estate',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    url: 'https://visionary-otter-d427f8.netlify.app/',
  },
  {
    title: 'Fitlyfestyle',
    description: 'Personal training platform with workout tracking',
    category: 'Fitness',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    url: 'https://coruscating-lollipop-b568e8.netlify.app/',
  },
];

export default function Portfolio() {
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
              <span className="text-gradient">Our Portfolio</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Discover how we've helped businesses transform their digital presence with innovative solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black"
                  aria-label={`View ${project.title} project`}
                >
                  <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-sm text-white/80 mb-2">{project.category}</p>
                        <h3 className="text-xl font-medium text-white">{project.title}</h3>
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
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-medium group-hover:text-gradient transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400">{project.description}</p>
                  </div>
                </a>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 text-center"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient text-white rounded-full hover:opacity-90 transition-opacity"
            >
              Start Your Project <ArrowUpRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}