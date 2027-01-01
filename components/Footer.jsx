import React from 'react';
import { ArrowUp, Flame, Shield, ArrowUpRight } from 'lucide-react';

export default function Footer({ onScrollTop }) {
  return (
    <footer
      style={{
        backgroundColor: 'var(--colors-surface-glass)',
        backdropFilter: 'blur(24px)',
        paddingTop: '72px',
        paddingBottom: '48px',
        borderTop: '1px solid rgba(255, 255, 255, 0.12)',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Footer Top Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            marginBottom: '64px'
          }}
        >
          {/* Col 1: Brand & Logo */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #141622 0%, #060608 100%)',
                  border: '1px solid rgba(245, 183, 0, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 16px rgba(245, 183, 0, 0.2)'
                }}
              >
                <Flame size={20} color="#f5b700" />
              </div>

              <span style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
                VELOCITY<span style={{ color: '#f5b700' }}>.EXO</span>
              </span>
            </div>

            <p style={{ fontSize: '12px', fontWeight: 300, color: 'var(--colors-body)', maxWidth: '280px', lineHeight: 1.6 }}>
              The pinnacle of 8K hypercar rental fleets, track session reservations, and telemetry dynamics benchmarks worldwide.
            </p>
          </div>

          {/* Col 2: Supercar Archive */}
          <div>
            <h4 style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '1.2px', color: '#ffffff', textTransform: 'uppercase', marginBottom: '20px' }}>
              HYPERCAR FLEET
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', color: 'var(--colors-body)' }}>
              <li>Lamborghini Terzo Millennio</li>
              <li>Lamborghini Sián FKP 37</li>
              <li>Koenigsegg Jesko Attack</li>
              <li>Porsche 911 GT3 RS</li>
              <li>Bugatti Tourbillon V16</li>
              <li>Ferrari Daytona SP3</li>
            </ul>
          </div>

          {/* Col 3: Telemetry & Specs */}
          <div>
            <h4 style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '1.2px', color: '#ffffff', textTransform: 'uppercase', marginBottom: '20px' }}>
              TELEMETRY BENCHMARKS
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', color: 'var(--colors-body)' }}>
              <li>Supercapacitor Energy Storage</li>
              <li>Light Speed Transmission (LST)</li>
              <li>Active DRS Wing Aerodynamics</li>
              <li>Self-Healing Carbon Architecture</li>
              <li>Telemetry Pit Sensor Suite</li>
            </ul>
          </div>

          {/* Col 4: Circuit Hubs */}
          <div>
            <h4 style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '1.2px', color: '#ffffff', textTransform: 'uppercase', marginBottom: '20px' }}>
              GLOBAL CIRCUITS
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', color: 'var(--colors-body)' }}>
              <li>Nürburgring Nordschleife</li>
              <li>Circuit de Monte Carlo (Monaco)</li>
              <li>Fuji Speedway (Japan)</li>
              <li>Circuit de la Sarthe (Le Mans)</li>
              <li>Yas Marina (Abu Dhabi)</li>
              <li>Monticello Motor Club (New York)</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '12px',
            color: 'var(--colors-muted)'
          }}
        >
          <span>© {new Date().getFullYear()} VELOCITY EXO HYPERCARS. ALL RIGHTS RESERVED.</span>

          <button
            onClick={onScrollTop}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '20px',
              padding: '8px 18px',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            TOP <ArrowUp size={14} color="#f5b700" />
          </button>
        </div>

      </div>
    </footer>
  );
}
