import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: '/src/assets/images/hero_skincare_1781087973335.png',
      caption: 'Science meets luxury skincare'
    },
    {
      image: '/src/assets/images/clinic_interior_1781087990649.png',
      caption: 'Welcome to our premium wellness sanctuary'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section id="home" className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden pt-16">
      {/* Background Slideshow with deep luxury overlay */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.65, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url('${slides[currentSlide].image}')` }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        {/* Soft designer vignettes for AAA accessibility text-contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
      </div>

      {/* Floating Abstract Luxury Elements */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-gold-300/5 rounded-full blur-3xl" />

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full flex flex-col justify-between min-h-[calc(100vh-4rem)]">
        {/* Main Header / Info */}
        <div className="my-auto max-w-3xl text-left">
          {/* Top category label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 border border-gold-400/30 bg-gold-950/40 backdrop-blur-md px-4 py-1.5 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
            <span className="font-sans text-[10px] sm:text-xs tracking-[0.2em] font-medium text-gold-300 uppercase">
              Now in Hyderabad • Banjara Hills
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight text-white leading-tight mb-6"
          >
            Reveal Your <br />
            <span className="italic font-normal text-gold-200">Best Skin</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-sans text-lg sm:text-xl text-gray-300 font-light tracking-wide max-w-2xl mb-10 leading-relaxed"
          >
            Advanced Dermatology & Aesthetic Care. Experience medical-grade clinical precision and bespoke skin treatments designed for safety, glow, and long-term cellular health.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <button
              onClick={onBookClick}
              id="hero-book-now"
              className="group font-sans text-xs tracking-[0.2em] font-semibold text-white bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 px-8 py-4.5 rounded-full uppercase transition-all shadow-xl shadow-gold-500/10 hover:shadow-gold-500/35 flex items-center justify-center gap-3 active:scale-95"
            >
              <span>Book Appointment</span>
              <Icon name="Calendar" size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="tel:+919876543210"
              id="hero-call-now"
              className="font-sans text-xs tracking-[0.2em] font-semibold text-white hover:text-gold-200 bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 hover:border-gold-300/40 px-8 py-4.5 rounded-full uppercase transition-all flex items-center justify-center gap-3 sm:w-auto"
            >
              <Icon name="Phone" size={14} className="text-gold-400 animate-pulse" />
              <span>Call +91 98765 43210</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/10 bg-black/30 backdrop-blur-sm p-4 sm:p-6 rounded-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-950/80 border border-gold-400/30 flex items-center justify-center shrink-0">
              <Icon name="Award" className="text-gold-400" size={18} />
            </div>
            <div>
              <p className="font-serif text-sm font-semibold text-white">Board Certified</p>
              <p className="font-sans text-[10px] tracking-wider text-gray-400 uppercase">Dermatologists</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-950/80 border border-gold-400/30 flex items-center justify-center shrink-0">
              <Icon name="ShieldCheck" className="text-gold-400" size={18} />
            </div>
            <div>
              <p className="font-serif text-sm font-semibold text-white">US-FDA Approved</p>
              <p className="font-sans text-[10px] tracking-wider text-gray-400 uppercase">Premium Tech</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-950/80 border border-gold-400/30 flex items-center justify-center shrink-0">
              <Icon name="HeartPulse" className="text-gold-400" size={18} />
            </div>
            <div>
              <p className="font-serif text-sm font-semibold text-white">Bespoke Therapies</p>
              <p className="font-sans text-[10px] tracking-wider text-gray-400 uppercase">Tailor Designed</p>
            </div>
          </div>

          <div className="flex items-center gap-3 col-span-2 md:col-span-1">
            <div className="w-10 h-10 rounded-full bg-gold-950/80 border border-gold-400/30 flex items-center justify-center shrink-0">
              <Icon name="Star" className="text-gold-400" size={18} />
            </div>
            <div>
              <p className="font-serif text-sm font-semibold text-white">4.9 Star Rating</p>
              <p className="font-sans text-[10px] tracking-wider text-gray-400 uppercase">5,000+ Satisfied Patients</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Elegant scroll hint loop */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block z-20">
        <a href="#about" aria-label="Scroll down to About Section" className="flex flex-col items-center gap-2 group text-white/50 hover:text-gold-300 transition-colors">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-5 h-8 border border-white/30 rounded-full flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-gold-400"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
