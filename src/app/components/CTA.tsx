import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

interface CTAProps {
  onOpenContact: () => void;
}

export function CTA({ onOpenContact }: CTAProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-black via-slate-900 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #d4af37 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="h-1 w-24 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto mb-6 md:mb-8"
          ></motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6 px-4">
            Ready to Transform Your Construction Projects?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 md:mb-10 max-w-2xl mx-auto px-4">
            Let's discuss how Gigfactory can bring intelligence, efficiency, and clarity to your next project.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <motion.button
              onClick={onOpenContact}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black px-8 sm:px-10 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-bold hover:from-amber-600 hover:to-yellow-700 transition-all shadow-2xl"
            >
              Get Started Today
            </motion.button>
           
          </div>
        </motion.div>
      </div>
    </section>
  );
}