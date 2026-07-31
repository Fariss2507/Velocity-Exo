'use client';

import React, { useState, useEffect } from 'react';
import { Flag, MapPin, Gauge, Compass, ArrowUpRight, X, Check, ShieldCheck, Zap, Layers } from 'lucide-react';

const globalCircuits = [
  {
    id: 'nurburgring',
    name: 'NÜRBURGRING NORDSCHLEIFE',
    location: 'NÜRBURG, GERMANY',
    length: '20.81 KM',
    turns: '73 TURNS',
    elevation: '300M ELEVATION CHANGE',
    topSpeedTrack: '296 KM/H (DÖTTINGER HÖHE)',
    image: '/nurburgring-photo.png',
    layoutMap: '/nurburgring-map.png',
    tag: 'THE GREEN HELL · ULTIMATE BENCHMARK',
    description: 'The legendary Nürburgring Nordschleife features 73 high-speed turns, extreme elevation changes, and tight crests. Ideal for testing active DRS aerodynamics and high-G cornering balance.'
  },
  {
    id: 'monaco',
    name: 'CIRCUIT DE MONTE CARLO',
    location: 'MONTE CARLO, MONACO',
    length: '3.337 KM',
    turns: '19 TURNS',
    elevation: '42M ELEVATION CHANGE',
    topSpeedTrack: '290 KM/H (TUNNEL EXIT)',
    image: '/monaco-photo.jpg',
    layoutMap: '/monaco-map.png',
    tag: 'GRAND PRIX HARBOR CIRCUIT · RIVIERA',
    description: 'The most prestigious street circuit in motorsport history. Weave through Casino Square, the famous Fairmont Hairpin, Massenet, and the high-speed Mediterranean harbor tunnel.'
  },
  {
    id: 'fuji',
    name: 'FUJI INTERNATIONAL SPEEDWAY',
    location: 'SHIZUOKA, JAPAN',
    length: '4.563 KM',
    turns: '16 TURNS',
    elevation: 'Mount Fuji Backdrop',
    topSpeedTrack: '335 KM/H (1.5KM MAIN STRAIGHT)',
    image: '/fuji-photo.png',
    layoutMap: '/fuji-map.png',
    tag: 'HIGH-SPEED STRAIGHT · MT. FUJI VIEW',
    description: 'Home to one of the longest straightaways in motorsport (1.475 km). Test maximum engine output and high-speed braking into Turn 1 (First Corner) under the shadow of Mount Fuji.'
  },
  {
    id: 'lemans',
    name: 'CIRCUIT DE LA SARTHE',
    location: 'LE MANS, FRANCE',
    length: '13.626 KM',
    turns: '38 TURNS',
    elevation: 'HISTORIC ENDURANCE TRACK',
    topSpeedTrack: '345 KM/H (MULSANNE STRAIGHT)',
    image: '/lemans-photo.jpg',
    layoutMap: '/lemans-map.png',
    tag: '24 HOURS OF LE MANS · ENDURANCE',
    description: 'The historic venue of the 24 Hours of Le Mans. Blends public road straights with high-speed Mulsanne chicanes, Porsche Curves, and Dunlop Bridge sweeps.'
  },
  {
    id: 'yasmarina',
    name: 'YAS MARINA CIRCUIT',
    location: 'ABU DHABI, UAE',
    length: '5.281 KM',
    turns: '16 TURNS',
    elevation: 'TWILIGHT LIGHTING',
    topSpeedTrack: '320 KM/H (BACK STRAIGHT)',
    image: '/yasmarina-photo.jpg',
    layoutMap: '/yasmarina-map.png',
    tag: 'TWILIGHT HYPERCAR TRACK · UAE',
    description: 'Drive under state-of-the-art stadium floodlights around the W Hotel overpass, Pitlane Tunnel, and Yas Marina. Smooth asphalt tarmac designed for extreme high-rev twilight sessions.'
  },
  {
    id: 'monticello',
    name: 'MONTICELLO MOTOR CLUB',
    location: 'NEW YORK, USA',
    length: '6.60 KM',
    turns: '22 TURNS',
    elevation: '135M ELEVATION CHANGE',
    topSpeedTrack: '285 KM/H (NORTH STRAIGHT)',
    image: '/monticello-photo.png',
    layoutMap: '/monticello-map.png',
    tag: 'PRIVATE HYPERCAR PROVING GROUND',
    description: 'America’s premier private motor club featuring 4.1 miles of race-grade asphalt, North Straight, South Straight, Kryptos, Hangar Straight, and dedicated telemetry pit facilities.'
  },
  {
    id: 'spa',
    name: 'SPA-FRANCORCHAMPS',
    location: 'STAVELOT, BELGIUM',
    length: '7.004 KM',
    turns: '19 TURNS',
    elevation: '104M ELEVATION CHANGE',
    topSpeedTrack: '330 KM/H (KEMMEL STRAIGHT)',
    image: '/spa-photo.png',
    layoutMap: '/spa-map.png',
    tag: 'EAU ROUGE · LEGENDARY ENDURANCE CIRCUIT',
    description: 'Home to the legendary Eau Rouge-Raidillon complex, Spa-Francorchamps is one of the most demanding and revered circuits in motorsport. Fast elevation changes through the Ardennes forest, the blindingly fast Blanchimont corner, and the technical Bus Stop chicane test every aspect of hypercar engineering.'
  },
  {
    id: 'silverstone',
    name: 'SILVERSTONE CIRCUIT',
    location: 'NORTHAMPTONSHIRE, ENGLAND',
    length: '5.891 KM',
    turns: '18 TURNS',
    elevation: '20M ELEVATION CHANGE',
    topSpeedTrack: '325 KM/H (HANGAR STRAIGHT)',
    image: '/silverstone-photo.png',
    layoutMap: '/silverstone-map.png',
    tag: 'HOME OF BRITISH GP · HIGH-SPEED FLOWING',
    description: 'The birthplace of Formula 1 racing. Silverstone\'s iconic Maggots-Becketts-Chapel complex is considered the ultimate high-speed corner sequence in motorsport. Features the high-G Copse corner, Stowe hairpin, and the legendary Hangar Straight where hypercars reach peak velocity.'
  }
];

