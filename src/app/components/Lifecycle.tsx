import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Lightbulb, ClipboardList, Compass, Activity, HandshakeIcon, CheckCircle } from 'lucide-react';

interface LifecycleProps {
  onOpenContact: () => void;
}

const phases = [
  {
    icon: Lightbulb,
    title: 'Initiation',
    subtitle: 'Feasibility & Concept Phase Planning',
    outputs: [
      'Early Design Clarity',
      'Initial Budget Confidence',
      'Stakeholder Alignment',
    ],
    number: '01',
  },
  {
    icon: ClipboardList,
    title: 'Pre-Construction Planning',
    subtitle: 'Pre Construction',
    outputs: [
      'Coordinated Multi-Discipline Model',
      'Reduced Design Conflicts',
      'Execution-Ready Documentation',
      '2D/3D',
    ],
    number: '02',
  },
  {
    icon: Compass,
    title: 'Design Development',
    subtitle: 'Design Development',
    outputs: [
      'Improved Design Clarity',
      'Early Conflict Identification',
      'Better Collaboration',
      'Reduced Design Revisions',
    ],
    number: '03',
  },
  {
    icon: Activity,
    title: 'Execution & Monitoring',
    subtitle: 'Construction & Execution Phase',
    outputs: [
      'Timeline Optimization via 4D',
      'Reduced Rework via BIM',
      'Proactive Issue Resolution',
      'Data-Driven Execution',
    ],
    number: '04',
  },
  {
    icon: HandshakeIcon,
    title: 'Handover',
    subtitle: 'Handover & Commissioning Phase',
    outputs: [
      'Digital Twin',
      'Legal & Operational BIM Model',
      'Structured Asset Data',
      'Predictive Maintenance',
    ],
    number: '05',
  },
];

