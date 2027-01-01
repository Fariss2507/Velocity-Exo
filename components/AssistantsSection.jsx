'use client';

import React, { useEffect, useState } from 'react';
import { ShieldCheck, Calendar, Star, ChevronRight, Check, X, Clock, Lock, UserCheck, AlertCircle } from 'lucide-react';

const getFormattedDate = (daysToAdd) => {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });   
};

const getSlotsForAssistant = () => ({
  marcus: [
    { id: 'marcus_slot_1', date: getFormattedDate(2), time: '09:00 AM - 11:30 AM', title: 'High-Speed Track Session' },
    { id: 'marcus_slot_2', date: getFormattedDate(4), time: '01:30 PM - 04:00 PM', title: 'Nürburgring Apex Coaching' },
    { id: 'marcus_slot_3', date: getFormattedDate(6), time: '10:00 AM - 12:30 PM', title: 'DRS Aerodynamics & Lines' },
    { id: 'marcus_slot_4', date: getFormattedDate(8), time: '03:00 PM - 05:30 PM', title: 'Twilight Lap Benchmark' }
  ],
  elena: [
    { id: 'elena_slot_1', date: getFormattedDate(3), time: '10:00 AM - 12:30 PM', title: 'Monaco Precision Cornering' },
    { id: 'elena_slot_2', date: getFormattedDate(5), time: '02:00 PM - 04:30 PM', title: 'WEC Technical Telemetry' },
    { id: 'elena_slot_3', date: getFormattedDate(7), time: '09:30 AM - 12:00 PM', title: 'Street Circuit Masterclass' },
    { id: 'elena_slot_4', date: getFormattedDate(9), time: '04:00 PM - 06:30 PM', title: 'High-G Balance & Control' }
  ],
  david: [
    { id: 'david_slot_1', date: getFormattedDate(2), time: '11:00 AM - 01:30 PM', title: 'F1 Braking & Telemetry' },
    { id: 'david_slot_2', date: getFormattedDate(4), time: '03:30 PM - 06:00 PM', title: 'Data Overlay & Sector Analysis' },
    { id: 'david_slot_3', date: getFormattedDate(7), time: '09:00 AM - 11:30 AM', title: 'Lead Track Engineer Review' },
    { id: 'david_slot_4', date: getFormattedDate(10), time: '01:00 PM - 03:30 PM', title: 'Race Setup & Power Curve' }
  ]
});

const assistantsData = [
  {
    id: 'marcus',
    name: 'Marcus V.',
    specialty: 'Bugatti Tourbillon & High-Speed Specialist',
    carSpecialty: 'BUGATTI TOURBILLON V16 SPECIALIST',
    value: 'Marcus V. (Bugatti Specialist)',
    image: '/marcus_assistant.jpg',
    experience: '12 Years F1 & GT3 · Bugatti Master',
    rating: '4.98/5.0',
    bio: 'Former GT3 championship winner and Bugatti high-speed specialist. Expert in 1,800 HP V16 aero balance and Nordschleife apex lines.'
  },
  {
    id: 'elena',
    name: 'Elena R.',
    specialty: 'Ferrari SF90 & Precision Handling Pro',
    carSpecialty: 'FERRARI SF90 & HYBRID AERO PRO',
    value: 'Elena R. (Ferrari Specialist)',
    image: '/elena_assistant.jpg',
    experience: '8 Years WEC & Formula E · Ferrari Master',
    rating: '4.95/5.0',
    bio: 'WEC endurance veteran mastering Maranello hybrid hypercars, trail braking, and low-speed corner grip at Monaco.'
  },
  {
    id: 'david',
    name: 'David K.',
    specialty: 'Koenigsegg Jesko & F1 Telemetry Coach',
    carSpecialty: 'KOENIGSEGG JESKO TELEMETRY COACH',
    value: 'David K. (Koenigsegg Telemetry Coach)',
    image: '/david_assistant.jpg',
    experience: '15 Years Lead Track Engineer · Koenigsegg Lead',
    rating: '5.0/5.0',
    bio: 'Ex-Formula 1 chief telemetry engineer and Koenigsegg track consultant providing real-time data analysis and brake bias tuning.'
  }
];

