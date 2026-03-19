import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { FileText, Box, Calendar, FolderKanban, Calculator, ClipboardCheck } from 'lucide-react';

interface ServicesProps {
  onOpenContact: () => void;
}

const services = [
  {
    icon: FileText,
    title: '2D',
    description: 'Our team delivers clear, technically accurate drawings that help project stakeholders communicate design intent and execute construction efficiently.',
    gradient: 'from-amber-500 to-yellow-600',
    delay: 0,
  },
  {
    icon: Box,
    title: 'BIM 3D',
    description: 'Our 3D BIM services help project teams identify issues early, streamline collaboration, and ensure accurate documentation for construction.',
    gradient: 'from-amber-500 to-yellow-600',
    delay: 0.1,
  },
  {
    icon: Calendar,
    title: '4D',
    description: 'We integrate project schedules with BIM models to simulate, optimize, and control construction sequencing',
    gradient: 'from-amber-500 to-yellow-600',
    delay: 0.2,
  },
  {
    icon: FolderKanban,
    title: 'Project Planning & Controls',
    description: 'We support structured planning to enhance coordination and execution clarity.',
    gradient: 'from-amber-500 to-yellow-600',
    delay: 0.3,
  },
  {
    icon: Calculator,
    title: 'BOQ & Quantity Intelligence',
    description: 'We deliver accurate cost and quantity support to enhance financial transparency and procurement alignment.',
    gradient: 'from-amber-500 to-yellow-600',
    delay: 0.4,
  },
  {
    icon: ClipboardCheck,
    title: 'Audit & Verification Services',
    description: 'We ensure compliance, transparency, and technical accuracy across project stages.',
    gradient: 'from-amber-500 to-yellow-600',
    delay: 0.5,
  },
];

export function Services({ onOpenContact }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-20 bg-white relative overflow-hidden">
      {/* Professional Diagonal Lines Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern id="services-diagonal" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="60" stroke="#d4af37" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#services-diagonal)" />
        </svg>
      </div>

      {/* Subtle gradient corners */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-green-500/5 to-transparent rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="h-1 w-24 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto mb-6"
          ></motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 md:mb-6 px-4">
            Services We Deliver
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-4xl mx-auto px-4">
            At Gigfactory, we provide structured construction support services across modeling, planning, cost
            intelligence, and verification — enabling smarter, faster, and more controlled project execution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                delay: service.delay, 
                duration: 0.5,
                ease: "easeOut"
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group"
            >
              <motion.div
                animate={{
                  y: hoveredIndex === index ? -8 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative bg-white rounded-2xl p-8 border-2 border-slate-200 hover:border-amber-500 transition-all shadow-lg hover:shadow-2xl h-full"
              >
                {/* Top golden accent bar */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ 
                    scaleX: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 origin-left rounded-t-2xl"
                />

                {/* Subtle glow on hover */}
                <motion.div
                  animate={{ 
                    opacity: hoveredIndex === index ? 0.05 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl"
                />

                <div className="relative z-10">
                  {/* Icon and Number */}
                  <div className="flex items-start justify-between mb-6">
                    <motion.div
                      animate={{
                        scale: hoveredIndex === index ? 1.1 : 1,
                        rotate: hoveredIndex === index ? 5 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`bg-gradient-to-br ${service.gradient} rounded-xl p-4 shadow-lg`}
                    >
                      <service.icon className="w-7 h-7 text-white" />
                    </motion.div>

                    <motion.div
                      animate={{
                        scale: hoveredIndex === index ? 1.15 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="bg-gradient-to-br from-slate-800 to-slate-900 text-amber-400 rounded-lg px-3 py-1.5 font-bold text-sm shadow-md"
                    >
                      0{index + 1}
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>

                {/* Bottom accent on hover */}
                <motion.div
                  animate={{
                    scaleX: hoveredIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 origin-left rounded-b-2xl"
                />

                {/* Corner decoration */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-amber-500/10 to-yellow-600/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-6">
            Have a project in mind?
          </h3>
          <motion.button
            onClick={onOpenContact}
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(34, 197, 94, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-10 py-4 rounded-lg text-lg font-bold hover:from-green-600 hover:to-emerald-700 transition-all shadow-xl"
          >
            Let's Connect
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}