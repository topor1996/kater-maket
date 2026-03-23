import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Boats } from './components/Boats';
import { Routes } from './components/Routes';
import { Pricing } from './components/Pricing';
import { Services } from './components/Services';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [, setShowBooking] = useState(false);

  const handleBookingClick = () => {
    setShowBooking(true);
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onBookingClick={handleBookingClick} />
      <Hero onBookingClick={handleBookingClick} />
      <Boats onBookingClick={handleBookingClick} />
      <Routes onBookingClick={handleBookingClick} />
      <Pricing onBookingClick={handleBookingClick} />
      <Services />
      <BookingSection />
      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  );
}
