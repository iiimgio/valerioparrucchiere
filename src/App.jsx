import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DividerStrip from './components/DividerStrip';
import About from './components/About';
import ServicesMenu from './components/ServicesMenu';
import Lookbook from './components/Lookbook';
import Reviews from './components/Reviews';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111315]">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <DividerStrip />
          <About />
          <ServicesMenu
            selectedService={selectedService}
            onSelectService={setSelectedService}
          />
          <Lookbook />
          <Reviews />
          <BookingSection
            selectedService={selectedService}
            onClearService={() => setSelectedService(null)}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
