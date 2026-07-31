'use client';

import React, { useState } from 'react';
import { X, Send, Check, Zap } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    car: 'Porsche 911 GT3 RS',
    message: ''
  });

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      
      if (data.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({ name: '', email: '', car: 'Porsche 911 GT3 RS', message: '' });
          onClose();
        }, 2000);
      }
    } catch (error) {
      console.error('Failed to submit contact:', error);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: 'rgba(6, 6, 8, 0.92)',
        backdropFilter: 'blur(24px)',
        zIndex: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div
        className="glass-card custom-scrollbar"
        data-lenis-prevent="true"
        style={{
          width: '100%',
          maxWidth: '640px',
          maxHeight: '90vh',
          overflowY: 'auto',
          backgroundColor: 'rgba(22, 24, 34, 0.95)',
          padding: '44px 40px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            background: 'transparent',
            border: 'none',
            color: 'var(--colors-primary)',
            cursor: 'pointer'
          }}
        >
          <X size={24} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 240, 255, 0.1)',
                border: '1px solid #00f0ff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}
            >
              <Check size={32} color="#00f0ff" />
            </div>
            <h3 style={{ fontSize: '32px', fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '12px' }}>
              TELEMETRY BRIEF TRANSMITTED
            </h3>
            <p style={{ fontSize: '16px', fontWeight: 300, color: 'var(--colors-body)', maxWidth: '400px', margin: '0 auto' }}>
              Your inquiry has been registered. A track specialist will contact you within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <span className="glass-pill" style={{ marginBottom: '16px' }}>
              <Zap size={14} color="#00f0ff" /> PRIVATE TEST DRIVE & CONSULTATION
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '32px',
                fontWeight: 800,
                color: 'var(--colors-primary)',
                textTransform: 'uppercase',
                marginTop: '12px',
                marginBottom: '28px'
              }}
            >
              REGISTER YOUR HYPERCAR BRIEF.
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, letterSpacing: '1px', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
                  FULL NAME / DRIVER ID *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Vance"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'var(--colors-primary)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '16px',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, letterSpacing: '1px', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'var(--colors-primary)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '16px',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, letterSpacing: '1px', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
                  SELECT SUPERCAR MODEL
                </label>
                <select
                  value={formData.car}
                  onChange={(e) => setFormData({ ...formData, car: e.target.value })}
                  style={{
                    width: '100%',
                    backgroundColor: 'rgba(22, 24, 34, 1)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'var(--colors-primary)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '16px',
                    outline: 'none'
                  }}
                >
                  <option value="Porsche 911 GT3 RS">Porsche 911 GT3 RS (518 HP)</option>
                  <option value="Ferrari SF90 Stradale">Ferrari SF90 Stradale (986 HP)</option>
                  <option value="Lamborghini Revuelto">Lamborghini Revuelto V12 (1,001 HP)</option>
                  <option value="Lamborghini Aventador LP 720-4 50th Anniversario">Lamborghini Aventador LP 720-4 50° Anniversario Roadster (720 HP)</option>
                  <option value="Bugatti Tourbillon">Bugatti Tourbillon V16 (1,800 HP)</option>
                  <option value="Chevrolet Corvette Z06 ZL1">Chevrolet Corvette Z06 ZL1 (670 HP)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, letterSpacing: '1px', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
                  CIRCUIT / BRIEF SPECIFICATIONS
                </label>
                <textarea
                  rows={3}
                  placeholder="Specify preferred circuit location or track telemetry requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'var(--colors-primary)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '16px',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn-glass-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}
              >
                TRANSMIT INQUIRY <Send size={16} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
