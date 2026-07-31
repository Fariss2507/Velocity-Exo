import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

const projectsData = [
  {
    id: 'acoustic-labs',
    number: '01',
    title: 'ACOUSTIC LABS — NEXT-GEN AUDIOPHILE HARDWARE',
    year: '2026',
    category: 'Strategy, Creative, Communications + marketing',
    summary: 'A dark-canvas WebGL digital experience and physical acoustic hardware showcase powered by custom Three.js caustics shaders.',
    details: {
      client: 'Acoustic Labs Tokyo',
      role: 'Brand Identity, WebGL Shader Architecture, Motion & Digital Strategy',
      impact: '+340% organic engagement and Red Dot Best of the Best 2026 award.',
      description: 'Acoustic Labs explores the boundary between dark industrial acoustic engineering and digital refractive light. By employing custom WebGL caustics and physical ray-marching shaders, we created a WebGL flagship experience that feels tactile, physical, and weightless.'
    }
  },
  {
    id: 'maison-void',
    number: '02',
    title: 'MAISON VOID — LUXURY FASHION & KINETIC WEBGL',
    year: '2025',
    category: 'Creative, Communications + marketing, WebGL',
    summary: 'A dark-mode luxury flagship refusal of traditional e-commerce grids in favor of cinematic stacked typography.',
    details: {
      client: 'Maison Void Paris',
      role: 'E-Commerce Strategy, Creative Direction, Custom Type Scale Implementation',
      impact: '1.8M unique visitors during Paris Fashion Week debut.',
      description: 'Stripping away decorative borders and background fills, Maison Void relies strictly on scale contrast (136px display paired with 18px body copy) and smooth optical focus transitions. The sole interactive CTA is an outlined contact button.'
    }
  },
  {
    id: 'kengo-spatial',
    number: '03',
    title: 'KENGO SPATIAL — GENERATIVE ARCHITECTURAL SUITE',
    year: '2025',
    category: 'Strategy, Engineering, Spatial Computing',
    summary: 'A multi-modal generative spatial computing suite for architectural visualization and high-contrast ambient UI.',
    details: {
      client: 'Kengo Studio Zurich',
      role: 'Spatial UI Architecture, Generative Algorithms, Brand Strategy',
      impact: 'Adopted across 14 international architectural retrospectives.',
      description: 'Built around the principle of zero-fill, zero-shadow minimalist chrome, Kengo Spatial allows users to manipulate architectural light models in real-time. High contrast #fffdf9 typography guides visual hierarchy across massive 105px display viewports.'
    }
  },
  {
    id: 'synthetic-ethos',
    number: '04',
    title: 'SYNTHETIC ETHOS — AUTONOMOUS AI POSITIONING',
    year: '2024',
    category: 'Strategy, Creative, Machine Learning',
    summary: 'Positioning and global campaign for a groundbreaking autonomous AI research lab.',
    details: {
      client: 'Ethos Labs San Francisco',
      role: 'Global Positioning, Brand Identity System, Interactive Documentation',
      impact: 'Secured $85M Series B funding following brand relaunch.',
      description: 'How do you represent invisible machine intelligence? By creating a monochromatic dark canvas broken only by prismatic RGB light dispersion. Synthetic Ethos defined a new language for high-rigor AI research.'
    }
  }
];

