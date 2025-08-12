import { motion } from 'framer-motion';

const posts = [
  {
    title: '10 Life-Changing Tips for Personal Growth and Success',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1502&q=80',
  },
  {
    title: '10 Workouts to Help You Stay Active and Motivated',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1502&q=80',
  },
  {
    title: '10 Mindfulness Exercises for Improved Mental Well-being',
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-1.2.1&auto=format&fit=crop&w=1502&q=80',
  },
];

export default function BlogSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-2 text-sm text-[#0028BE]">
            <span>05</span>
            <span>/</span>
            <span>Our Blog</span>
          </div>
          <h2 className="text-2xl font-bold">Read our latest news</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="aspect-[4/3] mb-4 overflow-hidden rounded-lg">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-medium text-gray-900 group-hover:text-[#0028BE] transition-colors">
                {post.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}