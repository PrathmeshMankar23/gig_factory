import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

interface AdvantagesProps {
  onOpenContact: () => void;
}

const advantages = [
  'Design Clarity',
  'Budget Accuracy',
  'Time Optimization',
  'Risk Reduction',
  'Reduced Conflicts',
  'Proactive Maintenance',
  'Cost Control',
  'Better Collaboration',
  'Digital Twin',
  'BIM Integration',
  'KPI Visualization',
  'Look Ahead Planning',
  'Delay Analysis',
  'Resource Efficiency',
  'Accelerated Delivery',
  'Intelligence Driven',
  'Structured Data',
  'Quality Assurance',
  'Real-time Monitoring',
  'Optimized Performance',
  'Clash Detection',
  'Sustainability Focus',
  'Smart Construction',
  'Value Engineering',
];

export function Advantages({ onOpenContact }: AdvantagesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });
  const [activeWords, setActiveWords] = useState<number[]>([]);

  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      const count = 4; // Always show exactly 4 words to prevent overlap
      const indices = new Set<number>();
      
      while (indices.size < count) {
        indices.add(Math.floor(Math.random() * advantages.length));
      }
      
      setActiveWords(Array.from(indices));
    }, 3000); // Slower - 3 seconds for better visibility

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      {/* Modern geometric background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern id="advantages-hexagon" width="80" height="69.28" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
              <polygon points="40,0 80,23 80,69 40,92 0,69 0,23" fill="none" stroke="#d4af37" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#advantages-hexagon)" />
        </svg>
      </div>

      {/* Radial gradient overlays */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-radial from-amber-500/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-radial from-green-500/10 to-transparent rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1 }}
            className="h-1 w-24 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto mb-8 rounded-full"
          ></motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Advantages of Working With Gigfactory
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-4xl mx-auto">
            We don't just support projects — we improve performance across time, cost,
            coordination, and lifecycle value.
          </p>
        </motion.div>

        {/* Word Cloud Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-16"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-4 md:p-8 lg:p-16 shadow-2xl border border-slate-200 min-h-[400px] md:min-h-[500px] flex items-center justify-center relative overflow-hidden">
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-16 h-16 md:w-20 md:h-20 border-t-2 border-l-2 border-amber-500/30 rounded-tl-3xl"></div>
            <div className="absolute top-0 right-0 w-16 h-16 md:w-20 md:h-20 border-t-2 border-r-2 border-green-500/30 rounded-tr-3xl"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 md:w-20 md:h-20 border-b-2 border-l-2 border-green-500/30 rounded-bl-3xl"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 md:w-20 md:h-20 border-b-2 border-r-2 border-amber-500/30 rounded-br-3xl"></div>

            <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 relative z-10 max-w-6xl mx-auto">
              {advantages.map((advantage, index) => {
                const isActive = activeWords.includes(index);
                
                return (
                  <motion.span
                    key={index}
                    animate={isActive ? { 
                      scale: 1.1,
                      y: -6,
                      zIndex: 50,
                    } : {
                      scale: 1,
                      y: 0,
                      zIndex: 1,
                    }}
                    transition={{ 
                      duration: 0.6,
                      ease: 'easeOut'
                    }}
                    className="text-xs sm:text-sm md:text-base font-bold cursor-default px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2.5 rounded-lg transition-all relative whitespace-nowrap"
                    style={{
                      backgroundColor: isActive ? '#d4af37' : '#f1f5f9',
                      color: '#000000',
                      border: isActive ? '2px solid #b8941f' : '2px solid #cbd5e1',
                      boxShadow: isActive ? '0 8px 20px rgba(212, 175, 55, 0.3)' : '0 2px 4px rgba(0,0,0,0.05)',
                      margin: isActive ? '6px 4px' : '3px', // Reduced space when active for mobile
                    }}
                  >
                    {/* Golden glow on active - minimal overlap */}
                    {isActive && (
                      <motion.div
                        animate={{ 
                          opacity: [0.15, 0.3, 0.15],
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="absolute -inset-1 bg-amber-500/20 rounded-lg blur-sm -z-10"
                      />
                    )}
                    <span className="relative z-10">{advantage}</span>
                  </motion.span>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center"
        >
          <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-6">
            Looking for smarter construction solutions?
          </h3>
          <motion.button
            onClick={onOpenContact}
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(34, 197, 94, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-10 py-4 rounded-lg text-lg font-bold shadow-xl hover:from-green-600 hover:to-emerald-700 transition-all"
          >
            Let's Connect
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}