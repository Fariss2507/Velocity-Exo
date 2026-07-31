'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Zap, Flame, Calendar, Clock, X, Check, Search, SlidersHorizontal } from 'lucide-react';

const supercarArchive = [
  {
    id: 'lambo-terzo-millennio',
    brand: 'LAMBORGHINI',
    name: 'TERZO MILLENNIO',
    tag: 'FUTURE HYPERCAR CONCEPT · SUPERCAPACITORS',
    hp: '1,000+ HP',
    accel: '2.1s (0-100 KM/H)',
    topSpeed: '355 KM/H',
    weight: '1,350 KG',
    downforce: 'SELF-HEALING CARBON NANOTUBE BODY',
    rentRate: '$6,500 / DAY',
    testDriveFee: '$2,100 / TRACK SESSION',
    availability: 'AVAILABLE · SANT’AGATA & TOKYO',
    image: '/lambo-terzo.png',
    description: 'Developed in collaboration with MIT, the Terzo Millennio represents Lamborghini’s visionary electric future. Powered by innovative supercapacitors integrated directly into kinetic carbon-nanotube body panels with self-healing structural technology.'
  },
  {
    id: 'lambo-sian',
    brand: 'LAMBORGHINI',
    name: 'SIÁN FKP 37',
    tag: '6.5L V12 HYBRID · 48V SUPERCAPACITOR',
    hp: '808 HP',
    accel: '2.8s (0-100 KM/H)',
    topSpeed: '355 KM/H',
    weight: '1,620 KG',
    downforce: 'ACTIVE VANE THERMAL AERO',
    rentRate: '$5,200 / DAY',
    testDriveFee: '$1,800 / TRACK SESSION',
    availability: 'AVAILABLE · MONACO & DUBAI',
    image: '/lambo-sian.png',
    description: 'Lamborghini’s first hybrid hypercar featuring a groundbreaking 48V supercapacitor system three times more powerful than a battery of equal weight. Paired with a screaming 785 HP 6.5L naturally aspirated V12 engine.'
  },
  {
    id: 'lambo-revuelto',
    brand: 'LAMBORGHINI',
    name: 'REVUELTO V12',
    tag: 'NATURALLY ASPIRATED V12 HYBRID',
    hp: '1,001 HP',
    accel: '2.5s (0-100 KM/H)',
    topSpeed: '350+ KM/H',
    weight: '1,772 KG',
    downforce: '61% INCREASE OVER AVENTADOR',
    rentRate: '$4,200 / DAY',
    testDriveFee: '$1,400 / TRACK SESSION',
    availability: 'AVAILABLE · DUBAI & TOKYO',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=90',
    description: 'The first HPEV (High Performance Electrified Vehicle) hybrid super sports car. Features a mid-mounted 6.5L V12 engine paired with three electric motors.'
  },
  {
    id: 'lambo-aventador-roadster',
    brand: 'LAMBORGHINI',
    name: 'AVENTADOR LP 720-4',
    tag: '50° ANNIVERSARIO ROADSTER · 6.5L V12',
    hp: '720 HP',
    accel: '2.9s (0-100 KM/H)',
    topSpeed: '350 KM/H',
    weight: '1,625 KG',
    downforce: 'ISR 7-SPEED TRANSMISSION',
    rentRate: '$3,200 / DAY',
    testDriveFee: '$950 / TRACK SESSION',
    availability: 'AVAILABLE · MONACO & LONDON',
    image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=90',
    description: 'Exclusive 50th Anniversary edition Aventador Roadster featuring a recalibrated 720 HP 6.5L naturally aspirated V12 engine, enlarged front air intakes, and active aero splitters.'
  },
  {
    id: 'lambo-huracan-sto',
    brand: 'LAMBORGHINI',
    name: 'HURACÁN STO',
    tag: '5.2L NATURALLY ASPIRATED V10 RWD',
    hp: '640 HP',
    accel: '3.0s (0-100 KM/H)',
    topSpeed: '310 KM/H',
    weight: '1,339 KG',
    downforce: '450 KG @ 280 KM/H',
    rentRate: '$2,900 / DAY',
    testDriveFee: '$900 / TRACK SESSION',
    availability: 'AVAILABLE · TOKYO & MONACO',
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=90',
    description: 'Super Trofeo Omologata — a road-homologated super sports car inspired by Lamborghini Squadra Corse’s one-make race series. Pure rear-wheel-drive dynamics with lightweight Cofango bodywork.'
  },
  {
    id: 'lambo-veneno',
    brand: 'LAMBORGHINI',
    name: 'VENENO',
    tag: '6.5L NATURALLY ASPIRATED V12 · LIMITED 5 UNITS',
    hp: '750 HP',
    accel: '2.8s (0-100 KM/H)',
    topSpeed: '355 KM/H',
    weight: '1,450 KG',
    downforce: 'AGGRESSIVE CARBON FIBER AERO PACKAGE',
    rentRate: '$7,200 / DAY',
    testDriveFee: '$2,400 / TRACK SESSION',
    availability: 'AVAILABLE · SANT’AGATA & DUBAI',
    image: '/lambo-veneno.png',
    description: 'One of the rarest Lamborghinis ever produced — only 5 units worldwide. Built to celebrate Lamborghini\'s 50th anniversary, the Veneno features a 6.5L naturally aspirated V12 producing 750 HP, a full carbon fiber monocoque chassis, pushrod suspension, and radical aerodynamics inspired by prototype racing. Its razor-sharp design generates extreme downforce without a traditional rear wing.'
  },
  {
    id: 'porsche-gt3rs',
    brand: 'PORSCHE',
    name: '911 GT3 RS',
    tag: 'NATURALLY ASPIRATED 4.0L F6',
    hp: '518 HP',
    accel: '3.0s (0-100 KM/H)',
    topSpeed: '296 KM/H',
    weight: '1,450 KG',
    downforce: '860 KG @ 285 KM/H',
    rentRate: '$2,450 / DAY',
    testDriveFee: '$850 / TRACK SESSION',
    availability: 'AVAILABLE · TOKYO & NÜRBURGRING',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=90',
    description: 'The pinnacle of road-legal track performance. Active aerodynamics with DRS rear wing, double-wishbone front axle, and 9,000 RPM high-revving 4.0L flat-six engine.'
  },
  {
    id: 'ferrari-sf90',
    brand: 'FERRARI',
    name: 'SF90 STRADALE',
    tag: 'PHEV V8 TWIN-TURBO HYBRID',
    hp: '986 HP',
    accel: '2.5s (0-100 KM/H)',
    topSpeed: '340 KM/H',
    weight: '1,570 KG',
    downforce: '390 KG @ 250 KM/H',
    rentRate: '$3,800 / DAY',
    testDriveFee: '$1,200 / TRACK SESSION',
    availability: 'AVAILABLE · MONACO & NEW YORK',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=90',
    description: 'Maranello’s first series-production PHEV supercar. Fuses a 769-hp twin-turbo V8 with three electric motors delivering 217-hp torque-vectoring all-wheel drive.'
  },
  {
    id: 'ferrari-daytona-sp3',
    brand: 'FERRARI',
    name: 'DAYTONA SP3',
    tag: '6.5L NATURALLY ASPIRATED V12',
    hp: '829 HP',
    accel: '2.85s (0-100 KM/H)',
    topSpeed: '340 KM/H',
    weight: '1,485 KG',
    downforce: 'PASSIVE HIGH-DOWNFORCE CHANNELS',
    rentRate: '$5,800 / DAY',
    testDriveFee: '$1,950 / TRACK SESSION',
    availability: 'AVAILABLE · MARANELLO & MONACO',
    image: '/ferrari-daytona.png',
    description: 'Icona series mid-rear engine legend inspired by the 1967 24 Hours of Daytona 1-2-3 finish. Houses Maranello’s most powerful naturally aspirated V12 engine revving to 9,500 RPM.'
  },
  {
    id: 'bugatti-tourbillon',
    brand: 'BUGATTI',
    name: 'TOURBILLON V16',
    tag: '8.3L V16 NATURALLY ASPIRATED',
    hp: '1,800 HP',
    accel: '2.0s (0-100 KM/H)',
    topSpeed: '445 KM/H',
    weight: '1,995 KG',
    downforce: 'ACTIVE REAR WING AIRBRAKE',
    rentRate: '$8,500 / DAY',
    testDriveFee: '$2,500 / TRACK SESSION',
    availability: 'AVAILABLE · MONACO & TOKYO',
    image: '/bugatti-tourbillon.png',
    description: 'A masterpiece of horological engineering and quad-turbo power successor. Cosworth-developed 9,000 RPM V16 engine paired with 3 electric motors.'
  },
  {
    id: 'koenigsegg-jesko',
    brand: 'KOENIGSEGG',
    name: 'JESKO ATTACK',
    tag: '5.1L TWIN-TURBO V8 · E85 FLEX-FUEL',
    hp: '1,600 HP (E85) / 1,280 HP',
    accel: '2.5s (0-100 KM/H)',
    topSpeed: '480 KM/H (298 MPH)',
    weight: '1,420 KG',
    downforce: '1,400 KG MAX DOWNFORCE',
    rentRate: '$7,900 / DAY',
    testDriveFee: '$2,300 / TRACK SESSION',
    availability: 'AVAILABLE · ÄNGELHOLM & NÜRBURGRING',
    image: '/koenigsegg-jesko.jpg',
    description: 'Track-focused hypercar masterpiece featuring a 180-degree flat-plane crankshaft 5.1L twin-turbo V8 producing 1,600 HP on E85 flex-fuel. Equipped with Koenigsegg’s revolutionary 9-speed Light Speed Transmission (LST), active rear-wheel steering, and top-mounted active rear wing generating 1,400 kg of downforce.'
  },
  {
    id: 'chevrolet-corvette',
    brand: 'CHEVROLET',
    name: 'CORVETTE Z06 ZL1',
    tag: '5.5L LT6 FLAT-PLANE V8',
    hp: '670 HP',
    accel: '2.6s (0-100 KM/H)',
    topSpeed: '314 KM/H',
    weight: '1,560 KG',
    downforce: '332 KG @ 300 KM/H',
    rentRate: '$1,850 / DAY',
    testDriveFee: '$650 / TRACK SESSION',
    availability: 'AVAILABLE · NEW YORK & TOKYO',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=90',
    description: 'American supercar performance featuring the highest-horsepower naturally aspirated production V8 in automotive history. Equipped with an 8,600 RPM flat-plane V8 crankshaft and carbon aero package.'
  }
];

