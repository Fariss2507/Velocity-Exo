import React from 'react';

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      style={{
        paddingTop: 'var(--section-gap)',
        paddingBottom: 'var(--section-gap)',
        backgroundColor: 'var(--color-obsidian)',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '80px' }}>
          <span
            style={{
              fontFamily: 'var(--font-neue-montreal)',
              fontSize: '17px',
              color: 'var(--color-fog-blue)',
              textTransform: 'uppercase',
              letterSpacing: '0.34px'
            }}
          >
            04 / STUDIO PHILOSOPHY
          </span>
        </div>

        {/* Cinematic Display Headline Block (105px, line-height 1.01, tracking -2.1px) */}
        <div style={{ marginBottom: '80px' }}>
          <h2
            className="philosophy-display-title"
            style={{
              fontFamily: 'var(--font-neue-montreal)',
              fontSize: 'var(--text-display-sm)', /* 105px */
              fontWeight: 400,
              lineHeight: 'var(--leading-display-sm)', /* 1.01 */
              letterSpacing: 'var(--tracking-display-sm)', /* -2.1px */
              color: 'var(--color-bone-white)',
              maxWidth: '1200px'
            }}
          >
            Authority comes from scale, not bold stroke weight.
          </h2>
        </div>

        {/* Narrative Columns Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '48px',
            borderTop: '1px solid var(--color-ash-border)',
            paddingTop: '48px'
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-neue-montreal)',
                fontSize: '15px',
                color: 'var(--color-fog-blue)',
                textTransform: 'uppercase',
                marginBottom: '16px',
                display: 'block'
              }}
            >
              01 / THE DARK CANVAS
            </span>
            <p
              style={{
                fontFamily: 'var(--font-neue-montreal)',
                fontSize: 'var(--text-body-lg)', /* 22px */
                fontWeight: 400,
                lineHeight: 1.5,
                color: 'var(--color-bone-white)'
              }}
            >
              We operate in a cinematic dark void: near-black canvas at #101010 punctuated by off-white #fffdf9. We refuse decorative shadows, gradient buttons, and noisy UI chrome. Differentiation happens strictly through spacing, scale, and the prism caustics that act as our sole chromatic voice.
            </p>
          </div>

          <div>
            <span
              style={{
                fontFamily: 'var(--font-neue-montreal)',
                fontSize: '15px',
                color: 'var(--color-fog-blue)',
                textTransform: 'uppercase',
                marginBottom: '16px',
                display: 'block'
              }}
            >
              02 / NEUE MONTREAL 400
            </span>
            <p
              style={{
                fontFamily: 'var(--font-neue-montreal)',
                fontSize: 'var(--text-body-lg)', /* 22px */
                fontWeight: 400,
                lineHeight: 1.5,
                color: 'var(--color-bone-white)'
              }}
            >
              Typography is overwhelmingly Neue Montreal weight 400 — a deliberate refusal of heavy stroke weights. We construct hierarchy through a 7.5x scale ratio between display headlines (136px) and body copy (18px), keeping multi-line stacks tight and sculptural.
            </p>
          </div>
        </div>

        {/* Stats Band on Graphite Veil Surface */}
        <div
          style={{
            marginTop: '80px',
            backgroundColor: 'var(--surface-graphite-veil)',
            borderRadius: 'var(--radius-cards)',
            border: '1px solid var(--color-ash-border)',
            padding: '48px 40px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '40px'
          }}
        >
          <div>
            <span style={{ fontSize: '56px', fontFamily: 'var(--font-neue-montreal)', color: 'var(--color-bone-white)', display: 'block', lineHeight: 1 }}>
              100%
            </span>
            <span style={{ fontSize: '15px', color: 'var(--color-fog-blue)', textTransform: 'uppercase', marginTop: '8px', display: 'block' }}>
              DARK CANVAS RIGOR
            </span>
          </div>

          <div>
            <span style={{ fontSize: '56px', fontFamily: 'var(--font-neue-montreal)', color: 'var(--color-bone-white)', display: 'block', lineHeight: 1 }}>
              0px
            </span>
            <span style={{ fontSize: '15px', color: 'var(--color-fog-blue)', textTransform: 'uppercase', marginTop: '8px', display: 'block' }}>
              BOX SHADOW ELEVATION
            </span>
          </div>

          <div>
            <span style={{ fontSize: '56px', fontFamily: 'var(--font-neue-montreal)', color: 'var(--color-bone-white)', display: 'block', lineHeight: 1 }}>
              #fffdf9
            </span>
            <span style={{ fontSize: '15px', color: 'var(--color-fog-blue)', textTransform: 'uppercase', marginTop: '8px', display: 'block' }}>
              UNIFIED BONE WHITE TYPE
            </span>
          </div>

          <div>
            <span style={{ fontSize: '56px', fontFamily: 'var(--font-neue-montreal)', color: 'var(--color-bone-white)', display: 'block', lineHeight: 1 }}>
              6.65s
            </span>
            <span style={{ fontSize: '15px', color: 'var(--color-fog-blue)', textTransform: 'uppercase', marginTop: '8px', display: 'block' }}>
              PRISM SHIMMER CYCLE
            </span>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .philosophy-display-title {
            font-size: 56px !important;
            letter-spacing: -1px !important;
          }
        }
      `}</style>
    </section>
  );
}
