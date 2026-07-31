import React, { useState } from 'react';
import { BookOpen, Clock, User, ArrowUpRight, X, Sparkles } from 'lucide-react';

const blogsData = [
  {
    id: 'blog-1',
    category: 'TRACK TELEMETRY · NÜRBURGRING',
    title: 'TAMING THE NORDSCHLEIFE: 911 GT3 RS SUB-7 MINUTE LAP BREAKDOWN',
    author: 'Marcus Vance',
    role: 'Chief Track Instructor',
    date: 'JULY 2026',
    readTime: '6 MIN READ',
    image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=90',
    summary: 'An in-depth telemetry telemetry breakdown analyzing DRS wing deflection, corner entry speeds, and tire temperature management at the Green Hell.',
    fullContent: `
The Nürburgring Nordschleife remains the ultimate proving ground for automotive engineering. Spanning 20.8 kilometers with 73 turns and over 300 meters of elevation change, setting a lap record requires more than raw horsepower—it demands aerodynamic precision.

### 1. Active DRS Wing Telemetry
During our high-speed runs through the Flugplatz and Döttinger Höhe straight, the active Drag Reduction System (DRS) automatically flattens the rear wing elements within 0.2 seconds. This drops overall drag coefficients by 32%, allowing the GT3 RS to reach 296 km/h effortlessly.

### 2. High-Speed Cornering G-Forces
Through the double-apex at Schwedenkreuz, lateral cornering acceleration peaked at an extraordinary 1.55 G. The double-wishbone front axle geometry maintains maximum contact patch even under severe vertical compressions.

### 3. Track Driver Setup Tips
When renting the GT3 RS for track sessions at Nürburgring, we recommend setting damper rebound to Track Setting 3 and traction control to TC-Off Stage 2 for optimal rotation on apex entry.
`
  },
  {
    id: 'blog-2',
    category: 'POWERTRAIN · V12 HYBRID',
    title: 'LAMBORGHINI REVUELTO: THE V12 HYBRID TORQUE REVOLUTION',
    author: 'Elena Rostova',
    role: 'Powertrain Specialist',
    date: 'JUNE 2026',
    readTime: '8 MIN READ',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=90',
    summary: 'Examining Sant’Agata’s 1,001 HP HPEV architecture. How triple electric motors eliminate turbo lag and deliver instantaneous apex exit speed.',
    fullContent: `
Lamborghini’s transition into high-performance electrification has redefined super sports car dynamics. The Revuelto retains the iconic naturally aspirated V12 heart while introducing a cutting-edge triple electric motor system.

### 1. Naturally Aspirated 6.5L V12 Core
The mid-mounted L545 6.5L engine is the lightest and most powerful 12-cylinder ever produced by Lamborghini, producing 825 HP at 9,250 RPM.

### 2. Electric Torque Vectoring
Two axial flux electric motors mounted on the front axle provide instantaneous torque vectoring. During high-speed cornering, the outer wheel receives additional forward torque while the inner wheel receives regenerative braking force, pulling the car tightly into the line.

### 3. E-Roadster Track Impression
On open track sessions, the transition between electric boost and raw V12 scream is seamless. Power delivery feels linear and relentless from 0 to 350 km/h.
`
  },
  {
    id: 'blog-3',
    category: 'HOROLOGY & HYPERCARS',
    title: 'BUGATTI TOURBILLON: V16 HOROLOGICAL ENGINEERING AT 445 KM/H',
    author: 'Jean-Luc Blanc',
    role: 'Aerodynamics Lead',
    date: 'MAY 2026',
    readTime: '10 MIN READ',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=90',
    summary: 'Cosworth-developed 8.3L naturally aspirated V16 meets Swiss watchmaking instrumentation in Bugatti’s 1,800 HP hypercar flagship.',
    fullContent: `
The Bugatti Tourbillon represents a monumental shift away from forced induction toward pure atmospheric high-RPM combustion paired with high-voltage electric motors.

### 1. Swiss Watchmaker Titanium Instrument Cluster
Designed by master Swiss watchmakers, the Tourbillon’s instrument cluster contains over 600 individual titanium parts. The skeletonized mechanical gears rotate with sub-millimeter precision to display speed, RPM, and power output.

### 2. Aerodynamic Diffuser & Active Wing
Unlike traditional supercars that rely on massive fixed rear wings, the Tourbillon utilizes a hidden venturi tunnel diffuser spanning 70% of the underbody floor. At 400+ km/h, the rear wing deploys dynamically to act as a airbrake under heavy deceleration.
`
  },
  {
    id: 'blog-4',
    category: 'FLEET & RENTAL GUIDANCE',
    title: 'SUPERCAR RENTAL GOVERNANCE: TELEMETRY & TRACK INSURANCE',
    author: 'Velocity Fleet Operations',
    role: 'Fleet Management',
    date: 'APRIL 2026',
    readTime: '5 MIN READ',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=90',
    summary: 'Everything you need to know about renting a hypercar or booking a private track test drive at VELOCITY.EXO global hubs.',
    fullContent: `
Renting a 1,000+ HP hypercar requires rigorous safety governance, insurance coverage, and real-time telemetry monitoring.

### 1. Global Fleet Availability
VELOCITY.EXO operates primary hubs in Tokyo, Monaco, New York, and Nürburgring. Vehicles can be delivered directly to private airports, luxury hotels, or circuit pit garages.

### 2. Comprehensive Track Insurance
All track test drive sessions include zero-deductible comprehensive track insurance coverage, tire heat monitoring, and telemetry logging for driver coaching.
`
  }
];

