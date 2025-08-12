import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServicesSection from '../components/ServicesSection';
import PortfolioSection from '../components/PortfolioSection';
import TypewriterText from '../components/TypewriterText';

export default function Home() {
  const titleVariants = {
    initial: { 
      opacity: 0,
      scale: 0.95,
    },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const titleTextVariants = {
    initial: { y: 20 },
    animate: {
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  return (
    <div>
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 animated-gradient" />
          <motion.div 
            className="absolute inset-0 bg-grid-pattern opacity-10"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1.5 }}
          />
          
          <div className="absolute inset-0">
            <div className="floating-shape shape-1" />
            <div className="floating-shape shape-2" />
            <div className="floating-shape shape-3" />
            <div className="floating-shape shape-4" />
          </div>

          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        </div>
        
        <div className="container mx-auto px-4 pt-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              variants={titleVariants}
              initial="initial"
              animate="animate"
              className="relative"
            >
              <motion.h1 
                className="heading-xl mb-6 relative z-10"
                variants={titleTextVariants}
              >
                <motion.span 
                  className="text-gradient inline-block"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  Premium Websites
                </motion.span>
                <br />
                <motion.span 
                  className="text-gradient inline-block"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  Without Premium Prices
                </motion.span>
              </motion.h1>

              <motion.div 
                className="absolute inset-0 bg-primary/20 blur-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="relative mb-10"
            >
              <TypewriterText
                text="Get your website designed and delivered in less than 24 hrs"
                className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed block"
                delay={50}
                oneTime
              />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex justify-center mt-8"
            >
              <Link 
                to="/contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient text-white rounded-full hover:opacity-90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black"
                role="button"
                aria-label="Get your free website mockup"
              >
                <motion.span 
                  className="mr-2"
                  initial={{ x: 0 }}
                  whileHover={{ x: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  Get Free Mockup
                </motion.span>
                <motion.div
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      <ServicesSection />
      <PortfolioSection />
    </div>
  );
}