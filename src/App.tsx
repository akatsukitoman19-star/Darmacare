/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Service } from './types';

// Importing Custom Sections and Utility Components
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Specialists from './components/Specialists';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import FaqSection from './components/FaqSection';
import Contact from './components/Contact';
import FloatingWhatsapp from './components/FloatingWhatsapp';
import Footer from './components/Footer';
import ServiceDetailModal from './components/ServiceDetailModal';

export default function App() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [presetTreatment, setPresetTreatment] = useState('');
  const [presetDoctor, setPresetDoctor] = useState('');

  // Smooth scroll utility helper function
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookClickFromNavbar = () => {
    scrollToSection('booking-section');
  };

  const handleSelectService = (service: Service) => {
    setSelectedService(service);
  };

  const handleModalClose = () => {
    setSelectedService(null);
  };

  // If client wants to book straight from detail modal
  const handleBookNowFromModal = (serviceTitle: string) => {
    setSelectedService(null);
    setPresetTreatment(serviceTitle);
    
    // Smooth transition to give modal time to close
    setTimeout(() => {
      scrollToSection('booking-section');
    }, 150);
  };

  // If client wants to book consulting doctor directly from doctor card
  const handleConsultDoctor = (doctorName: string) => {
    setPresetDoctor(doctorName);
    setPresetTreatment('General Skin Consultation'); // default starting point
    
    scrollToSection('booking-section');
  };

  const handleClearPresets = () => {
    setPresetTreatment('');
    setPresetDoctor('');
  };

  return (
    <div className="relative min-h-screen text-gray-805 selection:bg-gold-500 selection:text-white">
      {/* 1. Global Preloader screen */}
      <Loader />

      {/* 2. Glassmorphic sticky header */}
      <Navbar onBookClick={handleBookClickFromNavbar} />

      {/* 3. Immersive hero section */}
      <main>
        <Hero onBookClick={handleBookClickFromNavbar} />

        {/* 4. Narrative story about the clinic */}
        <About />

        {/* 5. Treatment services grid index */}
        <Services onSelectService={handleSelectService} />

        {/* 6. Why Dermacare - with counter stats */}
        <WhyChooseUs />

        {/* 7. Doctor profile cards */}
        <Specialists onConsultDoctor={handleConsultDoctor} />

        {/* 8. Fully interactive Booking zone */}
        <BookingForm
          presetTreatment={presetTreatment}
          presetDoctor={presetDoctor}
          onClearPresets={handleClearPresets}
        />

        {/* 9. Reviews sliding card */}
        <Testimonials />

        {/* 10. FAQ fold Accordions */}
        <FaqSection />

        {/* 11. Location, Address, & Google Maps */}
        <Contact />
      </main>

      {/* 12. Sticky WhatsApp widget */}
      <FloatingWhatsapp />

      {/* 13. High-end map-driven Footer */}
      <Footer />

      {/* 14. Service Details Drawer Dialog */}
      <ServiceDetailModal
        service={selectedService}
        onClose={handleModalClose}
        onBookNow={handleBookNowFromModal}
      />
    </div>
  );
}
