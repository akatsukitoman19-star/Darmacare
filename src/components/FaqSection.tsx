import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { faqs } from '../data/faqs';
import { Icon } from './Icon';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-24 bg-gold-50/20 relative">
      <div className="absolute top-0 right-0 w-80 h-100 bg-gold-100/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-600 uppercase font-bold">
            Skincare Insights & Answers
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 font-light mt-4 mb-6 leading-tight">
            Frequently Asked <br />
            <span className="italic font-normal text-gold-600">Questions</span>
          </h2>
          <p className="font-sans text-sm text-gray-500 font-light leading-relaxed max-w-xl mx-auto">
            Find immediate guidelines on clinical safety, session timings, laser approvals, and customized skin consultations.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-gold-300 shadow-lg shadow-gold-500/5' : 'border-gray-150'
                }`}
              >
                {/* Trigger Header */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 sm:py-6 text-left flex items-center justify-between gap-4 font-serif text-md sm:text-lg font-bold text-gray-900 transition-colors hover:text-gold-700 bg-white"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                    isOpen ? 'border-gold-300 bg-gold-50 text-gold-700 rotate-180' : 'border-gray-100 text-gray-400'
                  }`}>
                    <Icon name="ChevronDown" size={16} />
                  </span>
                </button>

                {/* Expendable body container */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-gray-50/50">
                        <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light text-left">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still Have Queries Quick-Portal */}
        <div className="mt-12 text-center bg-white border border-gold-200 p-6 sm:p-8 rounded-3xl shadow-sm space-y-4 max-w-2xl mx-auto">
          <p className="font-serif text-lg font-bold text-gray-950">Have a specific skin query not listed?</p>
          <p className="font-sans text-xs text-gray-500 max-w-lg mx-auto leading-relaxed">
            Send our front desk a direct message. Our clinical co-ordinators operate 24/7 to resolve safety concerns directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 font-sans text-xs font-semibold tracking-widest text-[#25D366] border border-[#25D366]/40 hover:bg-[#25D366]/5 px-5 py-3 rounded-full uppercase transition-colors"
            >
              <Icon name="MessageCircle" size={14} />
              <span>Ask on WhatsApp</span>
            </a>
            <a
              href="#booking-section"
              className="flex items-center justify-center gap-2 font-sans text-xs font-semibold tracking-widest text-white bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 px-5 py-3 rounded-full uppercase transition-colors shadow-lg shadow-gold-500/10"
            >
              <Icon name="Calendar" size={14} />
              <span>Request Consultation</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