export default function SelectedWorks() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="work"
      style={{
        paddingTop: 'var(--section-gap)', /* 108px */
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
            marginBottom: '64px'
          }}
        >
          {/* Eyebrow Label */}
          <span
            style={{
              fontFamily: 'var(--font-neue-montreal)',
              fontSize: '17px',
              color: 'var(--color-fog-blue)',
              textTransform: 'uppercase',
              letterSpacing: '0.34px'
            }}
          >
            01 / SELECTED WORK
          </span>

          {/* Section Heading (Neue Montreal 400 at 18–22px, #fffdf9, max-width ~440px, left-aligned) */}
          <h2
            style={{
              fontFamily: 'var(--font-neue-montreal)',
              fontSize: 'var(--text-body-lg)', /* 22px */
              fontWeight: 400,
              lineHeight: 1.5,
              color: 'var(--color-bone-white)',
              maxWidth: '440px'
            }}
          >
            Building brand value is our singular mission. A curated archive of work defined by scale, restraint, and optical precision.
          </h2>
        </div>

        {/* Case Studies List */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {projectsData.map((project) => (
            <div
              key={project.id}
              style={{
                borderTop: '1px solid var(--color-ash-border)', /* 1px hairline divider #403f3f */
                paddingTop: '32px',
                paddingBottom: '10px'
              }}
            >
              {/* Top Case Study Title Link Row */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '20px',
                  cursor: 'pointer'
                }}
                onClick={() => setSelectedProject(project)}
              >
                {/* Case Study Title Link (Neue Montreal 400 at 33px, #fffdf9, letter-spacing -0.33px, line-height 1.2, hover shift to #6f879c) */}
                <h3
                  className="case-study-title"
                  style={{
                    fontFamily: 'var(--font-neue-montreal)',
                    fontSize: 'var(--text-heading-sm)', /* 33px */
                    fontWeight: 400,
                    lineHeight: 'var(--leading-heading-sm)', /* 1.2 */
                    letterSpacing: 'var(--tracking-heading-sm)', /* -0.33px */
                    color: 'var(--color-bone-white)',
                    transition: 'color 0.5s cubic-bezier(0.52, 0.01, 0, 1)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <span style={{ fontSize: '18px', color: 'var(--color-fog-blue)' }}>{project.number}</span>
                  {project.title}
                </h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-neue-montreal)',
                      fontSize: '18px',
                      color: 'var(--color-fog-blue)'
                    }}
                  >
                    {project.year}
                  </span>
                  <span
                    className="arrow-icon"
                    style={{
                      display: 'inline-flex',
                      color: 'var(--color-bone-white)',
                      transition: 'transform 0.5s cubic-bezier(0.52, 0.01, 0, 1)'
                    }}
                  >
                    <ArrowUpRight size={28} />
                  </span>
                </div>
              </div>

              {/* Ghost Service Label (Role: Service-category metadata, Fog Blue #6f879c, 20px, 20px pt, 30px pb) */}
              <div
                style={{
                  paddingTop: '20px',
                  paddingBottom: '30px'
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-neue-montreal)',
                    fontSize: 'var(--text-body)', /* 20px */
                    fontWeight: 400,
                    color: 'var(--color-fog-blue)',
                    lineHeight: 1.2
                  }}
                >
                  {project.category}
                </p>
              </div>
            </div>
          ))}

          {/* Bottom Hairline Divider */}
          <div style={{ borderBottom: '1px solid var(--color-ash-border)' }} />
        </div>

      </div>

      {/* Case Study Detail Modal / Drawer */}
      {selectedProject && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'rgba(16, 16, 16, 0.95)',
            backdropFilter: 'blur(20px)',
            zIndex: 200,
            display: 'flex',
            justifyContent: 'flex-end'
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '720px',
              height: '100%',
              backgroundColor: 'var(--surface-graphite-veil)', /* #495764 surface */
              borderLeft: '1px solid var(--color-ash-border)',
              padding: '60px 40px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'absolute',
                top: '32px',
                right: '32px',
                background: 'transparent',
                border: 'none',
                color: 'var(--color-bone-white)',
                cursor: 'pointer'
              }}
            >
              <X size={32} />
            </button>

            <div>
              <span
                style={{
                  fontFamily: 'var(--font-neue-montreal)',
                  fontSize: '15px',
                  color: 'var(--color-fog-blue)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15px'
                }}
              >
                CASE STUDY / {selectedProject.number}
              </span>

              <h2
                style={{
                  fontFamily: 'var(--font-neue-montreal)',
                  fontSize: '36px',
                  fontWeight: 400,
                  color: 'var(--color-bone-white)',
                  marginTop: '16px',
                  marginBottom: '24px',
                  lineHeight: 1.2
                }}
              >
                {selectedProject.title}
              </h2>

              <div
                style={{
                  paddingTop: '16px',
                  paddingBottom: '24px',
                  borderTop: '1px solid var(--color-ash-border)',
                  borderBottom: '1px solid var(--color-ash-border)',
                  marginBottom: '32px'
                }}
              >
                <p style={{ fontSize: '20px', color: 'var(--color-bone-white)', lineHeight: 1.5 }}>
                  {selectedProject.details.description}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div>
                  <span style={{ fontSize: '14px', color: 'var(--color-fog-blue)', textTransform: 'uppercase' }}>CLIENT</span>
                  <p style={{ fontSize: '20px', color: 'var(--color-bone-white)', marginTop: '4px' }}>{selectedProject.details.client}</p>
                </div>
                <div>
                  <span style={{ fontSize: '14px', color: 'var(--color-fog-blue)', textTransform: 'uppercase' }}>ROLE</span>
                  <p style={{ fontSize: '20px', color: 'var(--color-bone-white)', marginTop: '4px' }}>{selectedProject.details.role}</p>
                </div>
                <div>
                  <span style={{ fontSize: '14px', color: 'var(--color-fog-blue)', textTransform: 'uppercase' }}>OUTCOME</span>
                  <p style={{ fontSize: '20px', color: 'var(--color-bone-white)', marginTop: '4px' }}>{selectedProject.details.impact}</p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '48px' }}>
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--color-bone-white)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px 24px',
                  color: 'var(--color-bone-white)',
                  fontFamily: 'var(--font-neue-montreal)',
                  fontSize: '14px',
                  textTransform: 'uppercase',
                  cursor: 'pointer'
                }}
              >
                CLOSE CASE STUDY
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .case-study-title:hover {
          color: var(--color-fog-blue) !important;
        }
        .case-study-title:hover + div .arrow-icon {
          transform: translate(4px, -4px);
        }
      `}</style>
    </section>
  );
}
