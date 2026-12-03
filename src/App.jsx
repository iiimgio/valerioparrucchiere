import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ServicesMenu from './components/ServicesMenu';
import Lookbook from './components/Lookbook';
import Reviews from './components/Reviews';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#111315]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ServicesMenu />
        <Lookbook />
        <Reviews />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}
