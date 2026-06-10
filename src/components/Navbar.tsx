import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';

interface NavbarProps {
  onBookClick: () => void;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Specialists', href: '#specialists' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md/5 border-b border-gold-100 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full border border-gold-400 flex items-center justify-center bg-white transition-colors duration-300 group-hover:bg-gold-50">
                <span className="font-serif text-lg text-gold-600 font-medium">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-widest text-gray-900 uppercase">
                  Dermacare
                </span>
                <span className="font-sans text-[9px] tracking-[0.3em] text-gold-600 uppercase font-semibold">
                  Skin Clinic
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-sans text-xs tracking-widest text-gray-600 hover:text-gold-600 uppercase transition-colors duration-300 font-medium relative py-2 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-gold-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="tel:+919876543210"
                id="header-call-btn"
                className="flex items-center gap-2 font-sans text-xs font-semibold tracking-widest text-gold-700 hover:text-gold-900 transition-colors uppercase border border-gold-300 bg-gold-50/20 px-4 py-2.5 rounded-full"
              >
                <Icon name="Phone" size={14} className="animate-bounce" />
                <span>+91 98765 43210</span>
              </a>
              <button
                onClick={onBookClick}
                id="header-book-btn"
                className="font-sans text-xs font-semibold tracking-widest text-white transition-all bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/20 px-5 py-2.5 rounded-full uppercase"
              >
                Book Appointment
              </button>
            </div>

            {/* Mobile Menu Trigger */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setMobileMenuOpen(true)}
                id="mobile-nav-toggle"
                className="text-gray-800 p-2 hover:text-gold-600 focus:outline-none transition-colors"
                aria-label="Toggle Mobile Menu"
              >
                <Icon name="Menu" size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              id="mobile-nav-drawer"
              className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-full bg-white shadow-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full border border-gold-400 flex items-center justify-center bg-white">
                      <span className="font-serif text-sm text-gold-600">D</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-serif text-sm font-bold tracking-widest text-gray-900 uppercase">
                        Dermacare
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    id="mobile-nav-close"
                    className="text-gray-500 hover:text-gold-600 p-1"
                  >
                    <Icon name="X" size={22} />
                  </button>
                </div>

                {/* Drawer Links */}
                <div className="flex flex-col space-y-4 py-8">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={handleLinkClick}
                      className="font-sans text-sm tracking-widest text-gray-700 hover:text-gold-600 uppercase font-semibold transition-colors duration-200 py-1 border-b border-gray-50 flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <Icon name="ArrowRight" size={14} className="text-gray-300" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Drawer Sticky Info Footer */}
              <div className="border-t border-gray-100 pt-6 space-y-4">
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 w-full font-sans text-xs font-semibold tracking-widest text-gold-700 border border-gold-300 bg-gold-50/30 py-3 rounded-full uppercase"
                >
                  <Icon name="Phone" size={12} />
                  <span>Call: +91 98765 43210</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="flex items-center justify-center gap-2 w-full font-sans text-xs font-semibold tracking-widest text-white bg-gradient-to-r from-gold-600 to-gold-500 py-3 rounded-full uppercase shadow-md shadow-gold-500/10"
                >
                  <Icon name="Calendar" size={12} />
                  <span>Book Appointment</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
