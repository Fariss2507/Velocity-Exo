'use client';

import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin, User, Car, ShieldCheck, Activity, Trash2, AlertTriangle, Clock, Lock, ShieldAlert } from 'lucide-react';

export default function MyBookingsModal({ isOpen, onClose, currentUser }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingBooking, setCancellingBooking] = useState(null); // Booking object to cancel
  const [penaltyInfo, setPenaltyInfo] = useState(null); // Active penalty details

  const checkPenaltyStatus = () => {
    try {
      const savedPenalty = localStorage.getItem('velocity_booking_penalty');
      if (savedPenalty) {
        const parsed = JSON.parse(savedPenalty);
        if (parsed.penaltyUntil && Date.now() < parsed.penaltyUntil) {
          const remainingMs = parsed.penaltyUntil - Date.now();
          const days = Math.floor(remainingMs / (1000 * 60 * 60 * 24));
          const hours = Math.floor((remainingMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
          setPenaltyInfo({
            active: true,
            days,
            hours,
            minutes,
            untilFormatted: new Date(parsed.penaltyUntil).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })
          });
        } else {
          localStorage.removeItem('velocity_booking_penalty');
          setPenaltyInfo(null);
        }
      } else {
        setPenaltyInfo(null);
      }
    } catch (e) {
      console.error('Penalty check error:', e);
    }
  };

  const fetchUserBookings = () => {
    setLoading(true);
    checkPenaltyStatus();

    // Combine local storage bookings & server bookings
    let localList = [];
    try {
      const savedBookedSlots = localStorage.getItem('velocity_booked_assistant_slots');
      if (savedBookedSlots) {
        const slotsObj = JSON.parse(savedBookedSlots);
        localList = Object.entries(slotsObj).map(([slotId, b]) => ({
          _id: slotId,
          slotId: slotId,
          userName: b.bookedBy || currentUser?.name || 'Registered Driver',
          userEmail: b.email || currentUser?.email || '',
          carName: b.car || 'Supercar Track Package',
          location: b.circuit || 'Nürburgring Nordschleife',
          assistant: b.assistantName || b.assistant || 'Solo Driver (No Specialist)',
          date: `${b.date} (${b.time})`,
          bookingType: 'track',
          status: 'confirmed',
          isLocalSlot: true
        }));
      }
    } catch (e) {
      console.error('Local bookings error:', e);
    }

    if (currentUser?.email) {
      fetch(`/api/bookings?email=${encodeURIComponent(currentUser.email)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && Array.isArray(data.bookings)) {
            // Merge local and server items, avoiding duplicates
            const serverItems = data.bookings.map(b => ({
              ...b,
              assistant: b.assistant || 'Solo Driver (No Specialist)',
              location: b.location || 'Global Race Circuit'
            }));

            // Combine list
            const combined = [...localList];
            serverItems.forEach(sb => {
              if (!combined.some(lb => lb._id === sb._id || lb.date === sb.date)) {
                combined.push(sb);
              }
            });
            setBookings(combined);
          } else {
            setBookings(localList);
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error('Failed to fetch API bookings:', err);
          setBookings(localList);
          setLoading(false);
        });
    } else {
      setBookings(localList);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      fetchUserBookings();
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, currentUser]);

  const confirmCancelBooking = async () => {
    if (!cancellingBooking) return;

    const targetBooking = cancellingBooking;

    // 1. Delete from backend API if it has MongoDB _id
    if (targetBooking._id && !targetBooking.isLocalSlot) {
      try {
        await fetch(`/api/bookings?id=${targetBooking._id}`, { method: 'DELETE' });
      } catch (e) {
        console.error('Failed to delete booking API', e);
      }
    }

    // 2. If it is linked to a slot ID, release the slot from localStorage
    try {
      const savedBookedSlots = localStorage.getItem('velocity_booked_assistant_slots');
      if (savedBookedSlots) {
        const slotsObj = JSON.parse(savedBookedSlots);
        if (targetBooking.slotId && slotsObj[targetBooking.slotId]) {
          delete slotsObj[targetBooking.slotId];
          localStorage.setItem('velocity_booked_assistant_slots', JSON.stringify(slotsObj));
        } else {
          // Find matching slot by date or assistant
          Object.keys(slotsObj).forEach((k) => {
            if (slotsObj[k].date && targetBooking.date && targetBooking.date.includes(slotsObj[k].date)) {
              delete slotsObj[k];
            }
          });
          localStorage.setItem('velocity_booked_assistant_slots', JSON.stringify(slotsObj));
        }
      }
    } catch (e) {
      console.error('Slot release error:', e);
    }

    // 3. Apply 7-Day Cooldown Penalty
    const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
    const penaltyUntil = Date.now() + SEVEN_DAYS_MS;
    const penaltyRecord = {
      active: true,
      penaltyUntil: penaltyUntil,
      cancelledAt: new Date().toISOString(),
      cancelledCar: targetBooking.carName
    };

    try {
      localStorage.setItem('velocity_booking_penalty', JSON.stringify(penaltyRecord));
    } catch (e) {
      console.error('Penalty set error:', e);
    }

    setCancellingBooking(null);
    fetchUserBookings();
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        backgroundColor: 'var(--glass-overlay)',
        backdropFilter: 'blur(28px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto'
      }}
      onClick={onClose}
    >
      <div
        className="glass-card custom-scrollbar"
        data-lenis-prevent="true"
        style={{
          width: '100%',
          maxWidth: '850px',
          maxHeight: '88vh',
          backgroundColor: 'var(--glass-panel)',
          borderRadius: '24px',
          padding: '36px',
          position: 'relative',
          overflowY: 'auto',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.9), 0 0 40px rgba(245, 183, 0, 0.12)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div style={{ marginBottom: '28px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '20px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '6px' }}>
            MY TRACK GARAGE & BOOKINGS
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', margin: 0 }}>
            Driver Account: <span style={{ color: '#f5b700', fontWeight: 700 }}>{currentUser?.name || 'Registered Driver'}</span> {currentUser?.email ? `(${currentUser.email})` : ''}
          </p>
        </div>

        {/* Active Penalty Warning Banner */}
        {penaltyInfo && (
          <div style={{
            backgroundColor: 'rgba(255, 50, 50, 0.1)',
            border: '1px solid rgba(255, 50, 50, 0.4)',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '14px'
          }}>
            <ShieldAlert color="#ff4d4d" size={28} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ flex: 1 }}>
              <div style={{ color: '#ff4d4d', fontSize: '13px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' }}>
                ⚠️ 7-DAY BOOKING SUSPENSION PENALTY ACTIVE
              </div>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', lineHeight: 1.5, margin: '0 0 10px 0' }}>
                You recently cancelled a booking session. Under velocity track regulations, your account is suspended from making any new supercar, track, or assistant bookings for 7 days.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,50,50,0.2)', padding: '6px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: 700, color: '#fff' }}>
                  <Clock size={14} color="#ff4d4d" />
                  <span>Penalty Lifts In: <strong style={{ color: '#f5b700' }}>{penaltyInfo.days}d {penaltyInfo.hours}h {penaltyInfo.minutes}m</strong></span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={() => {
                      localStorage.removeItem('velocity_booking_penalty');
                      setPenaltyInfo(null);
                      alert('⚡ $150 Expedited Clearance Fee Processed! 7-Day Penalty Lifted Successfully.');
                    }}
                    style={{
                      backgroundColor: '#f5b700',
                      color: '#000',
                      border: 'none',
                      padding: '6px 14px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    ⚡ PAY $150 EXPEDITED WAIVER
                  </button>

                  <button
                    onClick={() => {
                      localStorage.removeItem('velocity_booking_penalty');
                      setPenaltyInfo(null);
                    }}
                    style={{
                      backgroundColor: 'rgba(0, 240, 255, 0.15)',
                      border: '1px solid #00f0ff',
                      color: '#00f0ff',
                      padding: '6px 14px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    🔓 INSTANT DEMO RESET
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bookings List */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#f5b700' }}>
            <Activity className="animate-spin" size={32} style={{ margin: '0 auto', marginBottom: '16px' }} />
            <p style={{ fontSize: '13px', fontWeight: 600 }}>Syncing Telemetry Garage Data...</p>
          </div>
        ) : bookings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'rgba(255,255,255,0.4)' }}>
            <Car size={48} style={{ margin: '0 auto', opacity: 0.3, marginBottom: '16px' }} />
            <p style={{ fontSize: '15px', fontWeight: 600 }}>No active track or supercar reservations found in your garage.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {bookings.map((booking) => (
              <div
                key={booking._id}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <span style={{ 
                      fontSize: '10px', 
                      fontWeight: 800, 
                      letterSpacing: '1px', 
                      color: booking.bookingType === 'coaching' ? '#f5b700' : '#00f0ff',
                      textTransform: 'uppercase',
                      padding: '4px 10px',
                      backgroundColor: booking.bookingType === 'coaching' ? 'rgba(245,183,0,0.12)' : 'rgba(0,240,255,0.12)',
                      borderRadius: '6px',
                      marginBottom: '8px',
                      display: 'inline-block'
                    }}>
                      {booking.bookingType === 'coaching' ? 'COACHING & TELEMETRY' : 'HYPERCAR TRACK EXPERIENCE'}
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: 800, color: '#fff', margin: 0 }}>
                      {booking.carName}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', display: 'block' }}>Status</span>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <ShieldCheck size={14} /> CONFIRMED
                      </span>
                    </div>

                    <button
                      onClick={() => setCancellingBooking(booking)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        backgroundColor: 'rgba(255, 50, 50, 0.12)',
                        border: '1px solid rgba(255, 50, 50, 0.3)',
                        color: '#ff4d4d',
                        padding: '8px 14px',
                        borderRadius: '10px',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(255, 50, 50, 0.25)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(255, 50, 50, 0.12)';
                      }}
                    >
                      <Trash2 size={14} /> CANCEL & DELETE
                    </button>
                  </div>
                </div>

                {/* DETAILED INFORMATION GRID */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '14px',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  paddingTop: '16px'
                }}>
                  {/* Driver Name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                    <User size={16} color="#00f0ff" />
                    <div>
                      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', display: 'block' }}>DRIVER NAME</span>
                      <strong style={{ color: '#fff' }}>{booking.userName}</strong>
                    </div>
                  </div>

                  {/* Specialist / Assistant Name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                    <ShieldCheck size={16} color="#f5b700" />
                    <div>
                      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', display: 'block' }}>SPECIALIST COACH</span>
                      <strong style={{ color: booking.assistant.includes('Solo') ? 'rgba(255,255,255,0.5)' : '#f5b700' }}>
                        {booking.assistant}
                      </strong>
                    </div>
                  </div>

                  {/* Track Location */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                    <MapPin size={16} color="#00f0ff" />
                    <div>
                      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', display: 'block' }}>TRACK CIRCUIT</span>
                      <strong style={{ color: '#fff' }}>{booking.location}</strong>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                    <Calendar size={16} color="#f5b700" />
                    <div>
                      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', display: 'block' }}>RESERVED DATE & TIME</span>
                      <strong style={{ color: '#fff' }}>{booking.date}</strong>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* CANCEL CONFIRMATION & 7-DAY PENALTY WARNING MODAL (ROOT SCREEN VIEWPORT OVERLAY) */}
      {cancellingBooking && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'var(--glass-overlay)',
          backdropFilter: 'blur(20px)',
          zIndex: 999999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'var(--glass-panel)',
            border: '1px solid rgba(255, 50, 50, 0.4)',
            borderRadius: '24px',
            maxWidth: '520px',
            width: '100%',
            padding: '32px',
            position: 'relative',
            boxShadow: '0 30px 80px rgba(255,0,0,0.3)',
            animation: 'fadeIn 0.3s ease'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 50, 50, 0.15)',
              border: '1px solid #ff4d4d',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px'
            }}>
              <AlertTriangle size={28} color="#ff4d4d" />
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', fontWeight: 800, color: '#fff', textAlign: 'center', margin: '0 0 12px 0' }}>
              CANCEL BOOKING & 7-DAY PENALTY
            </h3>

            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', lineHeight: 1.6, textAlign: 'center', marginBottom: '20px' }}>
              Are you sure you want to cancel your reservation for <strong style={{ color: '#fff' }}>{cancellingBooking.carName}</strong> on <strong style={{ color: '#f5b700' }}>{cancellingBooking.date}</strong>?
            </p>

            {/* Penalty Notice Box */}
            <div style={{
              backgroundColor: 'rgba(255, 50, 50, 0.08)',
              border: '1px dashed rgba(255, 50, 50, 0.4)',
              borderRadius: '14px',
              padding: '16px',
              marginBottom: '24px'
            }}>
              <div style={{ color: '#ff4d4d', fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
                ⚠️ MANDATORY 7-DAY SUSPENSION PENALTY
              </div>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', lineHeight: 1.5, margin: 0 }}>
                Upon cancellation, your slot will be released for others, but <strong style={{ color: '#ff4d4d' }}>your account will be restricted from making ANY new supercar, track, or assistant bookings for 7 days (168 hours)</strong>.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setCancellingBooking(null)}
                style={{
                  flex: 1,
                  padding: '14px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                KEEP MY BOOKING
              </button>

              <button
                onClick={confirmCancelBooking}
                style={{
                  flex: 1,
                  padding: '14px',
                  borderRadius: '12px',
                  backgroundColor: '#ff4d4d',
                  border: 'none',
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '12px',
                  cursor: 'pointer',
                  boxShadow: '0 10px 20px rgba(255,77,77,0.3)'
                }}
              >
                ACCEPT PENALTY & CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

