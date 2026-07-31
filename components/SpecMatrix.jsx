import React from 'react';
import { Gauge, Shield, Cpu, Flame, Wind, Activity } from 'lucide-react';

const telemetryData = [
  { icon: Gauge, value: '1,800 HP', label: 'PEAK HYBRID POWER OUTPUT', highlight: '#00f0ff' },
  { icon: Wind, value: '1,100 KG', label: 'F1 DOWNFORCE AT SPEED', highlight: '#ffffff' },
  { icon: Activity, value: '2.0 SEC', label: '0–100 KM/H ACCELERATION', highlight: '#ff2a2a' },
  { icon: Flame, value: '9,000 RPM', label: 'NATURALLY ASPIRATED V16 / F6 REDLINE', highlight: '#ffb703' },
  { icon: Cpu, value: 'MONOCAGE II', label: 'FULL CARBON FIBER ARCHITECTURE', highlight: '#00f0ff' },
  { icon: Shield, value: '1.55 G', label: 'LATERAL CORNERING FORCE', highlight: '#ffffff' }
];

export default function SpecMatrix() {
  return (
    <section
      id="telemetry"
      style={{
        paddingTop: 'var(--spacing-section)',
        paddingBottom: 'var(--spacing-section)',
        backgroundColor: 'var(--colors-canvas)',
        position: 'relative'
      }}
    >
      <div className="glow-accent" style={{ top: '25%', right: '15%' }} />

      <div className="container">
        
        {/* Proportional Header */}
        <div style={{ marginBottom: '40px' }}>
          <span className="glass-pill" style={{ marginBottom: '12px' }}>
            <Activity size={13} color="#00f0ff" /> HIGH-OCTANE BENCHMARKS
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '32px', /* Proportional 32px */
              fontWeight: 800,
              color: 'var(--colors-primary)',
              textTransform: 'uppercase',
              marginTop: '8px'
            }}
          >
            TELEMETRY & DYNAMICS MATRIX
          </h2>
        </div>

        {/* 6-Up Glassmorphism Spec Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px'
          }}
        >
          {telemetryData.map((spec, idx) => {
            const IconComp = spec.icon;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '24px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '170px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <IconComp size={18} color={spec.highlight} />
                  </div>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>0{idx + 1}</span>
                </div>

                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '28px', /* Proportional 28px value */
                      fontWeight: 800,
                      color: spec.highlight,
                      display: 'block',
                      marginBottom: '4px'
                    }}
                  >
                    {spec.value}
                  </span>

                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '1px',
                      color: 'var(--colors-body)',
                      textTransform: 'uppercase'
                    }}
                  >
                    {spec.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
