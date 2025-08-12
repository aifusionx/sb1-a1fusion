import { Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="bg-white dark:bg-black/50 border border-gray-200 dark:border-primary/20 rounded-xl p-6">
        <h3 className="text-xl font-bold mb-4">What's Included:</h3>
        <ul className="space-y-4">
          <li className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span>Custom homepage design mockup</span>
          </li>
          <li className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span>AI-powered layout optimization</span>
          </li>
          <li className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span>Color scheme suggestions</span>
          </li>
          <li className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span>30-minute consultation call</span>
          </li>
        </ul>
      </div>

      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-white dark:bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Mail className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Email</h3>
            <a href="mailto:aifusionx@gmail.com" className="text-gray-400 hover:text-white transition-colors">
              aifusionx@gmail.com
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}