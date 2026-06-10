import { specialists } from '../data/specialists';
import { Doctor } from '../types';
import { Icon } from './Icon';

interface SpecialistsProps {
  onConsultDoctor: (doctorName: string) => void;
}

export default function Specialists({ onConsultDoctor }: SpecialistsProps) {
  return (
    <section id="specialists" className="py-24 bg-gold-50/10 relative overflow-hidden">
      {/* Decorative vertical divider line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold-200/30 to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-600 uppercase font-bold">
            Board-Certified Medical Team
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-light mt-4 mb-6 leading-tight">
            Meet Our Preeminent <br />
            <span className="italic font-normal text-gold-600">Skin Specialists</span>
          </h2>
          <p className="font-sans text-sm text-gray-500 font-light leading-relaxed max-w-2xl mx-auto">
            Led by gold-medalist leaders and European fellows, our medical team participates in continuous clinical research to provide patients with flawless results.
          </p>
        </div>

        {/* 3 Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {specialists.map((dr) => (
            <div
              key={dr.id}
              className="bg-white rounded-[32px] overflow-hidden border border-gold-100/50 hover:border-gold-300 shadow-xl shadow-gray-500/5 hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-500 hover:-translate-y-2 group flex flex-col justify-between"
            >
              {/* Doctor Photo Section with Subtle zoom effect */}
              <div className="relative overflow-hidden aspect-square h-80 w-full bg-gray-100">
                <img
                  src={dr.photoUrl}
                  alt={dr.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

                {/* Vertical gold branding trim */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-gold-300 px-3 py-1 rounded-full">
                  <span className="font-sans text-[9px] tracking-widest text-gold-700 uppercase font-bold">
                    {dr.experience.split(' ')[0]} Active Exp
                  </span>
                </div>
              </div>

              {/* Doctor Details Body */}
              <div className="p-8 text-left flex-grow flex flex-col justify-between">
                
                <div>
                  {/* Doctor Title and Name */}
                  <span className="font-sans text-[10px] tracking-widest text-gold-600 uppercase font-bold block mb-1">
                    {dr.title.toUpperCase()}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-gray-900 group-hover:text-gold-700 transition-colors duration-300">
                    {dr.name}
                  </h3>

                  {/* Accreditations / Degrees */}
                  <p className="font-sans text-xs text-gray-400 font-medium mt-1 mb-4">
                    {dr.qualification}
                  </p>

                  <div className="h-[1px] bg-gold-100/60 my-4" />

                  {/* Philosophy Quote */}
                  <p className="font-sans text-xs text-gray-500 italic leading-relaxed font-light mb-6">
                    "{dr.philosophy}"
                  </p>

                  {/* Scientific Sub-domains */}
                  <div className="space-y-2 mb-6">
                    <p className="font-serif text-xs font-semibold text-gray-800 tracking-wider">CORE FOCUS AREAS:</p>
                    <div className="flex flex-wrap gap-2">
                      {dr.specialties.map((spec, i) => (
                        <span
                          key={i}
                          className="font-sans text-[10px] tracking-wider bg-gold-50/50 text-gold-700 border border-gold-100 px-2.5 py-1 rounded-full font-medium"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Consultation Booking Button */}
                <button
                  onClick={() => onConsultDoctor(dr.name)}
                  className="w-full font-sans text-xs tracking-widest font-semibold text-white bg-gradient-to-r from-gold-950 via-gold-900 to-gold-950 hover:from-gold-600 hover:to-gold-500 py-3.5 rounded-full uppercase shadow-lg shadow-gold-950/10 hover:shadow-gold-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 mt-4"
                >
                  <Icon name="Calendar" size={13} />
                  <span>Book Consultation</span>
                </button>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom micro note */}
        <p className="font-sans text-xs text-gray-400 italic mt-12 text-center">
          *All our specialists are actively registered with standard Medical Councils and hold valid post-graduate clinical degrees in Dermatology.
        </p>

      </div>
    </section>
  );
}
