'use client';

import React, { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import PorscheScrollHero from '../components/PorscheScrollHero';
import SupercarGrid from '../components/SupercarGrid';
import AssistantsSection from '../components/AssistantsSection';
import CircuitSection from '../components/CircuitSection';
import SpecMatrix from '../components/SpecMatrix';
import BlogSection from '../components/BlogSection';
import CtaBand from '../components/CtaBand';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';
import AuthModal from '../components/AuthModal';
import MyBookingsModal from '../components/MyBookingsModal';
import UnifiedBookingModal from '../components/UnifiedBookingModal';
import F1PinnacleSection from '../components/F1PinnacleSection';
import CinematicShowcase from '../components/CinematicShowcase';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const { data: session } = useSession();
  const [activeSection, setActiveSection] = useState('hero');
  const [contactOpen, setContactOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);
  const [preSelectedAssistant, setPreSelectedAssistant] = useState('');

  // Unified 3-in-1 Booking Modal State
  const [unifiedBooking, setUnifiedBooking] = useState({
    isOpen: false,
    car: '',
    circuit: '',
    assistant: '',
    slot: null
  });

  const openUnifiedBooking = ({ car = '', circuit = '', assistant = '', slot = null } = {}) => {
    setUnifiedBooking({
      isOpen: true,
      car,
      circuit,
      assistant,
      slot
    });
  };

  // Derive currentUser from NextAuth session
  const currentUser = session?.user ? { name: session.user.name, email: session.user.email } : null;

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5
    });

    lenis.on('scroll', ScrollTrigger.update);

    const runLenis = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(runLenis);

    gsap.ticker.lagSmoothing(0);

    const handleScroll = () => {
      const sections = ['porsche-hero', 'supercars', 'circuits', 'telemetry', 'insights', 'experience'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      gsap.ticker.remove(runLenis);
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogout = () => {
    signOut({ redirect: false });
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Navbar */}
      <Navbar
        onOpenContact={() => openUnifiedBooking()}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenMyBookings={() => setBookingsOpen(true)}
        currentUser={currentUser}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
        onLogout={handleLogout}
      />

      {/* Main Flow */}
      <main>
        {/* Apple-Style Pinned Porsche 911 GT3 RS Scroll Animation Hero */}
        <PorscheScrollHero />

        {/* Supercar Fleet, Rentals & Test Drive Grid */}
        <SupercarGrid onOpenUnifiedBooking={openUnifiedBooking} />

        {/* Ultra-Premium Mercedes F1 W11 & FIA Super License Exam Section */}
        <F1PinnacleSection onOpenUnifiedBooking={openUnifiedBooking} currentUser={currentUser} />

        <AssistantsSection
          onSelectAssistant={(assistant) => {
            setPreSelectedAssistant(assistant);
          }}
          onOpenUnifiedBooking={openUnifiedBooking}
        />

        {/* 4K Global Test Drive Race Circuits Section */}
        <CircuitSection
          preSelectedAssistant={preSelectedAssistant}
          onOpenUnifiedBooking={openUnifiedBooking}
        />

        {/* BMW M-Power / Supercar Cinematic 4K Video Showcase */}
        <CinematicShowcase onOpenUnifiedBooking={openUnifiedBooking} />

        {/* Telemetry Matrix */}
        <SpecMatrix />

        {/* Supercar Blogs & Journal Section */}
        <BlogSection />

        {/* Track Experience Call To Action */}
        <CtaBand onOpenContact={() => openUnifiedBooking()} />
      </main>

      {/* Footer & Booking Modal */}
      <Footer onScrollTop={() => scrollToSection('porsche-hero')} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      {/* Unified 3-in-1 Supercar + Track + Specialist Booking Modal */}
      <UnifiedBookingModal
        isOpen={unifiedBooking.isOpen}
        onClose={() => setUnifiedBooking({ ...unifiedBooking, isOpen: false })}
        initialCar={unifiedBooking.car}
        initialCircuit={unifiedBooking.circuit}
        initialAssistant={unifiedBooking.assistant}
        initialSlot={unifiedBooking.slot}
        currentUser={currentUser}
      />

      {/* UI UX Pro Max Login & Signup Auth Modal */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* My Bookings Modal */}
      <MyBookingsModal
        isOpen={bookingsOpen}
        onClose={() => setBookingsOpen(false)}
        currentUser={currentUser}
      />
    </div>
  );
}
