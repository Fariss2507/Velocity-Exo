import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

const mModels = [
  {
    id: 'm3-cs',
    badge: 'SPECIAL EDITION',
    name: 'BMW M3 CS',
    power: '543 HP · 3.2s 0-100 KM/H',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=90',
    description: 'The BMW M3 CS combines an explosive 543-hp M TwinPower Turbo inline 6-cylinder engine with intelligent M xDrive and intelligent lightweight carbon fiber construction.',
    specs: {
      power: '543 HP @ 6,250 RPM',
      acceleration: '3.2 SECONDS (0-100 KM/H)',
      topSpeed: '307 KM/H',
      drivetrain: 'M xDrive AWD WITH 2WD MODE'
    }
  },
  {
    id: 'm4-csl',
    badge: 'MOTORSPORT LIGHTWEIGHT',
    name: 'BMW M4 CSL',
    power: '543 HP · RWD TRACK PRECISION',
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=90',
    description: 'Re-engineering track supremacy. Ultra-lightweight carbon bucket seats, carbon bonnet, and titanium exhaust silhouette for unyielding lap records.',
    specs: {
      power: '543 HP @ 6,250 RPM',
      acceleration: '3.6 SECONDS (0-100 KM/H)',
      topSpeed: '307 KM/H',
      drivetrain: 'PURE REAR-WHEEL DRIVE (RWD)'
    }
  },
  {
    id: 'xm-red',
    badge: 'PLUG-IN HYBRID POWER',
    name: 'BMW XM LABEL RED',
    power: '738 HP · 1,000 NM TORQUE',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=90',
    description: 'The most powerful BMW M road car ever created. M HYBRID powertrain fusing a high-revving V8 engine with M High Performance electric drive.',
    specs: {
      power: '738 HP COMBINED SYSTEM',
      acceleration: '3.8 SECONDS (0-100 KM/H)',
      topSpeed: '290 KM/H',
      drivetrain: 'M xDrive HYBRID AWD'
    }
  }
];

export default function ModelGrid() {
  const [selectedModel, setSelectedModel] = useState(null);

  return (
    <section
      id="models"
      style={{
        paddingTop: 'var(--spacing-section)', /* 96px */
        paddingBottom: 'var(--spacing-section)',
        backgroundColor: 'var(--colors-canvas)'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '64px' }}>
          <span
            style={{
              fontFamily: 'var(--font-bmw)',
              fontSize: 'var(--typography-label-uppercase)',
              fontWeight: 700,
              letterSpacing: 'var(--tracking-uppercase)',
              color: 'var(--colors-body)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '12px'
            }}
          >
            ///M HIGH-PERFORMANCE LINEUP
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-bmw)',
              fontSize: 'var(--typography-display-lg)', /* 56px */
              fontWeight: 700,
              lineHeight: 1.05,
              color: 'var(--colors-primary)',
              textTransform: 'uppercase'
            }}
          >
            MORE NEW M MODELS.
          </h2>
        </div>

        {/* 3-Up Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--spacing-lg)' /* 24px */
          }}
        >
          {mModels.map((model) => (
            <div
              key={model.id}
              style={{
                backgroundColor: 'var(--colors-canvas)',
                borderRadius: 'var(--rounded-none)', /* 0px radius */
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
              onClick={() => setSelectedModel(model)}
            >
              <div>
                {/* 16:10 Automotive Photo Container */}
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16/10',
                    backgroundImage: `url(${model.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    marginBottom: '20px',
                    borderRadius: 'var(--rounded-none)'
                  }}
                />

                {/* Badge Tag */}
                <span
                  style={{
                    fontFamily: 'var(--font-bmw)',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '1px',
                    color: 'var(--colors-m-red)',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '8px'
                  }}
                >
                  {model.badge}
                </span>

                {/* Model Title (40px UPPERCASE 700) */}
                <h3
                  style={{
                    fontFamily: 'var(--font-bmw)',
                    fontSize: 'var(--typography-display-md)', /* 40px */
                    fontWeight: 700,
                    lineHeight: 1.1,
                    color: 'var(--colors-primary)',
                    textTransform: 'uppercase',
                    marginBottom: '8px'
                  }}
                >
                  {model.name}
                </h3>

                {/* Specs Subtitle (300 Light) */}
                <p
                  style={{
                    fontFamily: 'var(--font-bmw)',
                    fontSize: '15px',
                    fontWeight: 300,
                    color: 'var(--colors-body)',
                    marginBottom: '24px'
                  }}
                >
                  {model.power}
                </p>
              </div>

              {/* Text Link with Chevron */}
              <div style={{ borderTop: '1px solid var(--colors-hairline)', paddingTop: '16px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-bmw)',
                    fontSize: 'var(--typography-label-uppercase)',
                    fontWeight: 700,
                    letterSpacing: 'var(--tracking-uppercase)',
                    color: 'var(--colors-primary)',
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  EXPLORE THIS MODEL <ArrowRight size={16} />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Model Spec Overlay */}
      {selectedModel && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.95)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setSelectedModel(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '800px',
              backgroundColor: 'var(--colors-surface-card)', /* #1a1a1a */
              border: '1px solid var(--colors-hairline)',
              borderRadius: 'var(--rounded-none)',
              padding: '48px 40px',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedModel(null)}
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
              <X size={28} />
            </button>

            <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '1.5px', color: 'var(--colors-m-red)', textTransform: 'uppercase' }}>
              {selectedModel.badge}
            </span>

            <h2 style={{ fontSize: '40px', fontWeight: 700, textTransform: 'uppercase', marginTop: '8px', marginBottom: '16px' }}>
              {selectedModel.name}
            </h2>

            <p style={{ fontSize: '18px', fontWeight: 300, color: 'var(--colors-body-strong)', lineHeight: 1.5, marginBottom: '32px' }}>
              {selectedModel.description}
            </p>

            {/* Spec Matrix Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
              <div style={{ backgroundColor: 'var(--colors-surface-soft)', padding: '20px', border: '1px solid var(--colors-hairline)' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', color: 'var(--colors-muted)' }}>ENGINE OUTPUT</span>
                <p style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px' }}>{selectedModel.specs.power}</p>
              </div>
              <div style={{ backgroundColor: 'var(--colors-surface-soft)', padding: '20px', border: '1px solid var(--colors-hairline)' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', color: 'var(--colors-muted)' }}>ACCELERATION</span>
                <p style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px' }}>{selectedModel.specs.acceleration}</p>
              </div>
              <div style={{ backgroundColor: 'var(--colors-surface-soft)', padding: '20px', border: '1px solid var(--colors-hairline)' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', color: 'var(--colors-muted)' }}>TOP SPEED</span>
                <p style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px' }}>{selectedModel.specs.topSpeed}</p>
              </div>
              <div style={{ backgroundColor: 'var(--colors-surface-soft)', padding: '20px', border: '1px solid var(--colors-hairline)' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', color: 'var(--colors-muted)' }}>DRIVETRAIN</span>
                <p style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px' }}>{selectedModel.specs.drivetrain}</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedModel(null)}
              className="btn-primary-outline"
              style={{ width: '100%' }}
            >
              CLOSE SPECIFICATION SHEET
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