export default function AssistantsSection({ onSelectAssistant, onOpenUnifiedBooking }) {
  const [mounted, setMounted] = useState(false);
  const [bookedSlots, setBookedSlots] = useState({});
  const [allSlots, setAllSlots] = useState({});
  const [selectedSlotModal, setSelectedSlotModal] = useState(null); // { assistant, slot }
  const [driverName, setDriverName] = useState('');
  const [driverEmail, setDriverEmail] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(null);

  useEffect(() => {
    setMounted(true);
    setAllSlots(getSlotsForAssistant());
    
    // Load booked slots from localStorage
    try {
      const savedBooked = localStorage.getItem('velocity_booked_assistant_slots');
      if (savedBooked) {
        setBookedSlots(JSON.parse(savedBooked));
      }
    } catch (e) {
      console.error('Failed to load booked slots', e);
    }
  }, []);

  const handleBookSlot = (assistant, slot) => {
    if (bookedSlots[slot.id]) return;
    if (onOpenUnifiedBooking) {
      onOpenUnifiedBooking({ assistant: assistant.value, slot });
    } else {
      setSelectedSlotModal({ assistant, slot });
      setBookingSuccess(null);
    }
  };

  const confirmBooking = async (e) => {
    e.preventDefault();
    if (!selectedSlotModal || !driverName || !driverEmail) return;

    const slotId = selectedSlotModal.slot.id;
    const newBooked = {
      ...bookedSlots,
      [slotId]: {
        bookedBy: driverName,
        email: driverEmail,
        date: selectedSlotModal.slot.date,
        time: selectedSlotModal.slot.time,
        assistantName: selectedSlotModal.assistant.name,
        bookedAt: new Date().toISOString()
      }
    };

    setBookedSlots(newBooked);
    try {
      localStorage.setItem('velocity_booked_assistant_slots', JSON.stringify(newBooked));
      
      // Also send to backend API
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: driverName,
          userEmail: driverEmail,
          carName: `Coaching Session with ${selectedSlotModal.assistant.name}`,
          bookingType: 'coaching',
          assistant: selectedSlotModal.assistant.value,
          date: `${selectedSlotModal.slot.date} (${selectedSlotModal.slot.time})`,
          rate: '$1,500 / Session'
        })
      });
    } catch (e) {
      console.error('Error saving booking', e);
    }

    setBookingSuccess(`Slot Locked! Reserved ${selectedSlotModal.assistant.name} for ${selectedSlotModal.slot.date} (${selectedSlotModal.slot.time}). This slot is now unavailable for others.`);

    setTimeout(() => {
      setSelectedSlotModal(null);
      setBookingSuccess(null);
      if (onSelectAssistant) {
        onSelectAssistant(selectedSlotModal.assistant.value);
      }
    }, 2500);
  };

  return (
    <section id="assistants" style={{
      padding: '120px 0',
      backgroundColor: 'transparent',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Glow */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '-10%',
        width: '40%',
        height: '60%',
        background: 'radial-gradient(circle, rgba(245, 183, 0, 0.04) 0%, transparent 70%)',
        filter: 'blur(60px)',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '16px' }}>
            <span style={{ height: '1px', width: '40px', backgroundColor: '#f5b700' }} />
            <h4 style={{ color: '#f5b700', letterSpacing: '4px', fontSize: '12px', fontWeight: 700, margin: 0 }}>
              EXPERT TRACK COACHING
            </h4>
            <span style={{ height: '1px', width: '40px', backgroundColor: '#f5b700' }} />
          </div>
          
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(30px, 4.2vw, 46px)',
            fontWeight: 800,
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            lineHeight: 1.1,
            margin: '0 auto 20px',
            maxWidth: '850px'
          }}>
            PROFESSIONAL TRACK <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>ASSISTANTS</span>
          </h2>
          
          <p style={{
            color: 'rgba(255,255,255,0.6)',
            fontSize: '15px',
            maxWidth: '650px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Select your professional coach and reserve an exclusive date slot. <span style={{ color: '#f5b700' }}>Once a date slot is booked, it is locked and removed for all future drivers.</span>
          </p>
        </div>

        {/* 3-Column Assistants Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px'
        }}>
          {assistantsData.map((assistant) => {
            const slots = mounted && allSlots[assistant.id] ? allSlots[assistant.id] : [];
            return (
              <div key={assistant.id} className="assistant-card" style={{
                backgroundColor: 'var(--colors-surface-glass)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '24px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                transition: 'all 0.4s ease'
              }}>
                {/* AI Generated Image Header */}
                <div style={{
                  position: 'relative',
                  height: '360px',
                  width: '100%',
                  overflow: 'hidden'
                }}>
                  <img 
                    src={assistant.image} 
                    alt={assistant.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom, transparent 30%, rgba(18, 20, 26, 0.95) 100%)'
                  }} />

                  {/* Rating Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: 'var(--glass-chip)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(245, 183, 0, 0.3)',
                    padding: '6px 14px',
                    borderRadius: '20px'
                  }}>
                    <Star size={14} color="#f5b700" fill="#f5b700" />
                    <span style={{ color: '#fff', fontSize: '12px', fontWeight: 800 }}>{assistant.rating}</span>
                  </div>

                  <div style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '24px',
                    right: '24px'
                  }}>
                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '25px',
                      fontWeight: 800,
                      color: '#fff',
                      margin: '0 0 4px 0'
                    }}>
                      {assistant.name}
                    </h3>
                    <p style={{ color: '#00f0ff', fontSize: '13px', fontWeight: 600, margin: 0 }}>
                      {assistant.specialty}
                    </p>
                  </div>
                </div>

                {/* Card Content */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  
                  {/* Experience & Bio */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.7)', fontSize: '12px', marginBottom: '12px' }}>
                    <ShieldCheck size={16} color="#f5b700" />
                    <span style={{ fontWeight: 600, color: '#fff' }}>{assistant.experience}</span>
                  </div>

                  <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '12px', lineHeight: 1.5, marginBottom: '24px' }}>
                    {assistant.bio}
                  </p>

                  {/* Available Dates Header */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                    borderTop: '1px solid rgba(255,255,255,0.08)',
                    paddingTop: '16px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#f5b700', fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
                      <Calendar size={14} />
                      <span>SELECT AVAILABILITY DATE</span>
                    </div>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
                      1 Slot per Driver
                    </span>
                  </div>

                  {/* Date Slots Grid */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px', flex: 1 }}>
                    {slots.map((slot) => {
                      const isBooked = !!bookedSlots[slot.id];
                      return (
                        <div
                          key={slot.id}
                          onClick={() => !isBooked && handleBookSlot(assistant, slot)}
                          style={{
                            padding: '12px 14px',
                            borderRadius: '12px',
                            backgroundColor: isBooked ? 'rgba(255, 50, 50, 0.06)' : 'rgba(255, 255, 255, 0.03)',
                            border: isBooked ? '1px dashed rgba(255, 50, 50, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)',
                            cursor: isBooked ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            transition: 'all 0.2s ease',
                            opacity: isBooked ? 0.6 : 1
                          }}
                          onMouseEnter={(e) => {
                            if (!isBooked) {
                              e.currentTarget.style.backgroundColor = 'rgba(245, 183, 0, 0.12)';
                              e.currentTarget.style.borderColor = '#f5b700';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isBooked) {
                              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                            }
                          }}
                        >
                          <div>
                            <div style={{
                              color: isBooked ? 'rgba(255,255,255,0.4)' : '#fff',
                              fontSize: '12px',
                              fontWeight: 700,
                              textDecoration: isBooked ? 'line-through' : 'none'
                            }}>
                              {slot.date}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: isBooked ? 'rgba(255,255,255,0.3)' : '#00f0ff', marginTop: '2px' }}>
                              <Clock size={11} />
                              <span>{slot.time}</span>
                            </div>
                          </div>

                          {isBooked ? (
                            <span style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              backgroundColor: 'rgba(255, 50, 50, 0.2)',
                              color: '#ff4d4d',
                              fontSize: '11px',
                              fontWeight: 800,
                              padding: '4px 10px',
                              borderRadius: '8px'
                            }}>
                              <Lock size={12} /> BOOKED
                            </span>
                          ) : (
                            <span style={{
                              backgroundColor: 'rgba(245, 183, 0, 0.15)',
                              color: '#f5b700',
                              fontSize: '11px',
                              fontWeight: 700,
                              padding: '4px 10px',
                              borderRadius: '8px'
                            }}>
                              AVAILABLE
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Primary CTA */}
                  <button
                    onClick={() => {
                      const firstAvailable = slots.find(s => !bookedSlots[s.id]);
                      if (firstAvailable) {
                        handleBookSlot(assistant, firstAvailable);
                      }
                    }}
                    disabled={!slots.some(s => !bookedSlots[s.id])}
                    className="btn-gold-accent"
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      opacity: !slots.some(s => !bookedSlots[s.id]) ? 0.4 : 1,
                      cursor: !slots.some(s => !bookedSlots[s.id]) ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {slots.some(s => !bookedSlots[s.id]) ? (
                      <>
                        RESERVE A DATE SLOT WITH {assistant.name.split(' ')[0].toUpperCase()}
                        <ChevronRight size={16} />
                      </>
                    ) : (
                      <>
                        ALL SLOTS BOOKED FOR {assistant.name.split(' ')[0].toUpperCase()}
                        <Lock size={16} />
                      </>
                    )}
                  </button>

                </div>
              </div>
            );
          })}
        </div>

        {/* Solo Driver Banner */}
        <div style={{
          marginTop: '40px',
          backgroundColor: 'rgba(0, 240, 255, 0.04)',
          border: '1px solid rgba(0, 240, 255, 0.2)',
          borderRadius: '20px',
          padding: '24px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00f0ff', fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
              <ShieldCheck size={14} color="#00f0ff" /> PREFER DRIVING WITHOUT A COACH?
            </div>
            <h4 style={{ color: '#fff', fontSize: '18px', fontWeight: 800, margin: '0 0 4px 0', fontFamily: 'var(--font-display)' }}>
              SOLO DRIVER / SELF-GUIDED TRACK SESSION
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '12px', margin: 0 }}>
              Drive on your own terms. Requires passing 3 track safety verification questions & digital E-signature contract.
            </p>
          </div>
          <button
            onClick={() => {
              if (onOpenUnifiedBooking) {
                onOpenUnifiedBooking({ assistant: 'Solo Driver / By Own (No Specialist)' });
              }
            }}
            className="btn-glass-primary"
            style={{ borderColor: 'rgba(0, 240, 255, 0.4)', color: '#00f0ff', fontSize: '12px', padding: '12px 24px' }}
          >
            BOOK SOLO DRIVE MODE <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Booking Confirmation Modal */}
      {selectedSlotModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'var(--glass-overlay)',
          backdropFilter: 'blur(12px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'var(--glass-panel)',
            border: '1px solid rgba(245, 183, 0, 0.3)',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '520px',
            padding: '32px',
            position: 'relative',
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.8)'
          }}>
            <button
              onClick={() => setSelectedSlotModal(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                color: '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={18} />
            </button>

            {bookingSuccess ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(0, 240, 255, 0.1)',
                  border: '2px solid #00f0ff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px'
                }}>
                  <Check size={32} color="#00f0ff" />
                </div>
                <h3 style={{ color: '#fff', fontSize: '21px', fontWeight: 800, margin: '0 0 12px 0' }}>
                  CONFIRMED & LOCKED!
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', lineHeight: 1.6 }}>
                  {bookingSuccess}
                </p>
              </div>
            ) : (
              <form onSubmit={confirmBooking}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <UserCheck color="#f5b700" size={24} />
                  <h3 style={{ color: '#fff', fontSize: '19px', fontWeight: 800, margin: 0, fontFamily: 'var(--font-display)' }}>
                    BOOK COACHING SLOT
                  </h3>
                </div>

                <div style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '16px',
                  marginBottom: '24px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
                    <img 
                      src={selectedSlotModal.assistant.image} 
                      alt={selectedSlotModal.assistant.name}
                      style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ color: '#fff', fontWeight: 800, fontSize: '15px' }}>
                        {selectedSlotModal.assistant.name}
                      </div>
                      <div style={{ color: '#00f0ff', fontSize: '12px', fontWeight: 600 }}>
                        {selectedSlotModal.assistant.specialty}
                      </div>
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                      <span style={{ color: 'rgba(255,255,255,0.5)' }}>Selected Date:</span>
                      <span style={{ color: '#f5b700', fontWeight: 700 }}>{selectedSlotModal.slot.date}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                      <span style={{ color: 'rgba(255,255,255,0.5)' }}>Time Window:</span>
                      <span style={{ color: '#fff', fontWeight: 600 }}>{selectedSlotModal.slot.time}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                      <span style={{ color: 'rgba(255,255,255,0.5)' }}>Session Type:</span>
                      <span style={{ color: '#fff', fontWeight: 600 }}>{selectedSlotModal.slot.title}</span>
                    </div>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.8)', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>
                    DRIVER NAME *
                  </label>
                  <input 
                    type="text"
                    required
                    value={driverName}
                    onChange={(e) => setDriverName(e.target.value)}
                    placeholder="Enter your full name"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '13px',
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.8)', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>
                    EMAIL ADDRESS *
                  </label>
                  <input 
                    type="email"
                    required
                    value={driverEmail}
                    onChange={(e) => setDriverEmail(e.target.value)}
                    placeholder="name@example.com"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '13px',
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.5)', fontSize: '11px', marginBottom: '20px' }}>
                  <AlertCircle size={14} color="#f5b700" />
                  <span>Once confirmed, this date slot will become locked & unavailable for future drivers.</span>
                </div>

                <button
                  type="submit"
                  className="btn-gold-accent"
                  style={{
                    width: '100%',
                    padding: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontSize: '13px'
                  }}
                >
                  LOCK & CONFIRM THIS SLOT
                  <Check size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

