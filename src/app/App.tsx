import { useState } from 'react';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Lifecycle } from './components/Lifecycle';
import { Advantages } from './components/Advantages';
import { YouTubeShowcase } from './components/YouTubeShowcase';
import { CaseStudies } from './components/CaseStudies';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      {/* Global Professional Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.015] pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="global-construction-grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="1" fill="#1e293b"/>
              <circle cx="0" cy="0" r="1" fill="#1e293b"/>
              <circle cx="100" cy="0" r="1" fill="#1e293b"/>
              <circle cx="0" cy="100" r="1" fill="#1e293b"/>
              <circle cx="100" cy="100" r="1" fill="#1e293b"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#global-construction-grid)" />
        </svg>
      </div>

      {/* Subtle animated gradient orbs */}
      <div className="fixed top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s' }}></div>
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-green-500/5 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '10s' }}></div>

      <div className="relative z-10">
        <Hero onOpenContact={() => setIsContactOpen(true)} />
        <Services onOpenContact={() => setIsContactOpen(true)} />
        <Lifecycle onOpenContact={() => setIsContactOpen(true)} />
        <Advantages onOpenContact={() => setIsContactOpen(true)} />
        <YouTubeShowcase />
        <CaseStudies />
        <CTA onOpenContact={() => setIsContactOpen(true)} />
        <Footer />
      </div>
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}