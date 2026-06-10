import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';

export default function FloatingWhatsapp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show a cozy tooltip shortly after entry to catch the patient's eye
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4500);

    // Hide it again shortly to keep the screen pristine
    const closeTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 10000);

    return () => {
      clearTimeout(timer);
      clearTimeout(closeTimer);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 select-none">
      
      {/* Interactive Tooltip popup */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white text-gray-800 px-4 py-3 rounded-2xl shadow-xl border border-gold-100 text-xs text-left max-w-[240px] relative hidden sm:block font-sans"
          >
            {/* Soft gold point indicator */}
            <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-white border-r border-b border-gold-100 rotate-45" />
            
            <div className="flex items-start gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] mt-0.5 shrink-0 animate-ping" />
              <div>
                <p className="font-semibold text-gray-900 leading-normal">Online Coordinator</p>
                <p className="text-gray-500 font-light mt-0.5 leading-relaxed">
                  Hi! Send a WhatsApp text to coordinate a slot instantly.
                </p>
              </div>
            </div>
            
            {/* Close visual indicator */}
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-1.5 right-1.5 text-gray-300 hover:text-gray-600 p-0.5"
              aria-label="Close tooltip"
            >
              <Icon name="X" size={10} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main WhatsApp Button */}
      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp-btn"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center animate-pulse-slow shadow-2xl active:scale-95 transition-transform duration-300 relative group"
        aria-label="Direct Chat on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
      >
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 -z-10 group-hover:scale-110 transition-transform" />
        <Icon name="MessageCircle" className="w-7 h-7 stroke-[1.8] fill-white" />
        
        {/* Subtle decorative dot notifications */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-rose-500 border-2 border-white rounded-full flex items-center justify-center text-[7px] font-bold text-white leading-none">
          1
        </span>
      </motion.a>
    </div>
  );
}
