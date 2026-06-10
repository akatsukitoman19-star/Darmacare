import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mimic premium skin assets initialization
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          id="global-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
        >
          <div className="relative flex flex-col items-center">
            {/* Elegant luxury circular frame */}
            <motion.div
              initial={{ rotate: 0, scale: 0.9, opacity: 0.3 }}
              animate={{ rotate: 360, scale: 1, opacity: 1 }}
              transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
              className="w-24 h-24 border border-gold-300 rounded-full border-t-gold-600 border-r-gold-300 border-b-gold-200"
            />
            
            {/* Central static elegant monogram */}
            <div className="absolute top-7 font-serif text-2xl tracking-widest text-gold-600">
              D
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-8 text-center"
            >
              <h1 className="font-serif text-2xl tracking-[0.2em] text-gray-900 uppercase">
                Dermacare
              </h1>
              <p className="font-sans text-xs tracking-[0.3em] text-gold-600 uppercase mt-2">
                Skin Clinic
              </p>
            </motion.div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-[1px] bg-gold-400 mt-6"
            />
            
            <p className="font-sans text-[10px] tracking-widest text-gray-400 uppercase mt-3 animate-pulse">
              Loading Luxury Skincare Experience
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
