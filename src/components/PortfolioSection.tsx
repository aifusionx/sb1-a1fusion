import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Sora',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    url: 'https://lovely-starburst-0408a9.netlify.app/',
  },
  {
    title: 'Justice & Associates',
    category: 'Legal',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    url: 'https://transcendent-smakager-1dafe5.netlify.app/',
  },
  {
    title: 'GreenScape Solutions',
    category: 'Landscaping',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    url: 'https://playful-dolphin-d8e6d9.netlify.app/',
  },
];

export default function PortfolioSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-2 text-sm text-primary">
            <span>03</span>
            <span>/</span>
            <span>Recent Work</span>
          </div>
          <h2 className="text-2xl font-bold text-gradient">Featured Projects</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black rounded-xl"
                aria-label={`View ${project.title} project`}
              >
                <div className="aspect-[4/3] mb-4 overflow-hidden rounded-xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <span className="text-sm text-primary">{project.category}</span>
                <h3 className="text-xl font-medium group-hover:text-gradient transition-colors">
                  {project.title}
                </h3>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}