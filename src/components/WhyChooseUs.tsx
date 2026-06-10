import { useEffect, useState, useRef } from 'react';
import { benefits, stats } from '../data/benefits';
import { Icon } from './Icon';

// Single counter element that counts up when it enters the view
const AnimatedCount = ({ target, suffix, duration = 2000 }: { target: number; suffix: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          let startTimes = 0;
          const step = (timestamp: number) => {
            if (!startTimes) startTimes = timestamp;
            const progress = timestamp - startTimes;
            const percentage = Math.min(progress / duration, 1);
            
            // Handle float values like 4.9
            if (target % 1 !== 0) {
              setCount(parseFloat((percentage * target).toFixed(1)));
            } else {
              setCount(Math.floor(percentage * target));
            }

            if (progress < duration) {
              window.requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [target, duration]);

  return (
    <div ref={elementRef} className="text-4xl sm:text-5xl font-serif text-gold-600 font-bold">
      {count}
      {suffix}
    </div>
  );
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      {/* Absolute decorative backdrops */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-gold-50/30 rounded-full blur-3xl -z-10" />
      <div className="absolute left-10 bottom-0 w-80 h-80 bg-gold-100/10 rounded-full blur-2xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-600 uppercase font-bold">
            Uncompromised Clinical Standards
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-light mt-4 mb-6 leading-tight">
            Why Discerning Clients <br />
            <span className="italic font-normal text-gold-600">Choose Dermacare</span>
          </h2>
          <p className="font-sans text-sm text-gray-500 font-light leading-relaxed max-w-2xl mx-auto">
            From the caliber of our clinical experts to our advanced diagnostics, we guarantee a skincare experience built on safety, high-precision outcomes, and true luxury.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-neutral-50/50 hover:bg-gold-50/30 p-8 rounded-3xl border border-gray-100 hover:border-gold-200 transition-all duration-300 group text-left"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-2xl bg-white border border-gray-150 flex items-center justify-center text-gold-600 shadow-sm group-hover:bg-gold-500 group-hover:text-white group-hover:border-gold-500 transition-all duration-500 mb-6">
                <Icon name={benefit.iconName} size={20} />
              </div>

              {/* Title */}
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-3 group-hover:text-gold-700 transition-colors">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light group-hover:text-gray-650">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stat Counter Blocks Banner */}
        <div className="bg-gradient-to-br from-gold-950 via-gold-900 to-gold-950 rounded-3xl p-8 sm:p-12 text-white border border-gold-600/20 shadow-xl relative overflow-hidden">
          {/* Subtle gold lines inside stat container */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                
                {/* Visual Icon backdrop */}
                <div className="w-10 h-10 rounded-full bg-gold-900/40 flex items-center justify-center border border-gold-500/10 mb-4 text-gold-400">
                  <Icon name={
                    index === 0 ? 'User' :
                    index === 1 ? 'Award' :
                    index === 2 ? 'Sparkles' : 'Star'
                  } size={16} />
                </div>

                {/* Animated counter representation */}
                <AnimatedCount target={stat.numericCount} suffix={stat.suffix} />

                {/* Counter Label */}
                <p className="font-sans text-[10px] sm:text-xs tracking-widest text-gold-300 uppercase font-semibold mt-2.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Luxury backdrop blurred circles */}
          <div className="absolute -left-16 -top-16 w-48 h-48 bg-gold-500/10 rounded-full blur-3xl" />
          <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-gold-400/10 rounded-full blur-3xl" />
        </div>

      </div>
    </section>
  );
}
