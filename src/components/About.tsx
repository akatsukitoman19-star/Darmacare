import { Icon } from './Icon';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Slates */}
      <div className="absolute top-0 left-0 w-80 h-120 bg-gold-50/40 rounded-r-3xl -z-10" />
      <div className="absolute right-0 bottom-10 w-96 h-96 bg-gold-50/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Interactive Image Visual Block */}
          <div className="relative">
            {/* Main Luxury Frame */}
            <div className="relative rounded-3xl overflow-hidden border border-gold-200 p-2 sm:p-4 bg-white shadow-xl">
              <img
                src="/src/assets/images/clinic_interior_1781087990649.png"
                alt="Dermacare Skin Clinic lobby Banjara Hills"
                className="w-full h-[350px] sm:h-[480px] object-cover rounded-2xl transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 text-white text-left">
                <p className="font-serif text-lg font-light italic">"A sanctuary for advanced skincare therapeutic rituals"</p>
                <p className="font-sans text-[10px] tracking-widest uppercase text-gold-300 mt-2">Banjara Hills, Hyderabad Branch</p>
              </div>
            </div>

            {/* Float Badge Experience */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-br from-gold-900 via-gold-800 to-gold-950 text-white rounded-2xl p-6 shadow-xl border border-gold-600/30 hidden sm:block max-w-[200px]">
              <p className="font-serif text-3xl font-light text-gold-200">10+</p>
              <p className="font-sans text-[10px] tracking-widest uppercase text-gold-400 mt-1 font-semibold leading-relaxed">
                Years of Premium Clinical Practice
              </p>
            </div>

            {/* Small decorative ornament */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 border-b-2 border-l-2 border-gold-300 rounded-bl-3xl -z-10 hidden sm:block" />
          </div>

          {/* Right: Rich text branding */}
          <div className="text-left">
            <span className="font-sans text-xs tracking-[0.3em] text-gold-600 uppercase font-black">
              Welcome to Dermacare
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-light mt-4 mb-6 leading-tight">
              Where Science Welcomes <br />
              <span className="italic font-normal text-gold-600">Pure Aesthetic Luxury</span>
            </h2>
            
            <p className="font-sans text-sm text-gray-600 font-light leading-relaxed mb-6">
              Our clinic story began with a singular vision: to establish an ultra-modern dermatology sanctuary in the heart of Hyderabad, rivaling the world-renowned medical spas of Dubai and London. At Dermacare Skin Clinic, we converge advanced FDA-approved scientific breakthroughs with pure therapeutic luxury.
            </p>

            <p className="font-sans text-sm text-gray-600 font-light leading-relaxed mb-8">
              We specialize in clinically treating severe skin, hair, and cosmetic conditions from inside out. Rather than prescribing blanket treatment systems, your journey begins with deep multi-spectrum cellular micro-scans to restore lasting health, pristine textures, and structural facial confidence.
            </p>

            {/* Core Values / Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center shrink-0 border border-gold-100">
                  <Icon name="Award" className="text-gold-600" size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-md font-semibold text-gray-900">Expert Dermatologists</h3>
                  <p className="font-sans text-xs text-gray-500 font-light mt-1">Supervised by MD and Fellowship credentialed top-tier skin clinicians.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center shrink-0 border border-gold-100">
                  <Icon name="Cpu" className="text-gold-600" size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-md font-semibold text-gray-900">Gold-Standard Tech</h3>
                  <p className="font-sans text-xs text-gray-500 font-light mt-1">Utilizing advanced high precision lasers, ultrasound, and diagnostic scans.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center shrink-0 border border-gold-100">
                  <Icon name="HeartPulse" className="text-gold-600" size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-md font-semibold text-gray-900">Bespoke Treatment</h3>
                  <p className="font-sans text-xs text-gray-500 font-light mt-1">Fully tailored parameters based on your skin moisture, oil levels and aging goals.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center shrink-0 border border-gold-100">
                  <Icon name="ShieldCheck" className="text-gold-600" size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-md font-semibold text-gray-900">Immaculate Safety</h3>
                  <p className="font-sans text-xs text-gray-500 font-light mt-1">Strict surgical-grade sanitization protocols for active peace of mind.</p>
                </div>
              </div>
            </div>

            {/* Call Action Link */}
            <div className="border-t border-gray-100 pt-8 flex items-center gap-6">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                  <img src="/src/assets/images/doctor_sarah_1781088005007.png" alt="Doctor Sarah Mehra" className="w-full h-full object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                  <img src="/src/assets/images/doctor_priya_1781088021151.png" alt="Doctor Priya Kapoor" className="w-full h-full object-cover" />
                </div>
              </div>
              <div>
                <p className="font-sans text-xs text-gray-500">Supervised directly by</p>
                <p className="font-serif text-sm font-semibold text-gray-800">10+ Board Certified Trichology & Aesthetic Specialists</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
