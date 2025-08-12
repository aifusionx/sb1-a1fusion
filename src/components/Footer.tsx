import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Code, Blocks } from 'lucide-react';

export default function Footer() {
  const links = {
    company: [
      { label: 'Services', href: '/services' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    services: [
      { label: 'Free Mockup', href: '/services#mockup' },
      { label: 'Rapid Deployment', href: '/services#deployment' },
      { label: 'Custom Development', href: '/services#development' },
      { label: 'Smart Features', href: '/services#features' },
    ],
    resources: [
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Community', href: '/community' },
      { label: 'Careers', href: '/careers' },
      { label: 'Schedule', href: '/schedule' },
      { label: 'Partner', href: '/partner' },
    ],
  };

  return (
    <footer className="bg-gradient-to-r from-primary to-accent dark:from-primary-dark dark:to-accent text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <Link to="/" className="text-2xl font-bold flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center group overflow-hidden">
                <Blocks className="w-6 h-6 text-white absolute transition-all duration-300 group-hover:translate-x-12" />
                <Code className="w-6 h-6 text-white absolute transition-all duration-300 -translate-x-12 group-hover:translate-x-0" />
              </div>
              <span>AI Fusion</span>
            </Link>
            <p className="text-white/80 mb-8">
              Transform your digital presence with rapid web development. Get instant mockups and 
              exceptional websites tailored to your industry.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-6">Company</h3>
            <ul className="space-y-4">
              {links.company.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-white/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6">Services</h3>
            <ul className="space-y-4">
              {links.services.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-white/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6">Contact</h3>
            <ul className="space-y-4 text-white/80">
              <li>
                <a href="mailto:aifusionx@gmail.com" className="hover:text-white transition-colors">
                  aifusionx@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}