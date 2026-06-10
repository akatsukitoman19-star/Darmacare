import { services } from '../data/services';
import { Service } from '../types';
import { Icon } from './Icon';

interface ServicesProps {
  onSelectService: (service: Service) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="py-24 bg-gold-50/20 relative">
      {/* Decorative ornaments */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-200/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-600 uppercase font-bold">
            Clinic Treatment Catalogue
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-light mt-4 mb-6 leading-tight">
            Advanced Clinical & <br />
            <span className="italic font-normal text-gold-600">Aesthetic Treatments</span>
          </h2>
          <p className="font-sans text-sm text-gray-500 font-light leading-relaxed max-w-2xl mx-auto">
            Explore our curated menu of targeted remedies, utilizing scientific protocols and cutting-edge certified devices to nurture glowing facial clarity, volume density, and scalp revival.
          </p>
        </div>

        {/* 10 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative bg-white rounded-3xl p-6 sm:p-8 border border-gold-100/60 hover:border-gold-300 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-500/5 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Icon Circle block representation */}
                <div className="w-12 h-12 rounded-full bg-gold-50 border border-gold-100 flex items-center justify-center text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-all duration-500 ease-out mb-6 shadow-sm">
                  <Icon name={service.iconName} size={20} />
                </div>

                {/* Card Title */}
                <h3 className="font-serif text-xl font-bold tracking-tight text-gray-900 group-hover:text-gold-700 transition-colors duration-300 mb-3 text-left">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="font-sans text-xs sm:text-sm text-gray-500 group-hover:text-gray-600 font-light leading-relaxed mb-6 text-left">
                  {service.shortDescription}
                </p>
              </div>

              {/* Action Trigger */}
              <div className="border-t border-gray-50 pt-5 flex items-center justify-between">
                <span className="font-sans text-[10px] tracking-wider text-gray-400 font-medium uppercase group-hover:text-gold-600 transition-colors">
                  Duration: {service.duration}
                </span>
                <button
                  onClick={() => onSelectService(service)}
                  className="font-sans text-xs tracking-widest text-gold-600 group-hover:text-gold-700 hover:underline uppercase font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <span>Learn More</span>
                  <Icon name="ArrowRight" size={12} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
              </div>

              {/* Elegant Gold Top Corner Highlight */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-100/10 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Dynamic Trust footer disclaimer */}
        <div className="mt-16 text-center border border-gold-400/20 bg-gold-50/10 p-5 rounded-2xl max-w-2xl mx-auto">
          <p className="font-sans text-xs text-gold-700 italic">
            *Unsure which treatment fits your skin? Our dermatologists conduct detailed skin diagnostics during your first appointment to map the perfect program.
          </p>
        </div>

      </div>
    </section>
  );
}
