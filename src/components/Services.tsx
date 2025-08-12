import { Code, Palette, Rocket, Zap } from 'lucide-react';

const services = [
  {
    title: 'Free Mockup Design',
    description: 'Get a professional mockup of your website before committing. We believe in showing, not just telling.',
    icon: Palette,
  },
  {
    title: 'AI-Powered Development',
    description: 'Leverage the latest AI technologies to build fast, scalable, and intelligent web solutions.',
    icon: Zap,
  },
  {
    title: 'Custom Web Development',
    description: 'From simple landing pages to complex web applications, we build it all with precision.',
    icon: Code,
  },
  {
    title: 'Rapid Deployment',
    description: 'Quick turnaround times without compromising on quality. Get your website live in record time.',
    icon: Rocket,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Comprehensive web solutions powered by AI and human expertise
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-purple-500 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <span className="rounded-lg inline-flex p-3 bg-purple-50 text-purple-600 ring-4 ring-white">
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="text-lg font-medium">
                    <a href="#" className="focus:outline-none">
                      <span className="absolute inset-0" aria-hidden="true" />
                      {service.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}