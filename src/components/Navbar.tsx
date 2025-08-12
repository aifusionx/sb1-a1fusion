import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code, Blocks } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { href: '/services', label: 'Services' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed w-full bg-black/80 backdrop-blur-sm z-50 border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-2xl font-mono font-bold flex items-center gap-3">
            <div className="relative w-10 h-10 bg-gradient rounded-xl flex items-center justify-center group overflow-hidden">
              <Blocks className="w-6 h-6 text-white absolute transition-all duration-300 group-hover:translate-x-12" />
              <Code className="w-6 h-6 text-white absolute transition-all duration-300 -translate-x-12 group-hover:translate-x-0" />
            </div>
            <span className="text-gradient">AI Fusion</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`font-mono text-gray-400 hover:text-primary transition-colors ${
                  location.pathname === link.href ? 'text-primary' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/95 border-t border-primary/20">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`font-mono text-gray-400 hover:text-primary transition-colors ${
                    location.pathname === link.href ? 'text-primary' : ''
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}