import React, { useState } from 'react';
import PrismCanvas from './PrismCanvas';
import { Sliders, RefreshCw, Eye, Box } from 'lucide-react';

export default function PrismStudio() {
  const [dispersion, setDispersion] = useState(1.2);
  const [speed, setSpeed] = useState(1.0);
  const [cubesCount, setCubesCount] = useState(5);
  const [wireframe, setWireframe] = useState(false);

  return (
    <section
      id="studio"
      style={{
        paddingTop: 'var(--section-gap)',
        paddingBottom: 'var(--section-gap)',
        backgroundColor: 'var(--color-obsidian)',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            marginBottom: '48px'
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-neue-montreal)',
              fontSize: '17px',
              color: 'var(--color-fog-blue)',
              textTransform: 'uppercase',
              letterSpacing: '0.34px'
            }}
          >
            03 / PRISM LAB & SHADER ENGINE
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-neue-montreal)',
              fontSize: 'var(--text-heading-lg)', /* 56px */
              fontWeight: 400,
              lineHeight: 'var(--leading-heading-lg)',
              letterSpacing: 'var(--tracking-heading-lg)',
              color: 'var(--color-bone-white)',
              maxWidth: '800px'
            }}
          >
            Interactive Optical Dispersion Studio
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-neue-montreal)',
              fontSize: 'var(--text-body-lg)',
              color: 'var(--color-fog-blue)',
              maxWidth: '540px'
            }}
          >
            Adjust physical refractivity, RGB dispersion offsets (#ff2a2a, #2a7fff, #2aff2a), and glass cube geometry parameters in real-time.
          </p>
        </div>

        {/* Interactive Workspace Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 340px',
            gap: '32px',
            alignItems: 'stretch'
          }}
          className="studio-grid"
        >
          {/* Main 3D Canvas Box */}
          <div
            style={{
              backgroundColor: 'var(--surface-graphite-veil)', /* #495764 surface */
              borderRadius: 'var(--radius-cards)', /* 15px */
              border: '1px solid var(--color-ash-border)',
              height: '520px',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <PrismCanvas
              dispersionIntensity={dispersion}
              rotationSpeed={speed}
              cubesCount={cubesCount}
              wireframe={wireframe}
              interactive={true}
            />

            {/* Canvas Badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                display: 'flex',
                gap: '12px'
              }}
            >
              <span
                style={{
                  backgroundColor: 'rgba(16, 16, 16, 0.8)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid var(--color-ash-border)',
                  borderRadius: 'var(--radius-tags)', /* 9999px pill tag */
                  padding: '6px 14px',
                  fontSize: '13px',
                  fontFamily: 'var(--font-neue-montreal)',
                  color: 'var(--color-bone-white)'
                }}
              >
                RGB CAUSTICS ACTIVE
              </span>
              <span
                style={{
                  backgroundColor: 'rgba(16, 16, 16, 0.8)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid var(--color-ash-border)',
                  borderRadius: 'var(--radius-tags)',
                  padding: '6px 14px',
                  fontSize: '13px',
                  fontFamily: 'var(--font-neue-montreal)',
                  color: 'var(--color-fog-blue)'
                }}
              >
                WEBGL 2.0
              </span>
            </div>
          </div>

          {/* Controls Panel */}
          <div
            style={{
              backgroundColor: 'var(--surface-graphite-veil)',
              borderRadius: 'var(--radius-cards)',
              border: '1px solid var(--color-ash-border)',
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                <Sliders size={20} color="var(--color-bone-white)" />
                <span style={{ fontSize: '15px', color: 'var(--color-bone-white)', textTransform: 'uppercase' }}>
                  SHADER PARAMETERS
                </span>
              </div>

              {/* Slider 1: Dispersion Intensity */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label style={{ fontSize: '14px', color: 'var(--color-fog-blue)' }}>RGB Dispersion</label>
                  <span style={{ fontSize: '14px', color: 'var(--color-bone-white)' }}>{dispersion.toFixed(2)}x</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="2.5"
                  step="0.1"
                  value={dispersion}
                  onChange={(e) => setDispersion(parseFloat(e.target.value))}
                  style={{
                    width: '100%',
                    accentColor: 'var(--color-bone-white)',
                    cursor: 'pointer'
                  }}
                />
              </div>

              {/* Slider 2: Rotation Speed */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label style={{ fontSize: '14px', color: 'var(--color-fog-blue)' }}>Rotation Velocity</label>
                  <span style={{ fontSize: '14px', color: 'var(--color-bone-white)' }}>{speed.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="3.0"
                  step="0.1"
                  value={speed}
                  onChange={(e) => setSpeed(parseFloat(e.target.value))}
                  style={{
                    width: '100%',
                    accentColor: 'var(--color-bone-white)',
                    cursor: 'pointer'
                  }}
                />
              </div>

              {/* Slider 3: Cubes Count */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label style={{ fontSize: '14px', color: 'var(--color-fog-blue)' }}>Cluster Cubes</label>
                  <span style={{ fontSize: '14px', color: 'var(--color-bone-white)' }}>{cubesCount} Cubes</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="5"
                  step="1"
                  value={cubesCount}
                  onChange={(e) => setCubesCount(parseInt(e.target.value, 10))}
                  style={{
                    width: '100%',
                    accentColor: 'var(--color-bone-white)',
                    cursor: 'pointer'
                  }}
                />
              </div>

              {/* Wireframe Toggle */}
              <button
                onClick={() => setWireframe(!wireframe)}
                style={{
                  width: '100%',
                  background: wireframe ? 'var(--color-bone-white)' : 'transparent',
                  border: '1px solid var(--color-bone-white)',
                  borderRadius: 'var(--radius-md)',
                  padding: '10px 16px',
                  color: wireframe ? 'var(--color-obsidian)' : 'var(--color-bone-white)',
                  fontSize: '14px',
                  fontFamily: 'var(--font-neue-montreal)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <Eye size={16} />
                {wireframe ? 'WIREFRAME MODE ON' : 'ENABLE WIREFRAME'}
              </button>
            </div>

            {/* Reset Controls */}
            <button
              onClick={() => {
                setDispersion(1.2);
                setSpeed(1.0);
                setCubesCount(5);
                setWireframe(false);
              }}
              style={{
                marginTop: '24px',
                background: 'transparent',
                border: 'none',
                color: 'var(--color-fog-blue)',
                fontSize: '13px',
                fontFamily: 'var(--font-neue-montreal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              <RefreshCw size={14} /> RESET PARAMETERS
            </button>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .studio-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
