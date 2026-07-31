import React, { useState, useEffect } from 'react';
import { Zap, ArrowRight, Activity } from 'lucide-react';

export default function Hero({ onExplore }) {
  const [rpm, setRpm] = useState(7200);

  useEffect(() => {
    const interval = setInterval(() => {
      setRpm((prev) => (prev > 8800 ? 6800 : prev + Math.floor(Math.random() * 250)));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '90vh',
        backgroundColor: 'var(--colors-canvas)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        paddingTop: '90px',
        overflow: 'hidden'
      }}
    >
      {/* High-Resolution Supercar Backdrop */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `linear-gradient(to top, rgba(6, 6, 8, 0.95) 0%, rgba(6, 6, 8, 0.35) 50%, rgba(6, 6, 8, 0.75) 100%), url('https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=2400&q=90')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          zIndex: 1
        }}
      />

      <div className="glow-accent" style={{ top: '15%', left: '10%' }} />

      {/* Hero Content Container */}
      <div
        className="container hero-grid"
        style={{
          position: 'relative',
          zIndex: 2,
          paddingBottom: '60px',
          display: 'grid',
          gridTemplateColumns: '1fr 340px',
          gap: '32px',
          alignItems: 'flex-end'
        }}
      >
        {/* Left Column: Headlines */}
        <div>
          <div style={{ marginBottom: '16px' }}>
            <span className="glass-pill">
              <Zap size={13} color="#00f0ff" /> HYPERCAR TELEMETRY ARCHIVE
            </span>
          </div>

          {/* Proportional Display Headline (48px instead of 80px) */}
          <h1
            className="hero-display-title"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '48px',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.5px',
              color: 'var(--colors-primary)',
              textTransform: 'uppercase',
              maxWidth: '720px',
              marginBottom: '16px'
            }}
          >
            AERODYNAMIC SUPREMACY. <br />
            <span style={{
              background: 'linear-gradient(90deg, #ffffff 0%, #00f0ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              PURE PERFORMANCE.
            </span>
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '16px',
              fontWeight: 300,
              lineHeight: 1.5,
              color: 'var(--colors-body)',
              maxWidth: '480px',
              marginBottom: '28px'
            }}
          >
            Explore the world’s most extreme supercars. Hover over any vehicle to reveal live aerodynamics, downforce metrics, and engine benchmarks.
          </p>

          <button
            onClick={onExplore}
            className="btn-glass-primary"
            style={{ padding: '12px 24px', fontSize: '13px' }}
          >
            EXPLORE ARCHIVE <ArrowRight size={16} />
          </button>
        </div>

        {/* Right Glass Telemetry HUD */}
        <div
          className="glass-card"
          style={{
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '10px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', color: '#00f0ff', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Activity size={15} /> TELEMETRY HUD
            </span>
            <span style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.5)' }}>GT3 RS</span>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
              <span style={{ color: 'var(--colors-body)' }}>Engine RPM</span>
              <span style={{ fontWeight: 700, color: rpm > 8200 ? '#ff2a2a' : '#ffffff' }}>{rpm} RPM</span>
            </div>
            <div style={{ width: '100%', height: '5px', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{
                width: `${(rpm / 9000) * 100}%`,
                height: '100%',
                background: rpm > 8200 ? 'linear-gradient(90deg, #00f0ff, #ff2a2a)' : 'linear-gradient(90deg, #00f0ff, #0066b1)',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <span style={{ fontSize: '10px', color: 'var(--colors-muted)', textTransform: 'uppercase' }}>0–100 KM/H</span>
              <p style={{ fontSize: '17px', fontWeight: 800, color: 'var(--colors-primary)', marginTop: '2px' }}>2.7 SEC</p>
            </div>
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <span style={{ fontSize: '10px', color: 'var(--colors-muted)', textTransform: 'uppercase' }}>DOWNFORCE</span>
              <p style={{ fontSize: '17px', fontWeight: 800, color: '#00f0ff', marginTop: '2px' }}>860 KG</p>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-display-title {
            font-size: 34px !important;
          }
        }
      `}</style>
    </section>
  );
}
