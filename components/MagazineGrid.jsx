import React from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';

const editorialArticles = [
  {
    id: 'ed-1',
    tag: 'AERODYNAMICS · FLUGPLATZ',
    title: 'THE SCIENCE OF GROUND EFFECT DOWNFORCE.',
    image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1000&q=90',
    excerpt: 'How carbon fiber floor venturi tunnels and active rear wings generate over 1,100 kg of downforce without drag penalty.'
  },
  {
    id: 'ed-2',
    tag: 'MATERIALS · CARBON COMPOSITES',
    title: 'FORGED CARBON & TITANIUM EXHAUST SYSTEMS.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=90',
    excerpt: 'Examining weight reduction technology that saves up to 45 kilograms in unsprung mass across track supercars.'
  },
  {
    id: 'ed-3',
    tag: 'ENGINEERING · HYBRID TORQUE',
    title: 'INSTANT TORQUE VECTORING AT THE LIMIT.',
    image: '/koenigsegg-jesko.jpg',
    excerpt: 'Dual front electric motors delivering individual wheel speed control for razor-sharp turn-in responsiveness.'
  }
];

export default function MagazineGrid() {
  return (
    <section
      id="insights"
      style={{
        paddingTop: 'var(--spacing-section)',
        paddingBottom: 'var(--spacing-section)',
        backgroundColor: 'var(--colors-canvas)'
      }}
    >
      <div className="container">
        
        {/* Proportional Section Header */}
        <div style={{ marginBottom: '40px' }}>
          <span className="glass-pill" style={{ marginBottom: '12px' }}>
            <BookOpen size={13} color="#00f0ff" /> SUPERCAR INSIGHTS
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '32px', /* Proportional 32px title */
              fontWeight: 800,
              color: 'var(--colors-primary)',
              textTransform: 'uppercase',
              marginTop: '8px'
            }}
          >
            EDITORIAL & AERODYNAMIC CHRONICLES
          </h2>
        </div>

        {/* 3-Up Glass Card Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px'
          }}
        >
          {editorialArticles.map((article) => (
            <article
              key={article.id}
              className="glass-card"
              style={{
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div>
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16/9',
                    backgroundImage: `url(${article.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '10px',
                    marginBottom: '16px',
                    overflow: 'hidden'
                  }}
                />

                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '1px',
                    color: '#00f0ff',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '8px'
                  }}
                >
                  {article.tag}
                </span>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '20px', /* Proportional 20px title */
                    fontWeight: 800,
                    lineHeight: 1.2,
                    color: 'var(--colors-primary)',
                    textTransform: 'uppercase',
                    marginBottom: '8px'
                  }}
                >
                  {article.title}
                </h3>

                <p
                  style={{
                    fontSize: '14px',
                    fontWeight: 300,
                    lineHeight: 1.5,
                    color: 'var(--colors-body)',
                    marginBottom: '20px'
                  }}
                >
                  {article.excerpt}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '1px',
                  color: 'var(--colors-primary)',
                  textTransform: 'uppercase',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  paddingTop: '12px'
                }}
              >
                READ JOURNAL <ArrowUpRight size={14} />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
