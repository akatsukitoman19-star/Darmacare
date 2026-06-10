import { Icon } from './Icon';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative side accent sheets */}
      <div className="absolute right-0 bottom-0 w-80 h-120 bg-gold-50/30 rounded-l-3xl -z-10" />
      <div className="absolute left-10 top-1/4 w-96 h-96 bg-gold-100/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-600 uppercase font-bold">
            Visit Our Sanctuary
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-light mt-4 mb-6 leading-tight">
            Contact & Location <br />
            <span className="italic font-normal text-gold-600">Details</span>
          </h2>
          <p className="font-sans text-sm text-gray-500 font-light leading-relaxed max-w-xl mx-auto">
            Find us in the prestigious Banjara Hills district, fully equipped with secure valet parking, lounge areas, and consultations rooms.
          </p>
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: 5 Cols - Detailed clinical metrics cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between text-left">
            <div className="space-y-6">
              
              {/* Card 1: Address */}
              <div className="bg-neutral-50/50 p-6 sm:p-8 rounded-3xl border border-gray-150 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gold-100/45 to-transparent rounded-tr-3xl" />
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-100 text-gold-600 flex items-center justify-center shrink-0 shadow-sm">
                    <Icon name="MapPin" size={16} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-gray-950 uppercase tracking-widest">Clinic Location</h4>
                    <p className="font-sans text-sm font-bold text-gray-900 mt-2">Dermacare Skin Clinic</p>
                    <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed mt-1">
                      Road No. 12, Banjara Hills, <br />
                      Hyderabad, Telangana - 500034 <br />
                      (Opposite Fortune Park Vallabha Hotel)
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Phone & Email */}
              <div className="bg-neutral-50/50 p-6 sm:p-8 rounded-3xl border border-gray-150 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gold-100/45 to-transparent rounded-tr-3xl" />
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-100 text-gold-600 flex items-center justify-center shrink-0 shadow-sm">
                    <Icon name="Phone" size={16} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-gray-950 uppercase tracking-widest">Get in Touch</h4>
                    
                    <div className="mt-3 space-y-2">
                      <p className="text-xs text-gray-400">PATIENT BOOKING SCHEDULER:</p>
                      <a href="tel:+919876543210" className="font-sans text-sm sm:text-md font-bold text-gray-900 hover:text-gold-700 block transition-colors">
                        +91 98765 43210
                      </a>
                    </div>

                    <div className="mt-4 space-y-1">
                      <p className="text-xs text-gray-400 font-light">DIGITAL CORRESPONDENCE:</p>
                      <a href="mailto:info@dermacare.com" className="font-sans text-xs sm:text-sm font-medium text-gold-700 hover:text-gold-900 block transition-colors">
                        info@dermacare.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: Working Timings */}
              <div className="bg-neutral-50/50 p-6 sm:p-8 rounded-3xl border border-gray-150 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gold-100/45 to-transparent rounded-tr-3xl" />
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-100 text-gold-600 flex items-center justify-center shrink-0 shadow-sm">
                    <Icon name="Clock" size={16} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-gray-950 uppercase tracking-widest">Working Hours</h4>
                    <p className="font-sans text-xs sm:text-sm text-gray-900 font-bold mt-2.5">
                      Monday to Saturday:
                    </p>
                    <p className="font-sans text-xs text-gray-500 font-light mt-0.5">
                      09:00 AM – 08:00 PM (Banjara Hills standard slots)
                    </p>
                    <p className="font-sans text-xs text-rose-500 font-medium mt-2">
                      *Sundays Closed for deep-sterile sanitizations.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: 7 Cols - Embed Map */}
          <div className="lg:col-span-7 h-full min-h-[400px]">
            <div className="w-full h-full rounded-[32px] overflow-hidden border border-gold-200 p-2 sm:p-3 bg-white shadow-xl flex flex-col justify-between">
              
              {/* Safe, real Google Maps iframe focused accurately on Banjara Hills Road No 12 */}
              <iframe
                title="Dermacare Skin Clinic Location Banjara Hills Hyderabad"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15228.42398509355!2d78.4223405!3d17.411608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb973fc7ebed3b%3A0x6bbaaa6d49811802!2sRoad%20No.%2012%2C%20Banjara%20Hills%2C%20Hyderabad%2C%20Telangana%20500034!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-[320px] sm:h-[425px] rounded-2xl border-0 bg-neutral-100 shrink-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer"
              />

              {/* Map Footer Helper */}
              <div className="pt-4 px-4 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[11px] font-sans text-gray-500 font-light">Valet parking & secure entry activated</span>
                </div>
                <a
                  href="https://maps.app.goo.gl/uX3L3tB8Zid8BvWJ9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[11px] font-semibold tracking-wider text-gold-600 hover:text-gold-800 uppercase flex items-center gap-1 hover:underline"
                >
                  <span>Open in Navigation Apps</span>
                  <Icon name="ArrowRight" size={11} />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
