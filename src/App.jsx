import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ServicesMenu from './components/ServicesMenu';
import Lookbook from './components/Lookbook';
import Reviews from './components/Reviews';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B1A]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ServicesMenu onSelectService={setSelectedService} />
        <Lookbook />
        <Reviews />
        <BookingSection selectedService={selectedService} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