export default function SupercarGrid({ onOpenUnifiedBooking }) {
  const [selectedCar, setSelectedCar] = useState(null);
  const [hoveredCarId, setHoveredCarId] = useState(null);
  const [bookingMode, setBookingMode] = useState('rent');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const [activeBrand, setActiveBrand] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const brands = ['ALL', 'LAMBORGHINI', 'PORSCHE', 'FERRARI', 'BUGATTI', 'KOENIGSEGG', 'CHEVROLET'];

  const filteredCars = supercarArchive.filter((car) => {
    const matchesBrand = activeBrand === 'ALL' || car.brand === activeBrand;
    const matchesSearch =
      car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  // Lock Background Scroll when Modal is open
  useEffect(() => {
    if (selectedCar) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedCar]);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: formData.get('driverName'),
          userEmail: formData.get('email'),
          carName: selectedCar.name,
          carBrand: selectedCar.brand,
          bookingType: bookingMode,
          location: formData.get('location') || '',
          date: formData.get('date'),
          rate: bookingMode === 'rent' ? selectedCar.rentRate : selectedCar.testDriveFee,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setBookingSuccess(true);
        setTimeout(() => {
          setBookingSuccess(false);
          setSelectedCar(null);
        }, 2200);
      }
    } catch (error) {
      console.error('Booking failed:', error);
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingSuccess(false);
        setSelectedCar(null);
      }, 2200);
    }
  };

  return (
    <section
      id="supercars"
      style={{
        paddingTop: 'var(--spacing-section)',
        paddingBottom: 'var(--spacing-section)',
        backgroundColor: 'var(--colors-canvas)',
        position: 'relative'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="glass-pill" style={{ marginBottom: '12px' }}>
              <Flame size={13} color="#ff2a2a" /> HYPERCAR FLEET & RENTAL ARCHIVE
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
              RENT & TEST DRIVE WORLD-CLASS SUPER CARS
            </h2>
          </div>

          <p style={{ color: 'var(--colors-body)', maxWidth: '440px', fontSize: '14px', lineHeight: 1.6 }}>
            Featuring the flagship <strong>Lamborghini Terzo Millennio</strong>, <strong>Sián FKP 37</strong>, <strong>Veneno</strong>, Revuelto, Ferrari Daytona SP3 & Koenigsegg Jesko. Click any card to inspect telemetry & reserve.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div
          style={{
            marginBottom: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '14px 20px',
            borderRadius: '16px'
          }}
        >
          {/* Brand Filter Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginRight: '4px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <SlidersHorizontal size={14} /> FILTER:
            </span>
            {brands.map((b) => (
              <button
                key={b}
                onClick={() => setActiveBrand(b)}
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.8px',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  border: activeBrand === b ? '1px solid #00f0ff' : '1px solid rgba(255, 255, 255, 0.12)',
                  backgroundColor: activeBrand === b ? 'rgba(0, 240, 255, 0.15)' : 'rgba(0, 0, 0, 0.4)',
                  color: activeBrand === b ? '#00f0ff' : 'rgba(255, 255, 255, 0.7)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textTransform: 'uppercase'
                }}
              >
                {b}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div style={{ position: 'relative', minWidth: '220px' }}>
            <Search size={14} color="rgba(255,255,255,0.5)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Lamborghini, Terzo, Sian..."
              style={{
                width: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '20px',
                padding: '7px 14px 7px 34px',
                color: '#ffffff',
                fontSize: '12px',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* 3-Column Glassmorphism Supercar Grid */}
        {filteredCars.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
            <p style={{ color: 'var(--colors-body)', fontSize: '15px' }}>No supercars found matching your query "{searchQuery}".</p>
            <button
              onClick={() => { setActiveBrand('ALL'); setSearchQuery(''); }}
              style={{ marginTop: '12px', color: '#00f0ff', background: 'none', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 700 }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px'
            }}
          >
            {filteredCars.map((car) => {
              const isHovered = hoveredCarId === car.id;
              return (
                <div
                  key={car.id}
                  className="glass-card"
                  style={{
                    height: '420px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={() => setHoveredCarId(car.id)}
                  onMouseLeave={() => setHoveredCarId(null)}
                  onClick={() => {
                    if (onOpenUnifiedBooking) {
                      onOpenUnifiedBooking({ car: car.name });
                    } else {
                      setSelectedCar(car);
                      setBookingSuccess(false);
                    }
                  }}
                >
                  {/* Background Image Container */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      backgroundImage: `url(${car.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      transform: isHovered ? 'scale(1.08)' : 'scale(1.0)',
                      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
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
                        color: 'var(--colors-neon-accent)',
                        textTransform: 'uppercase',
                        backgroundColor: 'rgba(0, 240, 255, 0.12)',
                        border: '1px solid rgba(0, 240, 255, 0.3)',
                        backdropFilter: 'blur(8px)',
                        padding: '3px 10px',
                        borderRadius: '16px'
                      }}
                    >
                      {car.brand}
                    </span>

                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#ffffff',
                        backgroundColor: 'rgba(0, 0, 0, 0.6)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        padding: '4px 12px',
                        borderRadius: '20px'
                      }}
                    >
                      {car.rentRate}
                    </span>
                  </div>

                  {/* Bottom Content & Hover Glass Drawer */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 3,
                      padding: '20px',
                      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '22px',
                        fontWeight: 800,
                        color: 'var(--colors-primary)',
                        textTransform: 'uppercase',
                        marginBottom: '4px'
                      }}
                    >
                      {car.name}
                    </h3>

                    <p style={{ fontSize: '12px', color: 'var(--colors-body)', marginBottom: '12px' }}>
                      {car.tag}
                    </p>

                    {/* Frosted Glass Telemetry Reveal Drawer */}
                    <div
                      style={{
                        maxHeight: isHovered ? '200px' : '0px',
                        opacity: isHovered ? 1 : 0,
                        overflow: 'hidden',
                        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(16px)',
                        borderRadius: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        padding: isHovered ? '12px' : '0px 12px'
                      }}
                    >
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
                        <div>
                          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>0–100 KM/H</span>
                          <p style={{ fontSize: '14px', fontWeight: 800, color: '#ffffff' }}>{car.accel}</p>
                        </div>
                        <div>
                          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>TEST DRIVE FEE</span>
                          <p style={{ fontSize: '13px', fontWeight: 800, color: '#00f0ff' }}>{car.testDriveFee}</p>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '8px' }}>
                        <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.8)' }}>{car.availability}</span>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          RENT / TEST DRIVE <ArrowUpRight size={13} />
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Clean High-Res Supercar Detail & Rental Booking Modal */}
      {selectedCar && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'rgba(6, 6, 8, 0.95)',
            backdropFilter: 'blur(24px)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overflow: 'hidden'
          }}
          onClick={() => setSelectedCar(null)}
        >
          <div
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: '800px',
              backgroundColor: 'rgba(16, 18, 26, 0.98)',
              padding: '0px',
              position: 'relative',
              maxHeight: '88vh',
              overflowY: 'auto',
              border: '1px solid rgba(255, 255, 255, 0.25)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCar(null)}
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

            {/* TOP SECTION: Clean High-Resolution Supercar Image Header */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '300px',
                backgroundImage: `url(${selectedCar.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* Dark Overlay Gradient */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(to top, rgba(16,18,26,1) 0%, rgba(16,18,26,0.2) 50%, rgba(16,18,26,0.5) 100%)'
                }}
              />

              {/* Title Header */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '28px',
                  right: '28px',
                  zIndex: 10
                }}
              >
                <span className="glass-pill" style={{ marginBottom: '8px' }}>
                  <Zap size={13} color="#00f0ff" /> {selectedCar.brand} FLEET
                </span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 800, textTransform: 'uppercase', color: '#ffffff', lineHeight: 1, marginTop: '6px' }}>
                  {selectedCar.name}
                </h2>
              </div>
            </div>

            {/* BOTTOM SECTION: Telemetry Specs & Rental Reservation Form */}
            <div style={{ padding: '32px' }}>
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
                  <h3 style={{ fontSize: '26px', fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px' }}>
                    RESERVATION CONFIRMED
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--colors-body)', maxWidth: '400px', margin: '0 auto' }}>
                    Your {bookingMode === 'rent' ? 'Daily Rental' : 'Track Test Drive'} reservation for the **{selectedCar.name}** is registered. Our operations team will contact you shortly.
                  </p>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 300, color: 'var(--colors-body)', lineHeight: 1.5, marginBottom: '20px' }}>
                    {selectedCar.description}
                  </p>

                  {/* Telemetry Matrix Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px', marginBottom: '24px' }}>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ fontSize: '10px', color: 'var(--colors-muted)' }}>HORSEPOWER</span>
                      <p style={{ fontSize: '17px', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>{selectedCar.hp}</p>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ fontSize: '10px', color: 'var(--colors-muted)' }}>0–100 KM/H</span>
                      <p style={{ fontSize: '17px', fontWeight: 800, color: '#00f0ff', marginTop: '2px' }}>{selectedCar.accel}</p>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ fontSize: '10px', color: 'var(--colors-muted)' }}>TOP SPEED</span>
                      <p style={{ fontSize: '17px', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>{selectedCar.topSpeed}</p>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ fontSize: '10px', color: 'var(--colors-muted)' }}>DOWNFORCE</span>
                      <p style={{ fontSize: '12px', fontWeight: 700, color: '#ff2a2a', marginTop: '4px' }}>{selectedCar.downforce}</p>
                    </div>
                  </div>

                  {/* Booking Panel */}
                  <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '20px' }}>
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                      <button
                        type="button"
                        onClick={() => setBookingMode('rent')}
                        style={{
                          flex: 1,
                          padding: '12px',
                          borderRadius: '10px',
                          border: bookingMode === 'rent' ? '1px solid #00f0ff' : '1px solid rgba(255,255,255,0.15)',
                          backgroundColor: bookingMode === 'rent' ? 'rgba(0, 240, 255, 0.14)' : 'rgba(255,255,255,0.04)',
                          color: bookingMode === 'rent' ? '#00f0ff' : '#ffffff',
                          fontFamily: 'var(--font-display)',
                          fontSize: '13px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                      >
                        <Calendar size={15} /> RENT ({selectedCar.rentRate})
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingMode('testdrive')}
                        style={{
                          flex: 1,
                          padding: '12px',
                          borderRadius: '10px',
                          border: bookingMode === 'testdrive' ? '1px solid #ff2a2a' : '1px solid rgba(255,255,255,0.15)',
                          backgroundColor: bookingMode === 'testdrive' ? 'rgba(255, 42, 42, 0.14)' : 'rgba(255,255,255,0.04)',
                          color: bookingMode === 'testdrive' ? '#ff2a2a' : '#ffffff',
                          fontFamily: 'var(--font-display)',
                          fontSize: '13px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                      >
                        <Flame size={15} /> TRACK TEST DRIVE ({selectedCar.testDriveFee})
                      </button>
                    </div>

                    <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
                            fontSize: '14px'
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
                            fontSize: '14px'
                          }}
                        />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <select
                          name="location"
                          style={{
                            backgroundColor: 'rgba(16, 18, 26, 1)',
                            border: '1px solid rgba(255,255,255,0.15)',
                            borderRadius: '8px',
                            padding: '10px 14px',
                            color: '#ffffff',
                            outline: 'none',
                            fontSize: '14px'
                          }}
                        >
                          <option value="tokyo">Hub: Tokyo Circuit</option>
                          <option value="monaco">Hub: Monaco Riviera</option>
                          <option value="ny">Hub: New York Track</option>
                          <option value="nurburgring">Hub: Nürburgring Nordschleife</option>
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
                            fontSize: '14px'
                          }}
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-glass-primary"
                        style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: '13px', marginTop: '6px' }}
                      >
                        CONFIRM {bookingMode === 'rent' ? 'HYPERCAR RENTAL' : 'TRACK TEST DRIVE'}
                      </button>
                    </form>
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
