import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import ISSTracker from './components/ISSTracker';
import SpacePanorama from './components/SpacePanorama';
import Experiences from './components/Experiences';
import Booking from './components/Booking';
import Footer from './components/Footer';
import ExperienceDetail from './components/ExperienceDetail';
import LaunchCountdown from './components/LaunchCountdown';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Wishlist from './components/Wishlist';
import LanguageSwitcher, { translations } from './components/LanguageSwitcher';
import SpaceQuiz from './components/SpaceQuiz';
import ExperienceComparison from './components/ExperienceComparison';
import InteractiveGlobe from './components/InteractiveGlobe';
import { LaunchCountdownWidget } from './components/LaunchWidget';
import TravelStories from './components/TravelStories';
import VirtualGuide from './components/VirtualGuide';
import MembershipTiers from './components/MembershipTiers';
import BookingProgress from './components/BookingProgress';
import AmbientAudio from './components/AmbientAudio';
import SpaceWeather from './components/SpaceWeather';
import PaymentModal from './components/PaymentModal';
import BoardingPass from './components/BoardingPass';
import NasaAPOD from './components/NasaAPOD';
import AINavigator from './components/AINavigator';

function PageNotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-deep-space flex items-center justify-center px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <h1 className="font-orbitron text-9xl font-black text-stellar-gold/20 mb-4">404</h1>
          <div className="w-16 h-[2px] bg-stellar-gold/50 mx-auto mb-4" />
          <p className="font-orbitron text-2xl text-white mb-2">星际迷航</p>
          <p className="text-white/40 font-mono text-sm">你似乎抵达了一片未知的宇宙空间</p>
        </motion.div>
        <motion.button
          onClick={() => navigate('/')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-stellar-gold/20 border border-stellar-gold/40 text-stellar-gold font-orbitron text-sm tracking-wider rounded-lg hover:bg-stellar-gold/30 transition-all"
        >
          返回地球
        </motion.button>
      </div>
    </div>
  );
}

function HomePage({ experiences, loading, onBooking, t, lang, setLang, setBookingExperience, paymentModal, setPaymentModal, showBoardingPass, setShowBoardingPass }) {
  return (
    <div className="min-h-screen bg-deep-space">
      <Header t={t} lang={lang} setLang={setLang} />
      <Hero t={t} />
      <ISSTracker t={t} />
      <SpacePanorama t={t} />
      <InteractiveGlobe t={t} />
      <LaunchCountdown t={t} />
      <ExperienceComparison t={t} />
      <Experiences experiences={experiences} loading={loading} t={t} />
      <SpaceQuiz t={t} />
      <SpaceWeather t={t} />
      <NasaAPOD t={t} />
      <TravelStories t={t} />
      <Testimonials t={t} />
      <MembershipTiers t={t} />
      <Booking onSubmit={onBooking} t={t} />
      <BookingProgress t={t} />
      <FAQ t={t} />
      <Footer t={t} />
      <Wishlist onAddToBooking={setBookingExperience} />
      <LaunchCountdownWidget t={t} />
      <VirtualGuide t={t} />
      <AmbientAudio />
      <PaymentModal
        isOpen={paymentModal !== null}
        onClose={() => setPaymentModal(null)}
        onSuccess={() => setShowBoardingPass(true)}
        bookingData={paymentModal}
      />
      <BoardingPass
        isOpen={showBoardingPass}
        onClose={() => setShowBoardingPass(false)}
        bookingData={paymentModal}
      />
      <AINavigator />
    </div>
  );
}

function App() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingExperience, setBookingExperience] = useState(null);
  const [paymentModal, setPaymentModal] = useState(null);
  const [showBoardingPass, setShowBoardingPass] = useState(false);
  const langSwitcher = LanguageSwitcher();
  const navigate = useNavigate();

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const res = await fetch('/api/experiences');
      const data = await res.json();
      setExperiences(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch experiences:', error);
      setLoading(false);
    }
  };

  const handleBooking = async (bookingData) => {
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      if (!res.ok) throw new Error('Booking failed');
      setPaymentModal(bookingData);
      return { success: true };
    } catch (error) {
      console.error('Booking error:', error);
      return { success: false, error: error.message };
    }
  };

  useEffect(() => {
    if (bookingExperience) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('预订');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [bookingExperience, navigate]);

  return (
    <Routes>
      <Route path="/" element={<HomePage experiences={experiences} loading={loading} onBooking={handleBooking} t={langSwitcher.t} lang={langSwitcher.lang} setLang={langSwitcher.setLang} setBookingExperience={setBookingExperience} paymentModal={paymentModal} setPaymentModal={setPaymentModal} />} />
      <Route path="/experience/:id" element={<ExperienceDetail />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
