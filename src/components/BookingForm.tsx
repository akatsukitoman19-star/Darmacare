import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';
import { services } from '../data/services';

interface BookingFormProps {
  presetTreatment: string;
  presetDoctor: string;
  onClearPresets: () => void;
}

export default function BookingForm({ presetTreatment, presetDoctor, onClearPresets }: BookingFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    treatment: '',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  // Settle presets if passed down from other sections
  useEffect(() => {
    if (presetTreatment) {
      setFormData((prev) => ({ ...prev, treatment: presetTreatment }));
    }
    if (presetDoctor) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message 
          ? prev.message + `\nRequested consulting doctor: ${presetDoctor}`
          : `Requested consulting doctor: ${presetDoctor}`
      }));
    }
  }, [presetTreatment, presetDoctor]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check validation briefly
    if (!formData.fullName || !formData.mobileNumber || !formData.email || !formData.treatment || !formData.preferredDate || !formData.preferredTime) {
      return;
    }

    setSubmitting(true);

    // Mimic secure server submission
    setTimeout(() => {
      // Generate a luxury booking booking receipt code
      const randNum = Math.floor(1000 + Math.random() * 9000);
      setConfirmationCode(`DC-HYD-${randNum}`);
      setSubmitting(false);
      setIsSubmitted(true);
      onClearPresets(); // clean parent presets
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      mobileNumber: '',
      email: '',
      treatment: '',
      preferredDate: '',
      preferredTime: '',
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <section id="booking-section" className="py-24 bg-gradient-to-b from-white to-gold-50/20 relative">
      <div className="absolute top-10 right-0 w-80 h-80 bg-gold-200/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[40px] shadow-2xl border border-gold-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left 5 Columns: The Luxury Welcome & Experience Roadmap */}
            <div className="lg:col-span-5 bg-gradient-to-br from-gold-950 via-gold-900 to-gold-950 p-8 sm:p-12 text-white flex flex-col justify-between text-left relative overflow-hidden">
              {/* Inner ambient glow */}
              <div className="absolute right-0 bottom-0 w-80 h-80 bg-gold-400/10 rounded-full blur-3xl" />
              
              <div className="relative z-10 space-y-8">
                <div>
                  <span className="font-sans text-xs tracking-[0.3em] text-gold-300 uppercase font-bold">
                    Bespoke Consultation
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-white font-light mt-3 leading-tight">
                    Plan Your Skin <br />
                    <span className="italic font-normal text-gold-200">Transformation</span>
                  </h2>
                </div>

                {/* Treatment Journey Map */}
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-gold-900 border border-gold-500/30 flex items-center justify-center shrink-0 font-serif text-gold-300 text-xs font-semibold">
                      1
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-white">Advanced Micro-Diagnostics</h4>
                      <p className="font-sans text-xs text-slate-300 font-light mt-1">We perform a multi-spectrum UV laser scan to diagnose underlying skin tissue hydration and hyperpigmentation thresholds.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-gold-900 border border-gold-500/30 flex items-center justify-center shrink-0 font-serif text-gold-300 text-xs font-semibold">
                      2
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-white">Bespoke Protocol Blueprint</h4>
                      <p className="font-sans text-xs text-slate-300 font-light mt-1">Our board-certified dermatologists design a fully personalized skin-barrier reconstruction treatment suite and nutrition list.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-gold-900 border border-gold-500/30 flex items-center justify-center shrink-0 font-serif text-gold-300 text-xs font-semibold">
                      3
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-white">Seamless Treatment Cycle</h4>
                      <p className="font-sans text-xs text-slate-300 font-light mt-1">Treatments are scheduled and comfortable, supervised directly under sanitizations with premium European care products.</p>
                    </div>
                  </div>
                </div>

                {/* Secure Badge */}
                <div className="flex items-center gap-3 p-4 bg-gold-950/50 border border-gold-500/10 rounded-2xl">
                  <Icon name="ShieldCheck" className="text-gold-400 shrink-0" size={18} />
                  <p className="font-sans text-[11px] text-slate-300 leading-normal">
                    This booking coordinates with our clinical operations suite directly. No upfront costs or secrets cards required. Paid fully during visit.
                  </p>
                </div>
              </div>

              {/* Patient Hotline details */}
              <div className="mt-12 pt-8 border-t border-gold-800/60 relative z-10 space-y-4">
                <p className="font-sans text-xs text-gold-300/80 uppercase tracking-widest">Need Immediate Booking Help?</p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <a href="tel:+919876543210" className="flex items-center gap-3 text-white hover:text-gold-200 transition-colors">
                    <Icon name="Phone" size={16} className="text-gold-400" />
                    <span className="font-sans text-sm font-semibold">+91 98765 43210</span>
                  </a>
                  <a href="mailto:info@dermacare.com" className="flex items-center gap-3 text-white hover:text-gold-200 transition-colors">
                    <Icon name="Mail" size={16} className="text-gold-400" />
                    <span className="font-sans text-sm font-semibold">info@dermacare.com</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: The Interactive Schedule Form / Receipt Output */}
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center min-h-[550px]">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="booking-form-inner"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 1, x: -20 }}
                    className="text-left"
                  >
                    <div className="mb-8">
                      <h3 className="font-serif text-2xl text-gray-900 font-light">Secure Appointment Portal</h3>
                      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light mt-1 leading-relaxed">
                        Select your preferred treat, pick a date/time block, and lock your dermatology seat.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} id="dermatology-booking-form" className="space-y-5">
                      {/* Name Field */}
                      <div className="relative">
                        <label htmlFor="fullName" className="font-sans text-xs text-gray-500 font-medium tracking-wide block mb-1.5 uppercase">Full Name *</label>
                        <div className="relative">
                          <span className="absolute left-4 top-3 text-gray-300">
                            <Icon name="User" size={16} />
                          </span>
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            required
                            placeholder="e.g. Ananya Sharma"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="font-sans text-xs sm:text-sm text-gray-800 w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                          />
                        </div>
                      </div>

                      {/* Contact Info Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Mobile Field */}
                        <div>
                          <label htmlFor="mobileNumber" className="font-sans text-xs text-gray-500 font-medium tracking-wide block mb-1.5 uppercase">Mobile Number *</label>
                          <div className="relative">
                            <span className="absolute left-4 top-3 text-gray-300">
                              <Icon name="Phone" size={16} />
                            </span>
                            <input
                              type="tel"
                              id="mobileNumber"
                              name="mobileNumber"
                              required
                              placeholder="e.g. +91 98765 43210"
                              value={formData.mobileNumber}
                              onChange={handleChange}
                              className="font-sans text-xs sm:text-sm text-gray-800 w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                            />
                          </div>
                        </div>

                        {/* Email Field */}
                        <div>
                          <label htmlFor="email" className="font-sans text-xs text-gray-500 font-medium tracking-wide block mb-1.5 uppercase">Email Address *</label>
                          <div className="relative">
                            <span className="absolute left-4 top-3 text-gray-300">
                              <Icon name="Mail" size={16} />
                            </span>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              required
                              placeholder="e.g. ananya@client.com"
                              value={formData.email}
                              onChange={handleChange}
                              className="font-sans text-xs sm:text-sm text-gray-800 w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Treatment Select */}
                      <div>
                        <label htmlFor="treatment" className="font-sans text-xs text-gray-500 font-medium tracking-wide block mb-1.5 uppercase">Select Treatment *</label>
                        <div className="relative">
                          <span className="absolute left-4 top-3 text-gray-300">
                            <Icon name="Sparkles" size={16} />
                          </span>
                          <select
                            id="treatment"
                            name="treatment"
                            required
                            value={formData.treatment}
                            onChange={handleChange}
                            className="font-sans text-xs sm:text-sm text-gray-800 w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all appearance-none"
                          >
                            <option value="">-- Choose a skincare treatment --</option>
                            <option value="General Skin Consultation">General Skin & Scalp Assessment (MD)</option>
                            {services.map((service) => (
                              <option key={service.id} value={service.title}>
                                {service.title} ({service.duration})
                              </option>
                            ))}
                          </select>
                          <span className="absolute right-4 top-3.5 text-gray-400 pointer-events-none">
                            <Icon name="ChevronDown" size={14} />
                          </span>
                        </div>
                      </div>

                      {/* Date & Time Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Preferred Date */}
                        <div>
                          <label htmlFor="preferredDate" className="font-sans text-xs text-gray-500 font-medium tracking-wide block mb-1.5 uppercase">Preferred Date *</label>
                          <div className="relative">
                            <span className="absolute left-4 top-3 text-gray-300">
                              <Icon name="Calendar" size={16} />
                            </span>
                            <input
                              type="date"
                              id="preferredDate"
                              name="preferredDate"
                              required
                              value={formData.preferredDate}
                              onChange={handleChange}
                              className="font-sans text-xs sm:text-sm text-gray-800 w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                            />
                          </div>
                        </div>

                        {/* Preferred Time */}
                        <div>
                          <label htmlFor="preferredTime" className="font-sans text-xs text-gray-500 font-medium tracking-wide block mb-1.5 uppercase">Preferred Time *</label>
                          <div className="relative">
                            <span className="absolute left-4 top-3 text-gray-300">
                              <Icon name="Clock" size={16} />
                            </span>
                            <select
                              id="preferredTime"
                              name="preferredTime"
                              required
                              value={formData.preferredTime}
                              onChange={handleChange}
                              className="font-sans text-xs sm:text-sm text-gray-800 w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all appearance-none"
                            >
                              <option value="">-- Choose a time slot --</option>
                              <option value="09:00 AM - 11:00 AM">Morning: 09:00 AM - 11:00 AM</option>
                              <option value="11:00 AM - 01:00 PM">Midday: 11:00 AM - 01:00 PM</option>
                              <option value="02:00 PM - 04:00 PM">Afternoon: 02:00 PM - 04:00 PM</option>
                              <option value="04:00 PM - 06:00 PM">Late Afternoon: 04:00 PM - 06:00 PM</option>
                              <option value="06:00 PM - 08:00 PM">Evening: 06:00 PM - 08:00 PM</option>
                            </select>
                            <span className="absolute right-4 top-3.5 text-gray-400 pointer-events-none">
                              <Icon name="ChevronDown" size={14} />
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Message / Request details */}
                      <div>
                        <label htmlFor="message" className="font-sans text-xs text-gray-500 font-medium tracking-wide block mb-1.5 uppercase">Special Notes or Concerns (Optional)</label>
                        <div className="relative">
                          <span className="absolute left-4 top-3 text-gray-300">
                            <Icon name="MessageSquare" size={16} />
                          </span>
                          <textarea
                            id="message"
                            name="message"
                            rows={3}
                            placeholder="e.g. Skin sens, severe scaling patches, or specific doctor requested..."
                            value={formData.message}
                            onChange={handleChange}
                            className="font-sans text-xs sm:text-sm text-gray-800 w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                          />
                        </div>
                      </div>

                      {/* Loading status trigger button */}
                      <button
                        type="submit"
                        disabled={submitting}
                        id="submit-booking-form"
                        className="w-full font-sans text-xs tracking-[0.2em] font-semibold text-white bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-700 hover:to-gold-600 py-4.5 rounded-xl uppercase transition-all shadow-xl shadow-gold-500/10 hover:shadow-gold-500/25 flex items-center justify-center gap-3 select-none active:scale-95 disabled:opacity-50"
                      >
                        {submitting ? (
                          <>
                            <div className="w-4 h-4 rounded-full border border-t-transparent border-white animate-spin" />
                            <span>Verifying Calendars...</span>
                          </>
                        ) : (
                          <>
                            <Icon name="Check" size={14} />
                            <span>Submit Booking Request</span>
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  // Elegant confirmation "Card Reveal" block
                  <motion.div
                    key="booking-success-outer"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center space-y-8 flex flex-col items-center py-6"
                  >
                    {/* Glowing Check icon */}
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center shadow-lg shadow-emerald-500/5 select-none scale-100 hover:scale-105 transition-transform duration-300">
                      <Icon name="Check" size={28} className="stroke-[3]" />
                    </div>

                    <div className="space-y-3 max-w-lg">
                      <h3 className="font-serif text-2xl sm:text-3xl font-light text-gray-950">Appointment Approved!</h3>
                      <p className="font-sans text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                        Your appointment request has been received. Our team will contact you shortly. We have provisioned your premium dermatological pass.
                      </p>
                    </div>

                    {/* Luxurious Physical Entry Pass Card */}
                    <div className="w-full max-w-md bg-gradient-to-br from-neutral-50 to-gold-50 rounded-3xl p-6 sm:p-8 border border-gold-300 relative shadow-2xl overflow-hidden text-left">
                      {/* Gold crest top ornament */}
                      <div className="absolute top-0 inset-x-0 h-2.5 bg-gradient-to-r from-gold-600 to-gold-400" />
                      
                      {/* Logo header */}
                      <div className="flex justify-between items-center pb-5 border-b border-gold-200/50">
                        <div>
                          <h4 className="font-serif text-md font-bold text-gray-950 tracking-wider">DERMACARE CLINIC</h4>
                          <p className="font-sans text-[9px] text-gold-600 tracking-widest font-semibold uppercase">Banjara Hills, Hyderabad</p>
                        </div>
                        <div className="bg-white/80 border border-gold-400/30 font-mono text-[9px] text-gold-700 px-3 py-1.5 rounded-full font-bold">
                          {confirmationCode}
                        </div>
                      </div>

                      {/* Card fields */}
                      <div className="py-6 space-y-4 font-sans">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Client Name</span>
                            <p className="text-xs sm:text-sm font-semibold text-gray-900 mt-0.5 truncate">{formData.fullName}</p>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Assigned Therapy</span>
                            <p className="text-xs sm:text-sm font-semibold text-gray-900 mt-0.5 truncate">{formData.treatment}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Scheduled Date</span>
                            <p className="text-xs sm:text-sm font-semibold text-gray-900 mt-0.5">{formData.preferredDate}</p>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Allocated Window</span>
                            <p className="text-xs sm:text-sm font-semibold text-gray-900 mt-0.5 truncate">{formData.preferredTime.split(': ')[1] || formData.preferredTime}</p>
                          </div>
                        </div>

                        {formData.message && (
                          <div className="pt-2 border-t border-dashed border-gold-200">
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Coordinator Note</span>
                            <p className="text-xs text-gray-600 mt-0.5 leading-relaxed truncate">{formData.message}</p>
                          </div>
                        )}
                      </div>

                      {/* Footer check note */}
                      <div className="bg-white/80 border border-gold-100 p-3 rounded-xl flex items-center gap-3">
                        <Icon name="Phone" className="text-gold-600 shrink-0" size={13} />
                        <span className="text-[10px] text-gray-500 font-light leading-snug">
                          A care specialist is currently confirming this slot. Watch for a call or WhatsApp message in 15 mins.
                        </span>
                      </div>
                    </div>

                    {/* Book Another Link */}
                    <button
                      onClick={handleReset}
                      className="font-sans text-xs font-semibold tracking-widest text-gold-600 hover:text-gold-800 uppercase flex items-center gap-1.5 transition-colors pt-2"
                    >
                      <Icon name="Calendar" size={12} />
                      <span>Book Another Appointment</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
