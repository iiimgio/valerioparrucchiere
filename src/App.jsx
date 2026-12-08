import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MethodSection from './components/MethodSection';
import StyleAdvisor from './components/StyleAdvisor';
import ServicesMenu from './components/ServicesMenu';
import Lookbook from './components/Lookbook';
import ProductsSection from './components/ProductsSection';
import Reviews from './components/Reviews';
import FaqSection from './components/FaqSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import FloatingSummaryBar from './components/FloatingSummaryBar';
import CookieBanner from './components/CookieBanner';
import LegalModals from './components/LegalModals';

export default function App() {
  const [selectedServices, setSelectedServices] = useState([]);
  const [activeLegalDoc, setActiveLegalDoc] = useState(null);

  const handleToggleService = (service) => {
    setSelectedServices((prev) => {
      const exists = prev.some((item) => item.id === service.id);
      if (exists) {
        return prev.filter((item) => item.id !== service.id);
      }
      return [...prev, service];
    });
  };

  const handleClearServices = () => {
    setSelectedServices([]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen bg-[#FAF9F6] text-[#121211] ${
          selectedServices.length > 0 ? 'pb-28 sm:pb-24' : ''
        }`}
      >
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <MethodSection />
          <StyleAdvisor
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
          />
          <ServicesMenu
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
          />
          <Lookbook />
          <ProductsSection />
          <Reviews />
          <FaqSection />
          <BookingSection
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            onClearServices={handleClearServices}
          />
        </main>
        <Footer onOpenLegal={setActiveLegalDoc} />
        <FloatingSummaryBar
          selectedServices={selectedServices}
          onClearAll={handleClearServices}
        />
        <CookieBanner onOpenPolicy={setActiveLegalDoc} />
        <LegalModals
          activeDoc={activeLegalDoc}
          onClose={() => setActiveLegalDoc(null)}
        />
      </div>
    </MotionConfig>
  );
}
