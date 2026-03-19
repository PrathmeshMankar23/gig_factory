import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <footer ref={ref} className="bg-black py-12 border-t-2 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex items-center justify-center space-x-2 mb-6">
            <span className="text-3xl font-bold text-amber-500">
              Gig<span className="text-white">factory</span>
            </span>
            <div className="flex space-x-1">
              <span className="text-xl">🇮🇳</span>
              <span className="text-xl">🇬🇧</span>
            </div>
          </div>
          
          <p className="text-gray-400 text-sm mb-6">
            TECHNOLOGY ENABLED PLATFORM FOR CONSTRUCTION SERVICES
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 max-w-2xl mx-auto">
            {['Services', 'Projects', 'About Us', 'Contact'].map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
                className="text-gray-400 hover:text-amber-500 transition-colors text-sm font-medium"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="pt-6 border-t border-slate-800"
          >
            <p className="text-gray-600 text-xs">
              © 2026 Gigfactory. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
