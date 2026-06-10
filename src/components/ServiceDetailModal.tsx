import { motion, AnimatePresence } from 'motion/react';
import { Service } from '../types';
import { Icon } from './Icon';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
  onBookNow: (serviceTitle: string) => void;
}

export default function ServiceDetailModal({ service, onClose, onBookNow }: ServiceDetailModalProps) {
  if (!service) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop overlay closely designed */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Modal core window */}
        <motion.div
          initial={{ scale: 0.95, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 15, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="relative bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden z-10 border border-gold-100 max-h-[90vh] flex flex-col text-left"
        >
          {/* Header Cover Bar with Subtle Ornaments */}
          <div className="bg-gradient-to-r from-gold-50 via-gold-100/50 to-white px-6 py-6 border-b border-gold-100/50 flex justify-between items-center sticky top-0 bg-white">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gold-500 text-white flex items-center justify-center shadow-md shadow-gold-500/10">
                <Icon name={service.iconName} size={22} />
              </div>
              <div>
                <span className="font-sans text-[9px] tracking-[0.3em] text-gold-600 uppercase font-black">
                  Premium Skincare Treatment
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-gray-900 font-bold tracking-tight mt-0.5">
                  {service.title}
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              id="service-modal-close"
              className="w-10 h-10 rounded-full hover:bg-gold-50 text-gray-400 hover:text-gold-700 flex items-center justify-center transition-colors border border-gray-100"
              aria-label="Close details"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          {/* Modal Content Scroll Area */}
          <div className="p-6 overflow-y-auto space-y-6">
            
            {/* Long detailed medical description */}
            <div className="space-y-3">
              <h4 className="font-serif text-sm font-semibold tracking-wider text-gray-400 uppercase">Treatment Overview</h4>
              <p className="font-sans text-sm text-gray-600 leading-relaxed font-light">
                {service.longDescription}
              </p>
            </div>

            {/* Quick specifications grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gold-50/40 p-5 rounded-2xl border border-gold-100/30">
              <div className="flex items-start gap-3">
                <Icon name="Clock" className="text-gold-600 mt-0.5 shrink-0" size={16} />
                <div>
                  <h5 className="font-serif text-xs font-semibold text-gray-900">Session Duration</h5>
                  <p className="font-sans text-xs text-gray-500 mt-0.5">{service.duration}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon name="User" className="text-gold-600 mt-0.5 shrink-0" size={16} />
                <div>
                  <h5 className="font-serif text-xs font-semibold text-gray-900">Recommended Suitability</h5>
                  <p className="font-sans text-xs text-gray-500 mt-0.5 leading-relaxed">{service.suitability}</p>
                </div>
              </div>
            </div>

            {/* Structured Treatment Benefits list */}
            <div className="space-y-4">
              <h4 className="font-serif text-sm font-semibold tracking-wider text-gray-400 uppercase">Key Clinical Benefits</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon name="Check" size={11} className="stroke-[3]" />
                    </span>
                    <span className="font-sans text-xs text-gray-600 font-light leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust disclaimer badge note */}
            <div className="flex items-start gap-3.5 p-4 border border-gold-150 rounded-2xl bg-white shadow-inner sm:p-5">
              <Icon name="ShieldCheck" className="text-emerald-500 shrink-0 mt-0.5" size={18} />
              <p className="font-sans text-[11px] text-gray-500 leading-relaxed font-light">
                *Note: All clinical therapies are performed with high-end certified sterilizations in Banjara Hills, Hyderabad branch using FDA-approved therapeutic systems. Individual clinical results might present subtle density variations.
              </p>
            </div>

          </div>

          {/* Footer scheduling operations buttons */}
          <div className="px-6 py-5 bg-gray-50/60 border-t border-gray-100 flex flex-col sm:flex-row gap-3 sm:justify-end sticky bottom-0">
            <button
              onClick={onClose}
              id="service-modal-cancel"
              className="font-sans text-xs tracking-widest font-semibold text-gray-500 hover:text-gray-800 transition-colors bg-white hover:bg-gray-100 border border-gray-200 px-5 py-3 rounded-full uppercase"
            >
              Close Window
            </button>
            <button
              onClick={() => {
                onBookNow(service.title);
              }}
              id="service-modal-book-direct"
              className="font-sans text-xs tracking-widest font-semibold text-white bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 px-6 py-3 rounded-full uppercase shadow-lg shadow-gold-500/15 flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <Icon name="Calendar" size={14} />
              <span>Book Therapy Now</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
