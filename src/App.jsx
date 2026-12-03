import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DividerStrip from './components/DividerStrip';
import About from './components/About';
import MethodSection from './components/MethodSection';
import ServicesMenu from './components/ServicesMenu';
import Lookbook from './components/Lookbook';
import ProductsSection from './components/ProductsSection';
import Reviews from './components/Reviews';
import FaqSection from './components/FaqSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import FloatingSummaryBar from './components/FloatingSummaryBar';

export default function App() {
  const [selectedServices, setSelectedServices] = useState([]);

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
        className={`min-h-screen bg-white text-[#111315] ${
          selectedServices.length > 0 ? 'pb-28 sm:pb-24' : ''
        }`}
      >
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <DividerStrip />
          <About />
          <MethodSection />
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
        <Footer />
        <FloatingSummaryBar
          selectedServices={selectedServices}
          onClearAll={handleClearServices}
        />
      </div>
    </MotionConfig>
  );
}
