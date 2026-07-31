import React from 'react';
import { Layers, Compass, Sparkles, Terminal } from 'lucide-react';

const capabilitiesList = [
  {
    icon: Compass,
    title: 'STRATEGY & ARCHITECTURE',
    subtitle: 'High-Rigor Brand Positioning & Taxonomy',
    deliverables: [
      'Core Brand Narrative & Voice',
      'Market Taxonomy & Positioning',
      'Digital Ecosystem Architecture',
      'Executive Design Governance'
    ]
  },
  {
    icon: Sparkles,
    title: 'CREATIVE & DIRECTION',
    subtitle: 'Cinematic Visual Systems & Motion',
    deliverables: [
      'Sculptural Typographic Systems',
      '3D Light & Shader Direction',
      'Minimal High-Contrast UI Chrome',
      'Motion Design & Focus Curves'
    ]
  },
  {
    icon: Terminal,
    title: 'COMMUNICATIONS & TECH',
    subtitle: 'Custom WebGL & Interactive Systems',
    deliverables: [
      'Three.js Glass Prism Shaders',
      'High-Performance Web Apps',
      'Continuous Scroll Orchestration',
      'Design Token Systems & Architecture'
    ]
  }
];

export default function Capabilities() {
  return (
    <section
      id="expertise"
      style={{
        paddingTop: 'var(--section-gap)',
        paddingBottom: 'var(--section-gap)',
        backgroundColor: 'var(--color-obsidian)',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Eyebrow & Headline */}
        <div style={{ marginBottom: '64px' }}>
          <span
            style={{
              fontFamily: 'var(--font-neue-montreal)',
              fontSize: '17px',
              color: 'var(--color-fog-blue)',
              textTransform: 'uppercase',
              letterSpacing: '0.34px'
            }}
          >
            02 / CAPABILITIES & TAXONOMY
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-neue-montreal)',
              fontSize: 'var(--text-heading-lg)', /* 56px */
              fontWeight: 400,
              lineHeight: 'var(--leading-heading-lg)', /* 1.13 */
              letterSpacing: 'var(--tracking-heading-lg)', /* -0.56px */
              color: 'var(--color-bone-white)',
              marginTop: '16px',
              maxWidth: '840px'
            }}
          >
            We operate at the convergence of pure monochrome typography and physical light rendering.
          </h2>
        </div>

        {/* 3 Graphite Veil Surface Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px'
          }}
        >
          {capabilitiesList.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--surface-graphite-veil)', /* #495764 */
                  borderRadius: 'var(--radius-cards)', /* 15px */
                  border: '1px solid var(--color-ash-border)', /* #403f3f */
                  padding: '40px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '380px',
                  transition: 'transform 0.5s cubic-bezier(0.52, 0.01, 0, 1)'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-6px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                    <IconComp size={32} color="var(--color-bone-white)" />
                    <span style={{ fontSize: '15px', color: 'var(--color-fog-blue)' }}>0{idx + 1}</span>
                  </div>

                  {/* Heading strictly 36px weight 700 reserved for subheadings */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-neue-montreal)',
                      fontSize: 'var(--text-heading)', /* 36px */
                      fontWeight: 700, /* 700 weight reserved for 36px subheadings */
                      color: 'var(--color-bone-white)',
                      lineHeight: 'var(--leading-heading)', /* 1.5 */
                      marginBottom: '8px'
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      fontFamily: 'var(--font-neue-montreal)',
                      fontSize: '18px',
                      color: 'var(--color-fog-blue)',
                      marginBottom: '32px'
                    }}
                  >
                    {item.subtitle}
                  </p>
                </div>

                {/* Deliverables List */}
                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    borderTop: '1px solid var(--color-ash-border)',
                    paddingTop: '20px'
                  }}
                >
                  {item.deliverables.map((deliv, i) => (
                    <li
                      key={i}
                      style={{
                        fontFamily: 'var(--font-neue-montreal)',
                        fontSize: '15px',
                        color: 'var(--color-bone-white)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      <span
                        style={{
                          width: '4px',
                          height: '4px',
                          backgroundColor: 'var(--color-bone-white)',
                          borderRadius: '50%'
                        }}
                      />
                      {deliv}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
