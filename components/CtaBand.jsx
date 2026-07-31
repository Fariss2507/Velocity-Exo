import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';

export default function CtaBand({ onOpenContact }) {
  return (
    <section
      id="experience"
      style={{
        position: 'relative',
        width: '100%',
        paddingTop: '80px',
        paddingBottom: '80px',
        backgroundColor: 'var(--colors-canvas)',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `linear-gradient(to right, rgba(6,6,8,0.9) 0%, rgba(6,6,8,0.5) 50%, rgba(6,6,8,0.9) 100%), url('https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=2400&q=90')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 1
        }}
      />

      <div className="glow-accent" style={{ bottom: '10%', left: '40%' }} />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}
      >
        <span className="glass-pill" style={{ marginBottom: '16px' }}>
          <Flame size={13} color="#ff2a2a" /> CIRCUIT & TRACK DAY EXPERIENCE
        </span>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '32px', /* Proportional 32px title */
            fontWeight: 800,
            lineHeight: 1.15,
            color: 'var(--colors-primary)',
            textTransform: 'uppercase',
            maxWidth: '700px',
            marginBottom: '16px'
          }}
        >
          EXPERIENCE UNTAMED VELOCITY ON THE CIRCUIT.
        </h2>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '16px',
            fontWeight: 300,
            color: 'var(--colors-body)',
            maxWidth: '480px',
            marginBottom: '28px'
          }}
        >
          Arrange a private track consultation or test drive with an official hypercar telemetry specialist.
        </p>

        <button
          onClick={onOpenContact}
          className="btn-glass-primary"
          style={{ padding: '12px 24px', fontSize: '13px' }}
        >
          BOOK PRIVATE CONSULTATION <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
