import React, { useState, useEffect } from 'react';
import { Flame, Menu, X, User, Zap, Shield, ChevronRight } from 'lucide-react';

export default function Navbar({ onOpenContact, onOpenAuth, onOpenMyBookings, currentUser, scrollToSection, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'porsche-hero', label: 'EXPERIENCE' },
    { id: 'supercars', label: 'SUPERCAR FLEET' },
    { id: 'assistants', label: 'PRO ASSISTANTS' },
    { id: 'circuits', label: 'TRACK CIRCUITS' },
    { id: 'telemetry', label: 'TELEMETRY' },
    { id: 'insights', label: 'SUPERCAR BLOGS' }
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '80px',
        zIndex: 100,
        backgroundColor: scrolled ? 'var(--glass-nav)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(160%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid transparent',
        boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.5)' : 'none',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* ZBRDAST HYPERCAR BRAND EMBLEM LOGO */}
        <a
          href="#porsche-hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('porsche-hero');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            textDecoration: 'none'
          }}
        >
          {/* Custom Aerodynamic Speed-Shield Emblem Badge */}
          <div
            style={{
              position: 'relative',
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #141622 0%, #060608 100%)',
              border: '1px solid rgba(245, 183, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(245, 183, 0, 0.25), inset 0 0 10px rgba(245, 183, 0, 0.15)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              overflow: 'hidden'
            }}
          >
            {/* Glossy Diagonal Reflection */}
            <div
              style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)',
                transform: 'rotate(45deg)'
              }}
            />

            <Flame size={22} color="#f5b700" style={{ filter: 'drop-shadow(0 0 6px rgba(245, 183, 0, 0.8))' }} />

            {/* Glowing Corner Indicator Dot */}
            <span
              style={{
                position: 'absolute',
                top: '4px',
                right: '4px',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#00f0ff',
                boxShadow: '0 0 8px #00f0ff'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '19px',
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '-0.5px',
                lineHeight: 1
              }}
            >
              VELOCITY<span style={{ color: '#f5b700', textShadow: '0 0 12px rgba(245, 183, 0, 0.5)' }}>.EXO</span>
            </span>
            <span style={{ fontSize: '9px', fontWeight: 800, letterSpacing: '1.8px', color: 'rgba(255, 255, 255, 0.45)', textTransform: 'uppercase', marginTop: '3px' }}>
              HYPERCAR FLEET & TELEMETRY
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.65)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '11px',
                  fontWeight: isActive ? 800 : 600,
                  letterSpacing: '0.6px',
                  whiteSpace: 'nowrap',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  padding: '8px 12px',
                  borderRadius: '16px',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  border: isActive ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid transparent',
                  transition: 'all 0.3s ease',
                  position: 'relative'
                }}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action CTA Buttons */}
        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap' }}>
          {currentUser && (
            <button
              onClick={onOpenMyBookings}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                padding: '8px 18px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              MY BOOKINGS
            </button>
          )}

          <button
            onClick={onOpenAuth}
            style={{
              backgroundColor: currentUser ? 'rgba(245, 183, 0, 0.14)' : 'rgba(255, 255, 255, 0.04)',
              border: currentUser ? '1px solid #f5b700' : '1px solid rgba(255, 255, 255, 0.2)',
              color: currentUser ? '#f5b700' : '#ffffff',
              padding: '8px 18px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.3s ease',
              boxShadow: currentUser ? '0 0 16px rgba(245, 183, 0, 0.25)' : 'none'
            }}
          >
            {currentUser && <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981', boxShadow: '0 0 6px #10b981' }} />}
            {currentUser ? `DRIVER: ${currentUser.name.split(' ')[0].toUpperCase()}` : 'LOGIN / SIGNUP'}
          </button>

          <button
            onClick={onOpenContact}
            className="btn-gold-accent"
            style={{ fontSize: '12px', padding: '10px 22px' }}
          >
            BOOK TEST DRIVE
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'transparent',
            border: 'none',
            color: 'var(--colors-primary)',
            cursor: 'pointer'
          }}
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '80px',
            left: 0,
            width: '100%',
            height: 'calc(100vh - 80px)',
            backgroundColor: 'rgba(12, 14, 22, 0.94)',
            backdropFilter: 'blur(24px)',
            zIndex: 99,
            padding: '32px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                scrollToSection(link.id);
                setMobileMenuOpen(false);
              }}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#ffffff',
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                fontWeight: 800,
                textAlign: 'left',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              {link.label} <ChevronRight size={18} color="#f5b700" />
            </button>
          ))}

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              onClick={() => {
                onOpenAuth();
                setMobileMenuOpen(false);
              }}
              style={{
                width: '100%',
                backgroundColor: 'rgba(245, 183, 0, 0.15)',
                border: '1px solid #f5b700',
                color: '#f5b700',
                padding: '12px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              {currentUser ? `DRIVER ACCOUNT (${currentUser.name})` : 'LOGIN / SIGNUP ACCOUNT'}
            </button>

            <button
              onClick={() => {
                onOpenContact();
                setMobileMenuOpen(false);
              }}
              className="btn-gold-accent"
              style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
            >
              BOOK TEST DRIVE & RENTAL
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1480px) {
          nav.desktop-nav button {
            padding: 8px 7px !important;
            letter-spacing: 0.1px !important;
          }
          div.desktop-nav button {
            padding: 9px 14px !important;
            font-family: var(--font-body) !important;
            font-size: 11px !important;
          }
        }
        @media (max-width: 1260px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
