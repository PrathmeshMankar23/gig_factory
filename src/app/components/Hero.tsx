import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface HeroProps {
  onOpenContact: () => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-black to-slate-800">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1769721209842-e46c60e7fbf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25zdHJ1Y3Rpb24lMjBidWlsZGluZyUyMHNpdGV8ZW58MXx8fHwxNzczNjc5NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Construction site"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black"></div>
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-2"
            >
              <span className={`text-3xl font-bold transition-colors ${scrolled ? 'text-amber-600' : 'text-amber-500'}`}>
                Gig<span className={scrolled ? 'text-slate-900' : 'text-white'}>factory</span>
              </span>
              <div className="flex space-x-1 ml-2">
                <span className="text-xl">🇮🇳</span>
                <span className="text-xl">🇬🇧</span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['OUR EXPERTISE', 'PROJECTS'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className={`text-sm font-semibold transition-colors hover:text-amber-500 ${
                    scrolled ? 'text-slate-700' : 'text-gray-200'
                  }`}
                >
                  {item}
                </motion.a>
              ))}
              <motion.button
                onClick={onOpenContact}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className={`text-sm font-semibold transition-colors hover:text-amber-500 ${
                  scrolled ? 'text-slate-700' : 'text-gray-200'
                }`}
              >
                CONTACT
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-slate-900' : 'text-white'
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-md"
          >
            <div className="px-4 py-4 space-y-3">
              {['OUR EXPERTISE', 'PROJECTS'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="block text-slate-700 hover:text-amber-600 transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenContact();
                }}
                className="block text-slate-700 hover:text-amber-600 transition-colors font-medium"
              >
                CONTACT
              </button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 min-h-[calc(100vh-200px)] flex items-center">
        <div className="text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight px-2">
              GLOBAL CAPACITY CENTER
              <br />
              FOR
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600">
                CONSTRUCTION SERVICES
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="space-y-4 md:space-y-6 px-4"
          >
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 font-medium">
              TECHNOLOGY ENABLE PLATFORM FOR
            </p>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white font-semibold">
              Integrated BIM, Planning, Designing and Engineering
            </p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300">
              Project Lifecycle solutions Delivering across 10+ Million Sqft
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 md:mt-12"
          >
            <motion.button
              onClick={onOpenContact}
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(212, 175, 55, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black px-8 sm:px-10 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-bold hover:from-amber-600 hover:to-yellow-700 transition-all shadow-2xl"
            >
              Get Started
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Company Logos Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative z-10 bg-white py-8 border-t-4 border-amber-500 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
          <p className="text-center text-slate-900 font-bold text-sm tracking-wider uppercase">
            Trusted By Industry Leaders
          </p>
        </div>
        
        {/* Scrolling Logos */}
        <div className="relative">
          <div className="flex overflow-hidden">
            <motion.div
              animate={{ x: [0, -1920] }}
              transition={{ 
                duration: 30, 
                repeat: Infinity, 
                ease: 'linear' 
              }}
              className="flex gap-16 items-center px-8"
            >
              {/* Repeat logos twice for seamless loop */}
              {[...Array(2)].map((_, repeatIndex) => (
                <div key={repeatIndex} className="flex gap-16 items-center">
                  {/* Company Logo Placeholders */}
                  <div className="flex-shrink-0 w-40 h-16 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-slate-200 hover:border-amber-500 transition-colors">
                    <span className="text-2xl font-bold text-slate-800">TATA</span>
                  </div>
                  <div className="flex-shrink-0 w-40 h-16 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-slate-200 hover:border-amber-500 transition-colors">
                    <span className="text-2xl font-bold text-slate-800">L&T</span>
                  </div>
                  <div className="flex-shrink-0 w-40 h-16 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-slate-200 hover:border-amber-500 transition-colors">
                    <span className="text-xl font-bold text-slate-800">SHAPOORJI</span>
                  </div>
                  <div className="flex-shrink-0 w-40 h-16 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-slate-200 hover:border-amber-500 transition-colors">
                    <span className="text-2xl font-bold text-slate-800">DLF</span>
                  </div>
                  <div className="flex-shrink-0 w-40 h-16 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-slate-200 hover:border-amber-500 transition-colors">
                    <span className="text-2xl font-bold text-slate-800">GODREJ</span>
                  </div>
                  <div className="flex-shrink-0 w-40 h-16 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-slate-200 hover:border-amber-500 transition-colors">
                    <span className="text-2xl font-bold text-slate-800">OBEROI</span>
                  </div>
                  <div className="flex-shrink-0 w-40 h-16 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-slate-200 hover:border-amber-500 transition-colors">
                    <span className="text-2xl font-bold text-slate-800">LODHA</span>
                  </div>
                  <div className="flex-shrink-0 w-40 h-16 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-slate-200 hover:border-amber-500 transition-colors">
                    <span className="text-2xl font-bold text-slate-800">PRESTIGE</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-amber-500/70 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-amber-500 rounded-full"></div>
        </motion.div>
      </motion.div>
    </div>
  );
}