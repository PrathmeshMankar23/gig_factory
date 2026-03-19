import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Play } from 'lucide-react';

const testimonialVideos = [
  {
    id: '1',
    name: 'Puneet Arora - AMS Project Consultants',
    thumbnail: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80',
  },
  {
    id: '2',
    name: 'Harshad Rajadhyax - Sandstone',
    thumbnail: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
  },
  {
    id: '3',
    name: 'Yayati Kene | Real Estate',
    thumbnail: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80',
  },
  {
    id: '4',
    name: 'Ashish | Construction Expert',
    thumbnail: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80',
  },
  {
    id: '5',
    name: 'Yayati Kene | Real Estate',
    thumbnail: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
  },
];

export function YouTubeShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Professional background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern id="youtube-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1.5" fill="#1e293b"/>
              <circle cx="0" cy="0" r="1" fill="#1e293b"/>
              <circle cx="60" cy="60" r="1" fill="#1e293b"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#youtube-grid)" />
        </svg>
      </div>

      {/* Subtle gradient accents */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-amber-500/8 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-tl from-green-500/8 to-transparent rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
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
            className="h-1 w-24 bg-gradient-to-r from-amber-500 to-yellow-600 mx-auto mb-6 md:mb-8"
          ></motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 md:mb-6 px-4">
            Trusted by hundreds of Construction Industry Professionals
          </h2>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mb-12 md:mb-16">
          {testimonialVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                delay: index * 0.1, 
                duration: 0.5,
                ease: "easeOut"
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group cursor-pointer"
            >
              <motion.div
                animate={{
                  y: hoveredIndex === index ? -6 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                {/* Video Thumbnail */}
                <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={video.thumbnail}
                    alt={video.name}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-300"
                  />
                  
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>

                  {/* Play Button */}
                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.15 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="bg-red-600 w-12 h-12 rounded-full flex items-center justify-center shadow-xl group-hover:bg-red-500 transition-colors">
                      <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                    </div>
                  </motion.div>
                </div>

                {/* Name Label */}
                <motion.div
                  animate={{
                    backgroundColor: hoveredIndex === index ? '#1e40af' : '#1e3a8a',
                  }}
                  transition={{ duration: 0.3 }}
                  className="mt-3 bg-blue-900 text-white text-center py-2 px-3 rounded-lg text-sm font-semibold shadow-md"
                >
                  {video.name}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Separator Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent mb-12"
        />

        {/* Success Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-base md:text-lg text-slate-700 max-w-4xl mx-auto leading-relaxed">
            At GigFactory, our success is measured by the confidence our clients place in us. Across 10+ million sq.ft. of delivered projects, we have partnered with developers, contractors, and consultants to bring clarity, coordination, and intelligence to complex construction projects.
          </p>
        </motion.div>

        {/* Insights & Industry Knowledge Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
            Insights & Industry Knowledge
          </h3>
          
         
        </motion.div>
      </div>
    </section>
  );
}