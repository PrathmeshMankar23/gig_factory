import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Building2, TrendingUp, Users, Award } from 'lucide-react';

const caseStudies = [
  {
    id: 1,
    title: 'Metro Station Complex - Mumbai',
    category: 'Infrastructure',
    client: 'Mumbai Metro Rail Corporation',
    challenge: 'Coordinating multiple disciplines for a 5-station metro corridor with tight deadlines',
    solution: 'Implemented comprehensive BIM 3D modeling and 4D scheduling to optimize construction sequence and reduce conflicts by 85%',
    results: [
      'Completed 3 months ahead of schedule',
      'Reduced rework by 75%',
      'Saved ₹45 Crores in costs',
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    stats: {
      area: '2.5M Sq.Ft',
      duration: '18 Months',
      savings: '₹45Cr',
    },
  },
  {
    id: 2,
    title: 'Commercial Tower - London',
    category: 'Commercial',
    client: 'Canary Wharf Development',
    challenge: 'Managing complex MEP coordination for a 40-story mixed-use tower in a congested urban area',
    solution: 'Deployed advanced clash detection and digital twin technology for real-time project monitoring',
    results: [
      'Zero major clashes during construction',
      'Improved MEP coordination efficiency by 90%',
      'Enhanced stakeholder communication',
    ],
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80',
    stats: {
      area: '850K Sq.Ft',
      duration: '24 Months',
      savings: '£8.5M',
    },
  },
  {
    id: 3,
    title: 'Residential Township - Delhi NCR',
    category: 'Residential',
    client: 'DLF Limited',
    challenge: 'Scaling BIM implementation across 15 residential towers with multiple contractors',
    solution: 'Established centralized BIM execution plan with real-time quantity tracking and automated BOQ generation',
    results: [
      'Standardized processes across all towers',
      'Reduced material wastage by 30%',
      'Improved cost predictability',
    ],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    stats: {
      area: '4.2M Sq.Ft',
      duration: '36 Months',
      savings: '₹65Cr',
    },
  },
  {
    id: 4,
    title: 'Industrial Warehouse - Gujarat',
    category: 'Industrial',
    client: 'Adani Logistics',
    challenge: 'Fast-track delivery of 500,000 sq.ft warehouse with minimal design delays',
    solution: 'Rapid BIM modeling with prefabrication coordination and logistics planning',
    results: [
      'Delivered 2 months early',
      'Increased prefab component usage by 60%',
      'Achieved LEED Gold certification',
    ],
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80',
    stats: {
      area: '500K Sq.Ft',
      duration: '10 Months',
      savings: '₹18Cr',
    },
  },
];

export function CaseStudies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCase, setActiveCase] = useState(0);

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Floating Background Elements */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -40, 0],
            x: [0, 40, 0],
            opacity: [0.03, 0.08, 0.03],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            delay: i * 2,
          }}
          className="absolute rounded-full bg-gradient-to-br from-amber-500 to-green-500 blur-3xl"
          style={{
            width: `${200 + i * 100}px`,
            height: `${200 + i * 100}px`,
            top: `${10 + i * 20}%`,
            right: `${5 + i * 15}%`,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="h-1 w-24 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto mb-6"
          ></motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Case Studies & Success Stories
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-4xl mx-auto">
            Real projects, real results. See how we've helped leading construction companies achieve their goals
          </p>
        </motion.div>

        {/* Featured Case Study */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative h-64 sm:h-80 md:h-96 lg:h-auto overflow-hidden">
                <motion.img
                  key={activeCase}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  src={caseStudies[activeCase].image}
                  alt={caseStudies[activeCase].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 sm:top-6 left-4 sm:left-6 bg-amber-500 text-black px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold">
                  {caseStudies[activeCase].category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">
                <motion.div
                  key={`content-${activeCase}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
                    {caseStudies[activeCase].title}
                  </h3>
                  <p className="text-amber-600 font-semibold mb-4 sm:mb-6 text-sm sm:text-base">
                    Client: {caseStudies[activeCase].client}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div className="bg-slate-50 rounded-xl p-3 sm:p-4 text-center">
                      <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 mx-auto mb-2" />
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{caseStudies[activeCase].stats.area}</div>
                      <div className="text-xs text-slate-600">Area</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 sm:p-4 text-center">
                      <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 mx-auto mb-2" />
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{caseStudies[activeCase].stats.duration}</div>
                      <div className="text-xs text-slate-600">Duration</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 sm:p-4 text-center">
                      <Award className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 mx-auto mb-2" />
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{caseStudies[activeCase].stats.savings}</div>
                      <div className="text-xs text-slate-600">Savings</div>
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">Challenge</h4>
                      <p className="text-slate-700 text-sm sm:text-base">{caseStudies[activeCase].challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">Solution</h4>
                      <p className="text-slate-700 text-sm sm:text-base">{caseStudies[activeCase].solution}</p>
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">Results</h4>
                      <ul className="space-y-2">
                        {caseStudies[activeCase].results.map((result, idx) => (
                          <li key={idx} className="flex items-start text-slate-700 text-sm sm:text-base">
                            <span className="w-2 h-2 rounded-full bg-green-500 mr-3 mt-1.5 flex-shrink-0"></span>
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Case Study Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {caseStudies.map((study, index) => (
            <motion.button
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              onClick={() => setActiveCase(index)}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`relative rounded-2xl overflow-hidden border-2 transition-all ${
                activeCase === index 
                  ? 'border-amber-500 shadow-xl' 
                  : 'border-slate-200 hover:border-amber-300 shadow-md'
              }`}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 transition-colors ${
                  activeCase === index 
                    ? 'bg-gradient-to-t from-amber-600/80 to-transparent' 
                    : 'bg-gradient-to-t from-black/60 to-transparent'
                }`}></div>
                
                {/* Active Indicator */}
                {activeCase === index && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center"
                  >
                    <Users className="w-5 h-5 text-white" />
                  </motion.div>
                )}
              </div>
              
              <div className="p-3 bg-white">
                <p className="text-sm font-bold text-slate-900 line-clamp-2">{study.title}</p>
                <p className="text-xs text-amber-600 mt-1">{study.category}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}