export default function BlogSection() {
  const [selectedBlog, setSelectedBlog] = useState(null);

  return (
    <section
      id="insights"
      style={{
        paddingTop: 'var(--spacing-section)',
        paddingBottom: 'var(--spacing-section)',
        backgroundColor: 'var(--colors-canvas)',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '48px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="glass-pill" style={{ marginBottom: '12px' }}>
              <BookOpen size={13} color="#00f0ff" /> SUPERCAR BLOGS & EDITORIAL JOURNAL
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '32px',
                fontWeight: 800,
                color: 'var(--colors-primary)',
                textTransform: 'uppercase',
                marginTop: '8px'
              }}
            >
              HYPERCAR INSIGHTS & DRIVING GUIDES
            </h2>
          </div>

          <p style={{ color: 'var(--colors-body)', maxWidth: '380px', fontSize: '14px' }}>
            Read in-depth technical analysis, track telemetry guides, and supercar rental insights from our engineering leads.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px'
          }}
        >
          {blogsData.map((blog) => (
            <article
              key={blog.id}
              className="glass-card"
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
              onClick={() => setSelectedBlog(blog)}
            >
              <div>
                {/* Image */}
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16/9',
                    backgroundImage: `url(${blog.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '10px',
                    marginBottom: '16px'
                  }}
                />

                {/* Category & Time */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1px', color: '#00f0ff', textTransform: 'uppercase' }}>
                    {blog.category}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--colors-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={12} /> {blog.readTime}
                  </span>
                </div>

                {/* Blog Title */}
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '20px',
                    fontWeight: 800,
                    lineHeight: 1.2,
                    color: 'var(--colors-primary)',
                    textTransform: 'uppercase',
                    marginBottom: '10px'
                  }}
                >
                  {blog.title}
                </h3>

                <p style={{ fontSize: '14px', fontWeight: 300, color: 'var(--colors-body)', lineHeight: 1.5, marginBottom: '20px' }}>
                  {blog.summary}
                </p>
              </div>

              {/* Author & Read CTA */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  paddingTop: '14px'
                }}
              >
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <User size={13} /> {blog.author}
                </div>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  READ ARTICLE <ArrowUpRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Blog Article Reader Modal */}
      {selectedBlog && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'rgba(6, 6, 8, 0.94)',
            backdropFilter: 'blur(24px)',
            zIndex: 250,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setSelectedBlog(null)}
        >
          <div
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: '780px',
              maxHeight: '88vh',
              backgroundColor: 'rgba(22, 24, 34, 0.98)',
              padding: '40px',
              position: 'relative',
              overflowY: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedBlog(null)}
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
              <X size={26} />
            </button>

            <span className="glass-pill" style={{ marginBottom: '12px' }}>
              <Sparkles size={13} color="#00f0ff" /> VELOCITY.EXO EDITORIAL
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '28px',
                fontWeight: 800,
                textTransform: 'uppercase',
                marginTop: '12px',
                marginBottom: '16px'
              }}
            >
              {selectedBlog.title}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '13px', color: 'var(--colors-muted)', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
              <span>BY {selectedBlog.author.toUpperCase()} ({selectedBlog.role})</span>
              <span>•</span>
              <span>{selectedBlog.date}</span>
              <span>•</span>
              <span>{selectedBlog.readTime}</span>
            </div>

            <div
              style={{
                width: '100%',
                aspectRatio: '16/8',
                backgroundImage: `url(${selectedBlog.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '12px',
                marginBottom: '28px'
              }}
            />

            {/* Article Content */}
            <div style={{ fontSize: '16px', fontWeight: 300, color: 'var(--colors-body)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
              {selectedBlog.fullContent}
            </div>

            <div style={{ marginTop: '36px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
              <button
                onClick={() => setSelectedBlog(null)}
                className="btn-glass-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                CLOSE JOURNAL ARTICLE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
