import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonials } from '../data/testimonials';
import { Icon } from './Icon';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative luxury abstract circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] border border-gold-100 rounded-full -z-10 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] border border-dashed border-gold-200/50 rounded-full -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-600 uppercase font-bold">
            Real Patient Journeys
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-light mt-4 mb-6 leading-tight">
            Loved By Discriminating <br />
            <span className="italic font-normal text-gold-600">Skincare Patients</span>
          </h2>
          <p className="font-sans text-sm text-gray-500 font-light leading-relaxed max-w-2xl mx-auto">
            Read stories of clients who recovered active skin barrier functions and established full aesthetic confidence at our Hyderabad branch.
          </p>
        </div>

        {/* Carousel Content block */}
        <div className="relative max-w-3xl mx-auto px-4 sm:px-12 py-10">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="text-center"
            >
              {/* Large gold quotes icon */}
              <div className="flex justify-center mb-6 text-gold-300">
                <Icon name="MessageSquare" size={38} className="stroke-[1.5]" />
              </div>

              {/* Patient Review Content */}
              <blockquote className="font-serif text-lg sm:text-2xl text-gray-800 leading-relaxed font-light italic mb-8">
                "{testimonials[activeIndex].review}"
              </blockquote>

              {/* Star Rating Panel */}
              <div className="flex justify-center gap-1 mb-6 text-amber-400">
                {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                  <Icon key={i} name="Star" size={16} className="fill-current" />
                ))}
              </div>

              {/* Patient Profile */}
              <div className="flex flex-col items-center">
                {/* Simulated high-quality avatar */}
                <div className="w-14 h-14 rounded-full border-2 border-gold-400 p-0.5 overflow-hidden mb-3 bg-gold-50">
                  <img
                    src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${testimonials[activeIndex].avatarSeed}`}
                    alt={testimonials[activeIndex].name}
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-md font-bold text-gray-900">{testimonials[activeIndex].name}</h4>
                  <p className="font-sans text-[10px] sm:text-xs text-gold-600 tracking-wider font-semibold uppercase mt-0.5">
                    Patient for: {testimonials[activeIndex].treatment}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Left Arrow button */}
          <button
            onClick={handlePrev}
            id="testimonial-prev"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-gold-200 hover:border-gold-500 text-gray-400 hover:text-gold-700 bg-white flex items-center justify-center shadow-md transition-all active:scale-95 cursor-pointer z-10"
            aria-label="Previous Testimonial"
          >
            <Icon name="ArrowRight" className="rotate-180" size={18} />
          </button>

          {/* Slider Right Arrow button */}
          <button
            onClick={handleNext}
            id="testimonial-next"
            className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-gold-200 hover:border-gold-500 text-gray-400 hover:text-gold-700 bg-white flex items-center justify-center shadow-md transition-all active:scale-95 cursor-pointer z-10"
            aria-label="Next Testimonial"
          >
            <Icon name="ArrowRight" size={18} />
          </button>
        </div>

        {/* Bullet Pagination Indicators */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'w-8 bg-gold-600' : 'bg-gold-200 hover:bg-gold-400'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