export function Lifecycle({ onOpenContact }: LifecycleProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Subtle Professional Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            #e2e8f0,
            #e2e8f0 1px,
            transparent 1px,
            transparent 40px
          )`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Professional Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "80px" } : {}}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="h-1 bg-slate-800 mx-auto mb-8"
          />
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 md:mb-6 px-4"
          >
            End-to-End Construction Lifecycle
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.7 }}
            className="text-base sm:text-lg md:text-xl text-slate-600 max-w-4xl mx-auto px-4"
          >
            From feasibility to digital twin, we integrate engineering, planning, and intelligence
          </motion.p>
        </motion.div>

        {/* Clean Cards Layout */}
        <div className="mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {phases.map((phase, index) => {
              const cardColors = [
                'from-blue-50 to-blue-100 border-blue-200',
                'from-indigo-50 to-indigo-100 border-indigo-200', 
                'from-purple-50 to-purple-100 border-purple-200',
                'from-pink-50 to-pink-100 border-pink-200',
                'from-green-50 to-green-100 border-green-200'
              ];
              const iconColors = [
                'bg-blue-600',
                'bg-indigo-600',
                'bg-purple-600', 
                'bg-pink-600',
                'bg-green-600'
              ];
              
              return (
                <motion.div
                  key={phase.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ 
                    delay: 0.3 + index * 0.15, 
                    duration: 0.6,
                    ease: "easeOut"
                  }}
                  onHoverStart={() => setHoveredCard(index)}
                  onHoverEnd={() => setHoveredCard(null)}
                >
                  <motion.div
                    animate={{
                      y: hoveredCard === index ? -8 : 0,
                      scale: hoveredCard === index ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.3, type: "spring" }}
                  >
                    <div className={`bg-gradient-to-br ${cardColors[index]} rounded-lg shadow-lg hover:shadow-2xl transition-all p-5 border relative overflow-hidden h-[400px] flex flex-col`}>
                      {/* Glow Effect */}
                      <motion.div
                        animate={{
                          opacity: hoveredCard === index ? 1 : 0,
                          scale: hoveredCard === index ? 1.1 : 0.8,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`absolute inset-0 ${iconColors[index].replace('bg-', 'bg-').replace('600', '200')} opacity-30 blur-md rounded-lg`}
                      />
                      
                      {/* Enhanced Top Accent Line */}
                      <motion.div
                        animate={{
                          scaleX: hoveredCard === index ? 1 : 0,
                          height: hoveredCard === index ? 2 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`absolute top-0 left-0 right-0 ${iconColors[index]} origin-left rounded-t-lg`}
                      />

                      <div className="relative z-10 flex flex-col h-full">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <motion.div
                            animate={{
                              scale: hoveredCard === index ? 1.1 : 1,
                              rotate: hoveredCard === index ? [0, -5, 5, 0] : 0,
                            }}
                            transition={{ duration: 0.4 }}
                            className={`${iconColors[index]} rounded-lg p-2.5 shadow-md`}
                          >
                            <phase.icon className="w-5 h-5 text-white" />
                          </motion.div>

                          <motion.div
                            animate={{
                              scale: hoveredCard === index ? 1.1 : 1,
                            }}
                            transition={{ duration: 0.2 }}
                            className="bg-white text-slate-800 rounded-lg px-3 py-1 font-black text-base shadow-sm"
                          >
                            {phase.number}
                          </motion.div>
                        </div>

                        {/* Title */}
                        <motion.h3 
                          animate={{
                            scale: hoveredCard === index ? 1.02 : 1,
                          }}
                          transition={{ duration: 0.2 }}
                          className="text-lg font-bold text-slate-900 mb-1 leading-tight"
                        >
                          {phase.title}
                        </motion.h3>
                        <motion.p 
                          animate={{
                            scale: hoveredCard === index ? 1.02 : 1,
                          }}
                          transition={{ duration: 0.2 }}
                          className="text-xs text-slate-600 uppercase tracking-wide font-semibold mb-3"
                        >
                          {phase.subtitle}
                        </motion.p>

                        {/* Separator */}
                        <div className="h-px bg-slate-300 mb-3"></div>

                        {/* Outputs List */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <motion.div
                              animate={{
                                scale: hoveredCard === index ? 1.3 : 1,
                                opacity: hoveredCard === index ? 1 : 0.7,
                              }}
                              transition={{ duration: 0.3 }}
                              className={`w-1.5 h-1.5 ${iconColors[index].replace('bg-', 'bg-')} rounded-full`}
                            />
                            <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                              Key Outputs
                            </p>
                          </div>

                          <ul className="space-y-2">
                            {phase.outputs.map((output, idx) => (
                              <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ 
                                  delay: 0.8 + index * 0.15 + idx * 0.05,
                                  duration: 0.3
                                }}
                                whileHover={{ x: 6 }}
                                className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                              >
                                <motion.div
                                  animate={{
                                    rotate: hoveredCard === index ? 360 : 0,
                                    scale: hoveredCard === index ? 1.3 : 1,
                                    opacity: hoveredCard === index ? 1 : 0.7,
                                  }}
                                  transition={{ duration: 0.5 }}
                                >
                                  <CheckCircle className={`w-3.5 h-3.5 ${iconColors[index].replace('bg-', 'text-')} flex-shrink-0 mt-0.5`} />
                                </motion.div>
                                <motion.span
                                  animate={{
                                    scale: hoveredCard === index ? 1.02 : 1,
                                  }}
                                  transition={{ duration: 0.2 }}
                                >
                                  {output}
                                </motion.span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Enhanced Bottom Accent */}
                      <motion.div
                        animate={{
                          scaleX: hoveredCard === index ? 1 : 0,
                          height: hoveredCard === index ? 2 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`absolute bottom-0 left-0 right-0 ${iconColors[index]} origin-left rounded-b-lg`}
                      />
                      
                      {/* Outer Glow Ring */}
                      <motion.div
                        animate={{
                          opacity: hoveredCard === index ? 0.4 : 0,
                          scale: hoveredCard === index ? 1.02 : 0.95,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`absolute inset-0 ${iconColors[index].replace('bg-', 'bg-').replace('600', '200')} opacity-20 rounded-lg blur-sm`}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Professional CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-center"
        >
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-6"
          >
            Ready to Transform Your Project?
          </motion.h3>
          <motion.button
            onClick={onOpenContact}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.6, duration: 0.6 }}
            whileHover={{ 
              scale: 1.02, 
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)'
            }}
            whileTap={{ scale: 0.98 }}
            className="bg-slate-800 text-white px-12 py-4 rounded-lg text-lg font-semibold hover:bg-slate-700 transition-all shadow-lg"
          >
            Let's Connect
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}