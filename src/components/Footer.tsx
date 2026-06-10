import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 400) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-white relative border-t border-gold-900/40">
      
      {/* Top Footer Section: newsletter banner inside footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-white/5 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-r from-gold-950/40 to-neutral-900/60 p-8 sm:p-12 rounded-[32px] border border-gold-800/10">
          <div className="lg:col-span-6 text-left space-y-2">
            <span className="font-sans text-[10px] tracking-widest text-gold-400 uppercase font-black">Clinical Newsletter</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-light">Join the Dermacare Circle</h3>
            <p className="font-sans text-xs sm:text-sm text-gray-400 font-light max-w-lg leading-relaxed mt-2">
              Subscribe to discover safety updates, skin-barrier maintenance tutorials, and priority notifications for medical checkups.
            </p>
          </div>

          <div className="lg:col-span-6 w-full">
            <form onSubmit={handleSubscribe} className="relative w-full max-w-md lg:ml-auto">
              {subscribed ? (
                <div className="bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-medium flex items-center gap-3">
                  <Icon name="Check" size={16} />
                  <span>Success! You have entered the premium Dermacare circle.</span>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-grow font-sans text-xs sm:text-sm text-white pl-5 pr-4 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl outline-none focus:border-gold-500 transition-all"
                  />
                  <button
                    type="submit"
                    id="submit-newsletter"
                    className="font-sans text-xs sm:text-sm font-semibold tracking-widest text-white hover:text-gold-950 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-300 hover:to-gold-200 px-6 py-3.5 rounded-2xl uppercase transition-all whitespace-nowrap active:scale-95 duration-200"
                  >
                    Subscribe
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main Grid: links maps */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Col 1: Logo & story block */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-gold-400 flex items-center justify-center bg-white">
                <span className="font-serif text-lg text-gold-600 font-bold">D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-widest text-white uppercase">
                  Dermacare
                </span>
                <span className="font-sans text-[9px] tracking-[0.3em] text-gold-400 uppercase font-semibold">
                  Skin Clinic
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
              Dermacare Skin Clinic is the leading luxury aesthetic medical sanctuary in Hyderabad, offering US-FDA approved technologies and custom care.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3.5 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/10 text-gray-400 hover:text-gold-300 hover:border-gold-400 flex items-center justify-center transition-all bg-white/5 hover:scale-105" aria-label="Instagram Profile">
                <span className="font-sans text-[11px] font-bold">IG</span>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/10 text-gray-400 hover:text-gold-300 hover:border-gold-400 flex items-center justify-center transition-all bg-white/5 hover:scale-105" aria-label="Facebook Profile">
                <span className="font-sans text-[11px] font-bold">FB</span>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/10 text-gray-400 hover:text-gold-300 hover:border-gold-400 flex items-center justify-center transition-all bg-white/5 hover:scale-105" aria-label="YouTube Channel">
                <span className="font-sans text-[11px] font-bold">YT</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/10 text-gray-400 hover:text-gold-300 hover:border-gold-400 flex items-center justify-center transition-all bg-white/5 hover:scale-105" aria-label="LinkedIn Company">
                <span className="font-sans text-[11px] font-bold">LN</span>
              </a>
            </div>
          </div>

          {/* Col 2: Services short index */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-gold-400 uppercase">Premium Services</h4>
            <ul className="space-y-2.5 font-sans text-xs text-gray-400 font-light">
              <li><a href="#services" className="hover:text-gold-300 transition-colors">Acne Program Therapeutics</a></li>
              <li><a href="#services" className="hover:text-gold-300 transition-colors">Laser Hyper-Pigmentation Removal</a></li>
              <li><a href="#services" className="hover:text-gold-300 transition-colors">Premium Vortex HydraFacial</a></li>
              <li><a href="#services" className="hover:text-gold-300 transition-colors">Triple-Wavelength Laser Hair Removal</a></li>
              <li><a href="#services" className="hover:text-gold-300 transition-colors">Therapeutic PRP Hair Restorations</a></li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-gold-400 uppercase">Quick Navigation</h4>
            <ul className="space-y-3 font-sans text-xs text-gray-400 font-light">
              <li><a href="#home" className="hover:text-gold-300 transition-colors">Home Portal</a></li>
              <li><a href="#about" className="hover:text-gold-300 transition-colors">Story & Infrastructure</a></li>
              <li><a href="#services" className="hover:text-gold-300 transition-colors">Clinical Treatments</a></li>
              <li><a href="#specialists" className="hover:text-gold-300 transition-colors">Dermatologists Team</a></li>
              <li><a href="#faq" className="hover:text-gold-300 transition-colors">FAQ Support Desk</a></li>
            </ul>
          </div>

          {/* Col 4: Contact details summary */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-gold-400 uppercase">Headquarters</h4>
            <div className="space-y-3 font-sans text-xs text-gray-400 leading-relaxed font-light">
              <p className="flex items-start gap-2.5">
                <Icon name="MapPin" size={14} className="text-gold-400 mt-0.5 shrink-0" />
                <span>Road No. 12, Banjara Hills, Hyderabad, Telangana, 500034</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Icon name="Phone" size={14} className="text-gold-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-gold-300 transition-colors">+91 98765 43210</a>
              </p>
              <p className="flex items-center gap-2.5">
                <Icon name="Mail" size={14} className="text-gold-400 shrink-0" />
                <a href="mailto:info@dermacare.com" className="hover:text-gold-300 transition-colors">info@dermacare.com</a>
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright & Back-to-Top bar */}
      <div className="bg-neutral-950/90 border-t border-white/5 relative z-10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[11px] text-gray-500 font-light">
            © 2026 Dermacare Skin Clinic. All rights reserved. Managed under strict MD safety audits.
          </p>
          
          <div className="flex gap-6 font-sans text-[11px] text-gray-500 font-light">
            <a href="#home" className="hover:text-gold-300 transition-colors">Terms of Care</a>
            <a href="#home" className="hover:text-gold-300 transition-colors">Privacy Policy</a>
            <a href="#home" className="hover:text-gold-350 transition-colors">Surgical Guidelines</a>
          </div>
        </div>
      </div>

      {/* Floating/Bottom "Back to Top" visual */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          id="back-to-top-btn"
          className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full border border-gold-400/30 text-gold-400 bg-neutral-900/90 hover:bg-gold-600 hover:text-white transition-all flex items-center justify-center cursor-pointer shadow-lg hover:shadow-gold-500/20 active:scale-95"
          aria-label="Scroll back to top"
        >
          <Icon name="ArrowUp" size={16} />
        </button>
      )}

    </footer>
  );
}