export default function CircuitSection({ preSelectedAssistant, onOpenUnifiedBooking }) {
  const [selectedCircuit, setSelectedCircuit] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [assistant, setAssistant] = useState('');

  useEffect(() => {
    if (preSelectedAssistant) {
      setAssistant(preSelectedAssistant);
    }
  }, [preSelectedAssistant]);

  const handleCircuitBook = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: formData.get('driverName'),
          userEmail: formData.get('email'),
          carName: selectedCircuit.name,
          bookingType: 'track',
          date: formData.get('date'),
          rate: selectedCircuit.price,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setBookingSuccess(true);
        setTimeout(() => {
          setBookingSuccess(false);
          setSelectedCircuit(null);
        }, 2200);
      }
    } catch (error) {
      console.error('Booking failed:', error);
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingSuccess(false);
        setSelectedCircuit(null);
      }, 2200);
    }
  };

  return (
    <section
      id="circuits"
      style={{
        paddingTop: 'var(--spacing-section)',
        paddingBottom: 'var(--spacing-section)',
        backgroundColor: 'var(--colors-canvas)',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '40px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="glass-pill" style={{ marginBottom: '12px' }}>
              <Flag size={13} color="#00f0ff" /> 4K GLOBAL CIRCUIT FLEET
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
              AVAILABLE TEST DRIVE TRACKS & CIRCUITS
            </h2>
          </div>

          <p style={{ color: 'var(--colors-body)', maxWidth: '420px', fontSize: '14px', lineHeight: 1.6 }}>
            Choose from the world’s most iconic race circuits. Click on any circuit to view track layout diagrams, corner maps, and reserve private pit sessions.
          </p>
        </div>

        {/* 3-Column Circuits Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px'
          }}
        >
          {globalCircuits.map((circuit) => (
            <div
              key={circuit.id}
              className="glass-card"
              style={{
                height: '380px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                overflow: 'hidden'
              }}
              onClick={() => {
                if (onOpenUnifiedBooking) {
                  onOpenUnifiedBooking({ circuit: circuit.name });
                } else {
                  setSelectedCircuit(circuit);
                  setBookingSuccess(false);
                }
              }}
            >
              {/* Background 4K Image */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url(${circuit.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  zIndex: 1
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(to top, rgba(6,6,8,0.95) 0%, rgba(6,6,8,0.3) 55%, rgba(6,6,8,0.7) 100%)',
                  zIndex: 2
                }}
              />

              {/* Top Badges */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 3,
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '1px',
                    color: '#ffffff',
                    textTransform: 'uppercase',
                    backgroundColor: 'rgba(0, 0, 0, 0.65)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(8px)',
                    padding: '4px 12px',
                    borderRadius: '16px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <MapPin size={12} color="#00f0ff" /> {circuit.location}
                </span>

                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#00f0ff',
                    backgroundColor: 'rgba(0, 240, 255, 0.12)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(0, 240, 255, 0.3)',
                    padding: '4px 10px',
                    borderRadius: '20px'
                  }}
                >
                  {circuit.length}
                </span>
              </div>

              {/* Bottom Details */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 3,
                  padding: '20px'
                }}
              >
                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '1px', color: '#ff2a2a', textTransform: 'uppercase' }}>
                  {circuit.tag}
                </span>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '22px',
                    fontWeight: 800,
                    color: 'var(--colors-primary)',
                    textTransform: 'uppercase',
                    marginTop: '4px',
                    marginBottom: '8px'
                  }}
                >
                  {circuit.name}
                </h3>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255, 255, 255, 0.15)', paddingTop: '10px' }}>
                  <span style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.7)' }}>{circuit.turns}</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    INSPECT TRACK & BOOK <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Track Telemetry HD Video Banner */}
        <div style={{
          marginTop: '44px',
          position: 'relative',
          borderRadius: '24px',
          overflow: 'hidden',
          minHeight: '280px',
          border: '1px solid rgba(0, 240, 255, 0.3)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(0, 240, 255, 0.15)'
        }}>
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            src="/supercar-track-hd.mp4"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center'
            }}
          />

          <div style={{
            position: 'relative',
            zIndex: 2,
            minHeight: '280px',
            background: 'linear-gradient(to right, rgba(5,6,8,0.92) 0%, rgba(5,6,8,0.45) 50%, rgba(5,6,8,0.88) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '36px 44px',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            <div style={{ maxWidth: '580px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 800, color: '#fff', margin: '0 0 6px 0', textTransform: 'uppercase' }}>
                EXPERIENCE FIA LAP TELEMETRY LIVE
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', margin: 0, lineHeight: 1.5 }}>
                Watch real-time apex speeds, DRS activation windows, and pitlane telemetry feeds live during your booked test drive sessions.
              </p>
            </div>

            <button
              onClick={() => onOpenUnifiedBooking && onOpenUnifiedBooking()}
              className="btn-gold-accent"
              style={{ padding: '14px 28px', fontSize: '13px', whiteSpace: 'nowrap' }}
            >
              BOOK CIRCUIT TELEMETRY DRIVE
            </button>
          </div>
        </div>

      </div>

      {/* Circuit Detail & Track Layout Modal */}
      {selectedCircuit && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'rgba(6, 6, 8, 0.95)',
            backdropFilter: 'blur(24px)',
            zIndex: 250,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overflow: 'hidden'
          }}
          onClick={() => setSelectedCircuit(null)}
        >
          <div
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: selectedCircuit.layoutMap ? '880px' : '720px',
              backgroundColor: 'rgba(16, 18, 26, 0.98)',
              padding: '0px',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto',
              border: '1px solid rgba(255, 255, 255, 0.25)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCircuit(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                backgroundColor: 'rgba(0, 0, 0, 0.65)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '50%',
                width: '38px',
                height: '38px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--colors-primary)',
                cursor: 'pointer',
                zIndex: 20
              }}
            >
              <X size={20} />
            </button>

            {/* Circuit Image Header Banner */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '240px',
                backgroundImage: `url(${selectedCircuit.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(to top, rgba(16,18,26,1) 0%, rgba(16,18,26,0.3) 60%)'
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  left: '28px',
                  right: '28px'
                }}
              >
                <span className="glass-pill" style={{ marginBottom: '6px' }}>
                  <Flag size={12} color="#00f0ff" /> {selectedCircuit.location}
                </span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, textTransform: 'uppercase', color: '#ffffff', lineHeight: 1.1 }}>
                  {selectedCircuit.name}
                </h2>
              </div>
            </div>

            {/* Content Body */}
            <div style={{ padding: '28px' }}>
              {bookingSuccess ? (
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(0, 240, 255, 0.1)',
                      border: '1px solid #00f0ff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px'
                    }}
                  >
                    <Check size={28} color="#00f0ff" />
                  </div>
                  <h3 style={{ fontSize: '24px', fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>
                    TRACK SESSION BOOKED
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--colors-body)', maxWidth: '400px', margin: '0 auto' }}>
                    Your pit garage reservation at **{selectedCircuit.name}** has been confirmed. A track instructor will finalize your telemetry briefing.
                  </p>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 300, color: 'var(--colors-body)', lineHeight: 1.5, marginBottom: '20px' }}>
                    {selectedCircuit.description}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: selectedCircuit.layoutMap ? '1fr 320px' : '1fr', gap: '24px', alignItems: 'start' }}>
                    
                    {/* Left Column: Telemetry & Reservation Form */}
                    <div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '10px', marginBottom: '20px' }}>
                        <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                          <span style={{ fontSize: '10px', color: 'var(--colors-muted)' }}>TRACK LENGTH</span>
                          <p style={{ fontSize: '15px', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>{selectedCircuit.length}</p>
                        </div>
                        <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                          <span style={{ fontSize: '10px', color: 'var(--colors-muted)' }}>TURNS</span>
                          <p style={{ fontSize: '15px', fontWeight: 800, color: '#00f0ff', marginTop: '2px' }}>{selectedCircuit.turns}</p>
                        </div>
                        <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                          <span style={{ fontSize: '10px', color: 'var(--colors-muted)' }}>STRAIGHT TOP SPEED</span>
                          <p style={{ fontSize: '13px', fontWeight: 800, color: '#ff2a2a', marginTop: '4px' }}>{selectedCircuit.topSpeedTrack}</p>
                        </div>
                      </div>

                      <form onSubmit={(e) => { e.preventDefault(); fetch('/api/bookings', { method: 'POST', body: new FormData(e.target) }); handleCircuitBook(e); }} style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '18px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                          <input
                            type="text"
                            name="driverName"
                            required
                            placeholder="Driver Name *"
                            style={{
                              backgroundColor: 'rgba(255,255,255,0.05)',
                              border: '1px solid rgba(255,255,255,0.15)',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              color: '#ffffff',
                              outline: 'none',
                              fontSize: '13px'
                            }}
                          />
                          <input
                            type="email"
                            name="email"
                            required
                            placeholder="Email Address *"
                            style={{
                              backgroundColor: 'rgba(255,255,255,0.05)',
                              border: '1px solid rgba(255,255,255,0.15)',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              color: '#ffffff',
                              outline: 'none',
                              fontSize: '13px'
                            }}
                          />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                          <select
                            name="car"
                            style={{
                              backgroundColor: 'rgba(16, 18, 26, 1)',
                              border: '1px solid rgba(255,255,255,0.15)',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              color: '#ffffff',
                              outline: 'none',
                              fontSize: '13px'
                            }}
                          >
                            <option value="gt3rs">Car: Porsche 911 GT3 RS</option>
                            <option value="sf90">Car: Ferrari SF90 Stradale</option>
                            <option value="revuelto">Car: Lamborghini Revuelto V12</option>
                            <option value="terzo">Car: Lamborghini Terzo Millennio</option>
                            <option value="sian">Car: Lamborghini Sián FKP 37</option>
                            <option value="jesko">Car: Koenigsegg Jesko Attack</option>
                          </select>
                          <input
                            type="date"
                            name="date"
                            required
                            style={{
                              backgroundColor: 'rgba(255,255,255,0.05)',
                              border: '1px solid rgba(255,255,255,0.15)',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              color: '#ffffff',
                              outline: 'none',
                              fontSize: '13px',
                              colorScheme: 'dark'
                            }}
                          />
                        </div>

                        <div style={{ marginTop: '2px' }}>
                          <select
                            name="assistant"
                            value={assistant}
                            onChange={(e) => setAssistant(e.target.value)}
                            required
                            style={{
                              width: '100%',
                              backgroundColor: 'rgba(16, 18, 26, 1)',
                              border: '1px solid rgba(255,255,255,0.15)',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              color: '#ffffff',
                              outline: 'none',
                              fontSize: '13px'
                            }}
                          >
                            <option value="">Select Professional Assistant</option>
                            <option value="Marcus V. (Nürburgring Specialist)">Marcus V. — Nürburgring & High-Speed Specialist</option>
                            <option value="Elena R. (Monaco Pro)">Elena R. — Monaco & Precision Handling Pro</option>
                            <option value="David K. (Telemetry Coach)">David K. — F1 Telemetry & Braking Coach</option>
                            <option value="None (Self Drive)">No Assistant (Solo Track Session)</option>
                          </select>
                        </div>

                        <button
                          type="submit"
                          className="btn-glass-primary"
                          style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: '13px', marginTop: '6px' }}
                        >
                          RESERVE TRACK SESSION AT {selectedCircuit.name}
                        </button>
                      </form>
                    </div>

                    {/* Right Column: Track Layout Corner Diagram */}
                    {selectedCircuit.layoutMap && (
                      <div
                        style={{
                          backgroundColor: '#ffffff',
                          borderRadius: '12px',
                          padding: '16px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid rgba(255, 255, 255, 0.3)',
                          boxShadow: '0 12px 36px rgba(0,0,0,0.6)'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                          <Layers size={14} color="#060608" />
                          <span style={{ fontSize: '11px', fontWeight: 800, color: '#060608', letterSpacing: '1px', textTransform: 'uppercase' }}>
                            {selectedCircuit.name.split(' ')[0]} TRACK MAP
                          </span>
                        </div>

                        <img
                          src={selectedCircuit.layoutMap}
                          alt={`${selectedCircuit.name} Track Map Diagram`}
                          style={{
                            width: '100%',
                            maxHeight: '280px',
                            objectFit: 'contain'
                          }}
                        />

                        <span style={{ fontSize: '10px', fontWeight: 700, color: '#444444', marginTop: '10px', textAlign: 'center' }}>
                          {selectedCircuit.turns} · SECTOR & CORNER LAYOUT
                        </span>
                      </div>
                    )}

                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
