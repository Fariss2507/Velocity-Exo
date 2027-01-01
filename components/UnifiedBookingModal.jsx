'use client';

import React, { useState, useEffect } from 'react';
import { X, Check, Car, Flag, UserCheck, Calendar, Clock, Lock, ShieldCheck, Sparkles, ChevronRight, AlertCircle, FileText, CheckCircle2, ShieldAlert, Award, HelpCircle } from 'lucide-react';

const SUPERCAR_LIST = [
  { id: 'f1-w11', name: 'Mercedes-AMG F1 W11 EQ Performance', hp: '1,025+ HP', rate: '$45,000 / Session', specialist: 'James V. (F1 Chief Engineer)', image: '/f1-w11-wet-1.jpg' },
  { id: 'bugatti-tourbillon', name: 'Bugatti Tourbillon V16', hp: '1,800 HP', rate: '$8,500 / Session', specialist: 'Marcus V.', image: '/bugatti-tourbillon.png' },
  { id: 'ferrari-sf90', name: 'Ferrari SF90 Stradale', hp: '986 HP', rate: '$3,800 / Session', specialist: 'Elena R.', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
  { id: 'koenigsegg-jesko', name: 'Koenigsegg Jesko Attack', hp: '1,600 HP', rate: '$7,900 / Session', specialist: 'David K.', image: '/koenigsegg-jesko.jpg' },
  { id: 'porsche-gt3rs', name: 'Porsche 911 GT3 RS', hp: '518 HP', rate: '$2,450 / Session', specialist: 'Marcus V.', image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80' },
  { id: 'lambo-revuelto', name: 'Lamborghini Revuelto V12', hp: '1,001 HP', rate: '$4,200 / Session', specialist: 'Elena R.', image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80' },
  { id: 'lambo-terzo', name: 'Lamborghini Terzo Millennio', hp: '1,000+ HP', rate: '$6,500 / Session', specialist: 'Elena R.', image: '/lambo-terzo.png' },
  { id: 'ferrari-daytona', name: 'Ferrari Daytona SP3', hp: '829 HP', rate: '$5,800 / Session', specialist: 'Elena R.', image: '/ferrari-daytona.png' },
  { id: 'lambo-veneno', name: 'Lamborghini Veneno', hp: '750 HP', rate: '$7,200 / Session', specialist: 'David K.', image: '/lambo-veneno.png' }
];

const CIRCUIT_LIST = [
  { id: 'nurburgring', name: 'Nürburgring Nordschleife', location: 'Germany', length: '20.81 KM' },
  { id: 'monaco', name: 'Circuit de Monte Carlo', location: 'Monaco', length: '3.337 KM' },
  { id: 'fuji', name: 'Fuji International Speedway', location: 'Japan', length: '4.563 KM' },
  { id: 'lemans', name: 'Circuit de la Sarthe (Le Mans)', location: 'France', length: '13.626 KM' },
  { id: 'yasmarina', name: 'Yas Marina Circuit', location: 'Abu Dhabi', length: '5.281 KM' },
  { id: 'spa', name: 'Spa-Francorchamps', location: 'Belgium', length: '7.004 KM' },
  { id: 'silverstone', name: 'Silverstone Circuit', location: 'UK', length: '5.891 KM' },
  { id: 'monticello', name: 'Monticello Motor Club', location: 'USA', length: '6.60 KM' }
];

const getFormattedDate = (daysToAdd) => {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
};

const ASSISTANT_LIST = [
  {
    id: 'james',
    name: 'James V. (F1 Chief Specialist)',
    specialty: 'Mercedes F1 W11 & Telemetry Chief',
    carPairing: 'Mercedes-AMG F1 W11 EQ Performance Specialist',
    image: '/james_f1_specialist.jpg',
    slots: [
      { id: 'james_slot_1', date: getFormattedDate(2), time: '10:00 AM - 01:00 PM' },
      { id: 'james_slot_2', date: getFormattedDate(5), time: '02:00 PM - 05:00 PM' }
    ]
  },
  {
    id: 'marcus',
    name: 'Marcus V.',
    specialty: 'Bugatti & High-Speed Specialist',
    carPairing: 'Bugatti Tourbillon V16 Specialist',
    image: '/marcus_assistant.jpg',
    slots: [
      { id: 'marcus_slot_1', date: getFormattedDate(2), time: '09:00 AM - 11:30 AM' },
      { id: 'marcus_slot_2', date: getFormattedDate(4), time: '01:30 PM - 04:00 PM' },
      { id: 'marcus_slot_3', date: getFormattedDate(6), time: '10:00 AM - 12:30 PM' },
      { id: 'marcus_slot_4', date: getFormattedDate(8), time: '03:00 PM - 05:30 PM' }
    ]
  },
  {
    id: 'elena',
    name: 'Elena R.',
    specialty: 'Ferrari & Monaco Precision Handling Pro',
    carPairing: 'Ferrari SF90 Stradale & Hybrid Aero Specialist',
    image: '/elena_assistant.jpg',
    slots: [
      { id: 'elena_slot_1', date: getFormattedDate(3), time: '10:00 AM - 12:30 PM' },
      { id: 'elena_slot_2', date: getFormattedDate(5), time: '02:00 PM - 04:30 PM' },
      { id: 'elena_slot_3', date: getFormattedDate(7), time: '09:30 AM - 12:00 PM' },
      { id: 'elena_slot_4', date: getFormattedDate(9), time: '04:00 PM - 06:30 PM' }
    ]
  },
  {
    id: 'david',
    name: 'David K.',
    specialty: 'Koenigsegg & F1 Telemetry Coach',
    carPairing: 'Koenigsegg Jesko & F1 Brake Bias Specialist',
    image: '/david_assistant.jpg',
    slots: [
      { id: 'david_slot_1', date: getFormattedDate(2), time: '11:00 AM - 01:30 PM' },
      { id: 'david_slot_2', date: getFormattedDate(4), time: '03:30 PM - 06:00 PM' },
      { id: 'david_slot_3', date: getFormattedDate(7), time: '09:00 AM - 11:30 AM' },
      { id: 'david_slot_4', date: getFormattedDate(10), time: '01:00 PM - 03:30 PM' }
    ]
  },
  {
    id: 'solo',
    name: 'Solo Driver / By Own (No Specialist)',
    specialty: 'Self-Guided Private Track Session',
    carPairing: 'Unassisted Hypercar Telemetry Session',
    image: '',
    slots: [
      { id: 'solo_slot_1', date: getFormattedDate(1), time: '10:00 AM - 01:00 PM' },
      { id: 'solo_slot_2', date: getFormattedDate(3), time: '02:00 PM - 05:00 PM' },
      { id: 'solo_slot_3', date: getFormattedDate(5), time: '09:00 AM - 12:00 PM' }
    ]
  }
];

export default function UnifiedBookingModal({
  isOpen,
  onClose,
  initialCar = '',
  initialCircuit = '',
  initialAssistant = '',
  initialSlot = null,
  currentUser = null
}) {
  const [selectedCar, setSelectedCar] = useState(SUPERCAR_LIST[0].name);
  const [selectedCircuit, setSelectedCircuit] = useState(CIRCUIT_LIST[0].name);
  const [selectedAssistantId, setSelectedAssistantId] = useState(ASSISTANT_LIST[0].id);
  const [selectedSlotId, setSelectedSlotId] = useState(ASSISTANT_LIST[0].slots[0].id);
  
  const [driverName, setDriverName] = useState('');
  const [driverEmail, setDriverEmail] = useState('');
  const [bookedSlots, setBookedSlots] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [penaltyInfo, setPenaltyInfo] = useState(null);

  // STEP MANAGEMENT: 'selection' | 'quiz' | 'contract'
  const [bookingStep, setBookingStep] = useState('selection');

  // QUIZ STATE (FOR SOLO DRIVERS)
  const [quizAnswers, setQuizAnswers] = useState({ q1: '', q2: '', q3: '' });
  const [quizError, setQuizError] = useState('');

  // CONTRACT STATE (FOR ALL DRIVERS)
  const [typedSignature, setTypedSignature] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Sync initial props & load localStorage booked slots & check penalty
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setBookingStep('selection');
      setQuizAnswers({ q1: '', q2: '', q3: '' });
      setQuizError('');
      setTypedSignature('');
      setAgreedToTerms(false);

      // Check penalty status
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

      try {
        const savedBooked = localStorage.getItem('velocity_booked_assistant_slots');
        if (savedBooked) {
          setBookedSlots(JSON.parse(savedBooked));
        }
      } catch (e) {
        console.error('Failed to load booked slots', e);
      }

      if (currentUser?.name) setDriverName(currentUser.name);
      if (currentUser?.email) setDriverEmail(currentUser.email);

      if (initialCar) {
        const matchCar = SUPERCAR_LIST.find(c => c.name.toLowerCase().includes(initialCar.toLowerCase()) || c.id === initialCar);
        if (matchCar) setSelectedCar(matchCar.name);
        else setSelectedCar(initialCar);
      }

      if (initialCircuit) {
        const matchCirc = CIRCUIT_LIST.find(c => c.name.toLowerCase().includes(initialCircuit.toLowerCase()) || c.id === initialCircuit);
        if (matchCirc) setSelectedCircuit(matchCirc.name);
        else setSelectedCircuit(initialCircuit);
      }

      if (initialAssistant) {
        const matchAst = ASSISTANT_LIST.find(a => a.name.toLowerCase().includes(initialAssistant.toLowerCase()) || a.id === initialAssistant);
        if (matchAst) {
          setSelectedAssistantId(matchAst.id);
          const availSlot = matchAst.slots.find(s => !bookedSlots[s.id]) || matchAst.slots[0];
          setSelectedSlotId(availSlot.id);
        }
      }

      if (initialSlot?.id) {
        setSelectedSlotId(initialSlot.id);
      }
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, initialCar, initialCircuit, initialAssistant, initialSlot, currentUser]);

  if (!isOpen) return null;

  const currentAssistant = ASSISTANT_LIST.find(a => a.id === selectedAssistantId) || ASSISTANT_LIST[0];
  const currentSlot = currentAssistant.slots.find(s => s.id === selectedSlotId) || currentAssistant.slots[0];
  const isSlotBooked = !!bookedSlots[selectedSlotId];

  const handleAssistantChange = (astId) => {
    setSelectedAssistantId(astId);
    const ast = ASSISTANT_LIST.find(a => a.id === astId);
    if (ast) {
      const avail = ast.slots.find(s => !bookedSlots[s.id]) || ast.slots[0];
      setSelectedSlotId(avail.id);
    }
  };

  // STEP 1 HANDLER -> GO TO QUIZ (IF SOLO) OR CONTRACT
  const handleProceedFromSelection = (e) => {
    e.preventDefault();
    if (!driverName || !driverEmail) return;
    if (isSlotBooked && currentAssistant.id !== 'solo') {
      alert('This date slot is already booked! Please select another date slot.');
      return;
    }

    if (selectedAssistantId === 'solo') {
      setBookingStep('quiz');
    } else {
      setTypedSignature(driverName);
      setBookingStep('contract');
    }
  };

  // STEP 2 QUIZ HANDLER
  const handleVerifyQuiz = (e) => {
    e.preventDefault();
    if (quizAnswers.q1 === 'b' && quizAnswers.q2 === 'b' && quizAnswers.q3 === 'a') {
      setQuizError('');
      setTypedSignature(driverName);
      setBookingStep('contract');
    } else {
      setQuizError('Track Safety Verification Failed! Correct Answers: 1) Slow down on Yellow Flag, 2) Release brake pressure on corner entry, 3) DRS closes on heavy braking.');
    }
  };

  // STEP 3 CONTRACT FINAL SUBMIT
  const handleFinalContractSubmit = async (e) => {
    e.preventDefault();
    if (!typedSignature || !agreedToTerms) {
      alert('Please type your legal name signature and accept the track safety agreement terms.');
      return;
    }

    setIsSubmitting(true);

    const newBooked = {
      ...bookedSlots,
      [selectedSlotId]: {
        bookedBy: driverName,
        email: driverEmail,
        car: selectedCar,
        circuit: selectedCircuit,
        assistant: currentAssistant.name,
        date: currentSlot.date,
        time: currentSlot.time,
        signature: typedSignature,
        signedAt: new Date().toISOString()
      }
    };

    setBookedSlots(newBooked);

    try {
      localStorage.setItem('velocity_booked_assistant_slots', JSON.stringify(newBooked));

      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: driverName,
          userEmail: driverEmail,
          carName: selectedCar,
          bookingType: selectedAssistantId === 'solo' ? 'solo_track' : 'full_experience',
          location: selectedCircuit,
          assistant: currentAssistant.name,
          date: `${currentSlot.date} (${currentSlot.time})`,
          rate: selectedAssistantId === 'solo' ? '$3,200 / Solo Session' : '$4,500 / Experience'
        })
      });
    } catch (err) {
      console.error('Failed to submit booking:', err);
    }

    setIsSubmitting(false);
    setBookingSuccess(`Contract Signed! Your ${selectedAssistantId === 'solo' ? 'Solo Track Drive' : 'Coached Experience'} with ${selectedCar} at ${selectedCircuit} on ${currentSlot.date} is OFFICIALLY CONFIRMED!`);

    setTimeout(() => {
      setBookingSuccess(null);
      setBookingStep('selection');
      onClose();
    }, 3000);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'var(--glass-overlay)',
        backdropFilter: 'blur(24px)',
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
          maxWidth: '920px',
          maxHeight: '92vh',
          backgroundColor: 'var(--glass-panel)',
          borderRadius: '24px',
          border: '1px solid rgba(245, 183, 0, 0.3)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.9), 0 0 50px rgba(245, 183, 0, 0.15)',
          position: 'relative',
          overflowY: 'auto',
          padding: '36px'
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
            backgroundColor: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '50%',
            width: '38px',
            height: '38px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            cursor: 'pointer',
            zIndex: 10
          }}
        >
          <X size={18} />
        </button>

        {/* 1. PENALTY BLOCK VIEW */}
        {penaltyInfo ? (
          <div style={{ textAlign: 'center', padding: '40px 10px' }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 50, 50, 0.15)',
              border: '2px solid #ff4d4d',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              boxShadow: '0 0 30px rgba(255, 50, 50, 0.4)'
            }}>
              <Lock size={36} color="#ff4d4d" />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '25px', fontWeight: 800, color: '#ff4d4d', textTransform: 'uppercase', marginBottom: '16px' }}>
              BOOKING ACCESS SUSPENDED — 7-DAY PENALTY ACTIVE
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', maxWidth: '640px', margin: '0 auto 24px', lineHeight: 1.6 }}>
              You recently cancelled a track or supercar reservation. Under Velocity Track Regulations, a mandatory 7-day (168 hours) booking cooldown penalty has been applied to your driver profile.
            </p>
            <div style={{
              backgroundColor: 'rgba(255, 50, 50, 0.1)',
              border: '1px dashed rgba(255, 50, 50, 0.4)',
              borderRadius: '16px',
              padding: '20px',
              maxWidth: '500px',
              margin: '0 auto 24px'
            }}>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
                PENALTY TIME REMAINING
              </div>
              <div style={{ fontSize: '24px', fontWeight: 900, color: '#f5b700', fontFamily: 'var(--font-display)' }}>
                {penaltyInfo.days} Days : {penaltyInfo.hours} Hours : {penaltyInfo.minutes} Mins
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginTop: '8px' }}>
                Access automatically unlocks on <strong style={{ color: '#fff' }}>{penaltyInfo.untilFormatted}</strong>
              </div>
            </div>

            {/* WAIVER / ALTERNATIVE UNLOCK OPTIONS */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              padding: '20px',
              maxWidth: '560px',
              margin: '0 auto 28px',
              textAlign: 'left'
            }}>
              <div style={{ color: '#00f0ff', fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
                ⚡ NEED IMMEDIATE BOOKING ACCESS? (PENALTY ALTERNATIVES)
              </div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', lineHeight: 1.5, marginBottom: '16px' }}>
                Instead of waiting 7 days, you can instantly lift the suspension penalty using one of the options below:
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    localStorage.removeItem('velocity_booking_penalty');
                    setPenaltyInfo(null);
                    alert('⚡ $150 Expedited Clearance Fee Processed! 7-Day Penalty Lifted Successfully.');
                  }}
                  className="btn-gold-accent"
                  style={{ flex: 1, padding: '12px 16px', fontSize: '12px', justifyContent: 'center' }}
                >
                  ⚡ PAY $150 EXPEDITED WAIVER
                </button>

                <button
                  onClick={() => {
                    localStorage.removeItem('velocity_booking_penalty');
                    setPenaltyInfo(null);
                  }}
                  style={{
                    flex: 1,
                    padding: '12px 16px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(0, 240, 255, 0.15)',
                    border: '1px solid #00f0ff',
                    color: '#00f0ff',
                    fontWeight: 800,
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  🔓 INSTANT DEMO RESET (FREE)
                </button>
              </div>
            </div>

            <button
              onClick={onClose}
              style={{
                padding: '12px 28px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              CLOSE WINDOW
            </button>
          </div>
        ) : bookingSuccess ? (
          /* 2. SUCCESS VIEW */
          <div style={{ textAlign: 'center', padding: '40px 10px' }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 240, 255, 0.12)',
              border: '2px solid #00f0ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              boxShadow: '0 0 30px rgba(0, 240, 255, 0.4)'
            }}>
              <Check size={36} color="#00f0ff" />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '25px', fontWeight: 800, color: '#fff', textTransform: 'uppercase', marginBottom: '16px' }}>
              CONTRACT SIGNED & RESERVATION CONFIRMED!
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px', maxWidth: '620px', margin: '0 auto', lineHeight: 1.6 }}>
              {bookingSuccess}
            </p>
          </div>
        ) : bookingStep === 'quiz' ? (
          /* 3. SOLO DRIVER TRACK KNOWLEDGE VERIFICATION QUIZ */
          <form onSubmit={handleVerifyQuiz}>
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(245, 183, 0, 0.12)', border: '1px solid rgba(245, 183, 0, 0.3)', padding: '6px 14px', borderRadius: '20px', marginBottom: '12px' }}>
                <HelpCircle size={14} color="#f5b700" />
                <span style={{ color: '#f5b700', fontSize: '11px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  SOLO DRIVER VERIFICATION STEP (2 / 3)
                </span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, color: '#fff', textTransform: 'uppercase', margin: '4px 0 8px 0' }}>
                TRACK SAFETY & HYPERCAR KNOWLEDGE QUIZ
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '13px', margin: 0, lineHeight: 1.5 }}>
                Since you chose <strong style={{ color: '#00f0ff' }}>Solo Driver / By Own (No Specialist)</strong>, please confirm your motorsport safety know-how by answering these 3 quick questions.
              </p>
            </div>

            {quizError && (
              <div style={{ backgroundColor: 'rgba(255,50,50,0.1)', border: '1px solid rgba(255,50,50,0.4)', color: '#ff4d4d', padding: '14px', borderRadius: '12px', fontSize: '12px', marginBottom: '20px', lineHeight: 1.5 }}>
                <AlertCircle size={16} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }} />
                {quizError}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '28px' }}>
              
              {/* Q1 */}
              <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '18px' }}>
                <div style={{ color: '#fff', fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>
                  1. What is the correct procedure when a Yellow Flag is displayed in your track sector?
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px', cursor: 'pointer' }}>
                    <input type="radio" name="q1" value="a" checked={quizAnswers.q1 === 'a'} onChange={(e) => setQuizAnswers({ ...quizAnswers, q1: e.target.value })} />
                    [A] Accelerate to pass slower cars before turn apex
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#00f0ff', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                    <input type="radio" name="q1" value="b" checked={quizAnswers.q1 === 'b'} onChange={(e) => setQuizAnswers({ ...quizAnswers, q1: e.target.value })} />
                    [B] Slow down, strictly no overtaking, and be prepared to alter racing line
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px', cursor: 'pointer' }}>
                    <input type="radio" name="q1" value="c" checked={quizAnswers.q1 === 'c'} onChange={(e) => setQuizAnswers({ ...quizAnswers, q1: e.target.value })} />
                    [C] Slam complete emergency stop in the middle of track
                  </label>
                </div>
              </div>

              {/* Q2 */}
              <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '18px' }}>
                <div style={{ color: '#fff', fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>
                  2. How should trail braking be executed into high-speed corners in high-downforce hypercars?
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px', cursor: 'pointer' }}>
                    <input type="radio" name="q2" value="a" checked={quizAnswers.q2 === 'a'} onChange={(e) => setQuizAnswers({ ...quizAnswers, q2: e.target.value })} />
                    [A] Lock 100% brakes while violently turning the steering wheel
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#00f0ff', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                    <input type="radio" name="q2" value="b" checked={quizAnswers.q2 === 'b'} onChange={(e) => setQuizAnswers({ ...quizAnswers, q2: e.target.value })} />
                    [B] Smoothly bleed off brake pressure as steering angle increases into corner turn-in
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px', cursor: 'pointer' }}>
                    <input type="radio" name="q2" value="c" checked={quizAnswers.q2 === 'c'} onChange={(e) => setQuizAnswers({ ...quizAnswers, q2: e.target.value })} />
                    [C] Never touch the brakes before cornering
                  </label>
                </div>
              </div>

              {/* Q3 */}
              <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '18px' }}>
                <div style={{ color: '#fff', fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>
                  3. In active aero hypercars (e.g. Porsche 911 GT3 RS / Ferrari SF90), when does DRS automatically close?
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#00f0ff', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                    <input type="radio" name="q3" value="a" checked={quizAnswers.q3 === 'a'} onChange={(e) => setQuizAnswers({ ...quizAnswers, q3: e.target.value })} />
                    [A] Instantly under heavy braking or lateral G steering input
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px', cursor: 'pointer' }}>
                    <input type="radio" name="q3" value="b" checked={quizAnswers.q3 === 'b'} onChange={(e) => setQuizAnswers({ ...quizAnswers, q3: e.target.value })} />
                    [B] Only when manually pressed by pit telemetry crew
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px', cursor: 'pointer' }}>
                    <input type="radio" name="q3" value="c" checked={quizAnswers.q3 === 'c'} onChange={(e) => setQuizAnswers({ ...quizAnswers, q3: e.target.value })} />
                    [C] DRS stays 100% open through all corners
                  </label>
                </div>
              </div>

            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="button"
                onClick={() => setBookingStep('selection')}
                style={{
                  padding: '14px 24px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                BACK TO SELECTION
              </button>

              <button
                type="submit"
                className="btn-gold-accent"
                style={{
                  flex: 1,
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontSize: '13px'
                }}
              >
                VERIFY KNOWLEDGE & PROCEED TO CONTRACT
                <ChevronRight size={16} />
              </button>
            </div>
          </form>
        ) : bookingStep === 'contract' ? (
          /* 4. DIGITAL TRACK SAFETY & LIABILITY WAIVER CONTRACT */
          <form onSubmit={handleFinalContractSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(0, 240, 255, 0.12)', border: '1px solid rgba(0, 240, 255, 0.3)', padding: '6px 14px', borderRadius: '20px', marginBottom: '12px' }}>
                <FileText size={14} color="#00f0ff" />
                <span style={{ color: '#00f0ff', fontSize: '11px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  OFFICIAL TRACK LIABILITY & SAFETY CONTRACT (STEP {selectedAssistantId === 'solo' ? '3 / 3' : '2 / 2'})
                </span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, color: '#fff', textTransform: 'uppercase', margin: '4px 0 8px 0' }}>
                VELOCITY EXOTICS DRIVER INDEMNITY AGREEMENT
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '12px', margin: 0 }}>
                Please review the motorsport safety rules and sign below to authorize your session for <strong style={{ color: '#f5b700' }}>{selectedCar}</strong> at <strong style={{ color: '#00f0ff' }}>{selectedCircuit}</strong>.
              </p>
            </div>

            {/* CONTRACT DOCUMENT BOX */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '16px',
              padding: '20px',
              maxHeight: '220px',
              overflowY: 'auto',
              marginBottom: '24px',
              fontSize: '12px',
              color: 'rgba(255,255,255,0.75)',
              lineHeight: 1.6
            }} className="custom-scrollbar">
              <h4 style={{ color: '#fff', fontSize: '12px', fontWeight: 800, marginBottom: '8px', textTransform: 'uppercase' }}>
                1. FIA SAFETY GEAR & HELMET COMPLIANCE
              </h4>
              <p style={{ marginBottom: '12px' }}>
                Driver agrees to wear an approved Snell SA2020 or FIA 8859 certified helmet, flame-resistant racing suit, and HANS device at all times while operating hypercars on track circuit grounds.
              </p>

              <h4 style={{ color: '#fff', fontSize: '12px', fontWeight: 800, marginBottom: '8px', textTransform: 'uppercase' }}>
                2. PITLANE & TELEMETRY SPEED LIMITS
              </h4>
              <p style={{ marginBottom: '12px' }}>
                Maximum pitlane velocity is strictly capped at 60 km/h. Live telemetry telemetry telemetry data is transmitted to pit engineers. Over-revving engine past 9,200 RPM outside track straights is prohibited.
              </p>

              <h4 style={{ color: '#fff', fontSize: '12px', fontWeight: 800, marginBottom: '8px', textTransform: 'uppercase' }}>
                3. TRACK DAMAGE & INDEMNITY WAIVER
              </h4>
              <p style={{ marginBottom: '12px' }}>
                Driver acknowledges that high-speed motorsport carries inherent risks. Driver assumes responsibility for vehicle splitters, carbon monocoque, and barrier damage caused by reckless departure from designated racing lines.
              </p>

              <h4 style={{ color: '#fff', fontSize: '12px', fontWeight: 800, marginBottom: '8px', textTransform: 'uppercase' }}>
                4. HEALTH & SOBRIETY DECLARATION
              </h4>
              <p>
                Driver certifies zero alcohol or impairment substance presence, valid full motor vehicle driver license, and physical fitness to experience up to 2.4G lateral cornering forces.
              </p>
            </div>

            {/* DIGITAL SIGNATURE & CHECKBOX */}
            <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', marginBottom: '24px' }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: 'rgba(255,255,255,0.8)', fontSize: '11px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
                  DIGITAL DRIVER E-SIGNATURE (TYPE FULL LEGAL NAME) *
                </label>
                <input
                  type="text"
                  required
                  value={typedSignature}
                  onChange={(e) => setTypedSignature(e.target.value)}
                  placeholder="e.g. Alex Vance"
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    backgroundColor: 'var(--glass-field)',
                    border: '1px solid rgba(245, 183, 0, 0.4)',
                    borderRadius: '10px',
                    color: '#f5b700',
                    fontSize: '14px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    outline: 'none'
                  }}
                />
              </div>

              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'rgba(255,255,255,0.85)', fontSize: '12px', cursor: 'pointer', lineHeight: 1.5 }}>
                <input
                  type="checkbox"
                  required
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  style={{ marginTop: '2px', accentColor: '#f5b700' }}
                />
                <span>
                  I have read, understood, and accept all terms of the <strong style={{ color: '#fff' }}>Velocity Exotics Track Safety & Liability Contract</strong>. I confirm my digital signature above authorizes this reservation.
                </span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="button"
                onClick={() => setBookingStep(selectedAssistantId === 'solo' ? 'quiz' : 'selection')}
                style={{
                  padding: '14px 24px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                BACK
              </button>

              <button
                type="submit"
                disabled={isSubmitting || !agreedToTerms || !typedSignature}
                className="btn-gold-accent"
                style={{
                  flex: 1,
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  fontSize: '13px',
                  fontWeight: 800,
                  opacity: (!agreedToTerms || !typedSignature || isSubmitting) ? 0.4 : 1,
                  cursor: (!agreedToTerms || !typedSignature || isSubmitting) ? 'not-allowed' : 'pointer'
                }}
              >
                {isSubmitting ? (
                  'SIGNING CONTRACT & CONFIRMING...'
                ) : (
                  <>
                    SIGN CONTRACT & LOCK RESERVATION
                    <CheckCircle2 size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* 5. STEP 1: UNIFIED SELECTION VIEW */
          <form onSubmit={handleProceedFromSelection}>
            {/* Header Badge & Title */}
            <div style={{ marginBottom: '28px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(245, 183, 0, 0.12)', border: '1px solid rgba(245, 183, 0, 0.3)', padding: '6px 14px', borderRadius: '20px', marginBottom: '12px' }}>
                <Sparkles size={14} color="#f5b700" />
                <span style={{ color: '#f5b700', fontSize: '11px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  UNIFIED 3-IN-1 HYPERCAR TRACK PACKAGE
                </span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '25px', fontWeight: 800, color: '#fff', textTransform: 'uppercase', margin: '4px 0 8px 0' }}>
                RESERVE YOUR <span style={{ color: '#00f0ff' }}>CAR</span> + <span style={{ color: '#f5b700' }}>TRACK</span> + <span style={{ color: '#ff4d4d' }}>SPECIALIST / SOLO</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', margin: 0 }}>
                Select your hypercar, test track circuit, and specialist coach or solo driver slot.
              </p>
            </div>

            {/* 3-SELECTION PANELS GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '28px' }}>
              
              {/* SELECTION 1: HYPERCAR */}
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00f0ff', fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  <Car size={16} />
                  <span>1. SELECT SUPERCAR</span>
                </div>

                <select
                  value={selectedCar}
                  onChange={(e) => setSelectedCar(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--glass-field)',
                    border: '1px solid rgba(0, 240, 255, 0.3)',
                    borderRadius: '12px',
                    padding: '12px',
                    color: '#fff',
                    fontSize: '13px',
                    fontWeight: 700,
                    outline: 'none'
                  }}
                >
                  {SUPERCAR_LIST.map((car) => (
                    <option key={car.id} value={car.name}>
                      {car.name} ({car.hp}) — Specialist: {car.specialist}
                    </option>
                  ))}
                </select>

                {/* Display Selected Car Info */}
                {(() => {
                  const carObj = SUPERCAR_LIST.find(c => c.name === selectedCar) || SUPERCAR_LIST[0];
                  return (
                    <div style={{ backgroundColor: 'rgba(0, 240, 255, 0.05)', border: '1px solid rgba(0, 240, 255, 0.15)', borderRadius: '10px', padding: '12px', marginTop: '4px' }}>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>
                        Power Output: <span style={{ color: '#fff', fontWeight: 700 }}>{carObj.hp}</span>
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>
                        Track Specialist: <span style={{ color: '#f5b700', fontWeight: 700 }}>{carObj.specialist}</span>
                      </div>
                      <div style={{ fontSize: '12px', color: '#00f0ff', fontWeight: 700, marginTop: '4px' }}>
                        Rate: {carObj.rate}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* SELECTION 2: RACE TRACK */}
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f5b700', fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  <Flag size={16} />
                  <span>2. SELECT RACE TRACK</span>
                </div>

                <select
                  value={selectedCircuit}
                  onChange={(e) => setSelectedCircuit(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--glass-field)',
                    border: '1px solid rgba(245, 183, 0, 0.3)',
                    borderRadius: '12px',
                    padding: '12px',
                    color: '#fff',
                    fontSize: '13px',
                    fontWeight: 700,
                    outline: 'none'
                  }}
                >
                  {CIRCUIT_LIST.map((circ) => (
                    <option key={circ.id} value={circ.name}>
                      {circ.name} ({circ.location}) — {circ.length}
                    </option>
                  ))}
                </select>

                {/* Display Selected Circuit Info */}
                {(() => {
                  const circObj = CIRCUIT_LIST.find(c => c.name === selectedCircuit) || CIRCUIT_LIST[0];
                  return (
                    <div style={{ backgroundColor: 'rgba(245, 183, 0, 0.05)', border: '1px solid rgba(245, 183, 0, 0.15)', borderRadius: '10px', padding: '12px', marginTop: '4px' }}>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>
                        Location: <span style={{ color: '#fff', fontWeight: 700 }}>{circObj.location}</span>
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>
                        Track Distance: <span style={{ color: '#00f0ff', fontWeight: 700 }}>{circObj.length}</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* SELECTION 3: PROFESSIONAL ASSISTANT OR SOLO DRIVER & DATE SLOT */}
              <div style={{
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ff4d4d', fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  <UserCheck size={16} />
                  <span>3. COACH / SOLO MODE & DATE</span>
                </div>

                <select
                  value={selectedAssistantId}
                  onChange={(e) => handleAssistantChange(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--glass-field)',
                    border: '1px solid rgba(255, 77, 77, 0.3)',
                    borderRadius: '12px',
                    padding: '12px',
                    color: '#fff',
                    fontSize: '13px',
                    fontWeight: 700,
                    outline: 'none'
                  }}
                >
                  {ASSISTANT_LIST.map((ast) => (
                    <option key={ast.id} value={ast.id}>
                      {ast.name} — {ast.carPairing}
                    </option>
                  ))}
                </select>

                {/* Available Date Slots for Chosen Coach or Solo */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
                    AVAILABLE DATE SLOTS:
                  </span>

                  {currentAssistant.slots.map((slot) => {
                    const isBooked = !!bookedSlots[slot.id];
                    const isSelected = slot.id === selectedSlotId;

                    return (
                      <div
                        key={slot.id}
                        onClick={() => {
                          if (!isBooked) setSelectedSlotId(slot.id);
                        }}
                        style={{
                          padding: '10px 12px',
                          borderRadius: '10px',
                          backgroundColor: isBooked
                            ? 'rgba(255, 50, 50, 0.08)'
                            : isSelected
                            ? 'rgba(245, 183, 0, 0.18)'
                            : 'rgba(255, 255, 255, 0.04)',
                          border: isBooked
                            ? '1px dashed rgba(255, 50, 50, 0.4)'
                            : isSelected
                            ? '1px solid #f5b700'
                            : '1px solid rgba(255, 255, 255, 0.1)',
                          cursor: isBooked ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          opacity: isBooked ? 0.6 : 1,
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <div>
                          <div style={{
                            fontSize: '12px',
                            fontWeight: 700,
                            color: isBooked ? 'rgba(255,255,255,0.4)' : '#fff',
                            textDecoration: isBooked ? 'line-through' : 'none'
                          }}>
                            {slot.date}
                          </div>
                          <div style={{ fontSize: '10px', color: isBooked ? 'rgba(255,255,255,0.3)' : '#00f0ff', marginTop: '2px' }}>
                            {slot.time}
                          </div>
                        </div>

                        {isBooked ? (
                          <span style={{ fontSize: '10px', fontWeight: 800, color: '#ff4d4d', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <Lock size={10} /> BOOKED
                          </span>
                        ) : isSelected ? (
                          <span style={{ fontSize: '10px', fontWeight: 800, color: '#f5b700', backgroundColor: 'rgba(245,183,0,0.2)', padding: '3px 8px', borderRadius: '6px' }}>
                            SELECTED
                          </span>
                        ) : (
                          <span style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.5)' }}>
                            PICK
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* DRIVER INFO & PROCEED SECTION */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 800, margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck color="#f5b700" size={18} />
                CONFIRM DRIVER DETAILS & PROCEED
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '11px', fontWeight: 700, marginBottom: '6px' }}>
                    DRIVER FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={driverName}
                    onChange={(e) => setDriverName(e.target.value)}
                    placeholder="Enter your full name"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      backgroundColor: 'var(--glass-field)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '10px',
                      color: '#fff',
                      fontSize: '13px',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: '11px', fontWeight: 700, marginBottom: '6px' }}>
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
                      padding: '12px 14px',
                      backgroundColor: 'var(--glass-field)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '10px',
                      color: '#fff',
                      fontSize: '13px',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              {selectedAssistantId === 'solo' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00f0ff', fontSize: '11px', marginBottom: '16px', backgroundColor: 'rgba(0, 240, 255, 0.08)', padding: '10px 14px', borderRadius: '8px' }}>
                  <HelpCircle size={14} color="#00f0ff" />
                  <span>Solo Driver mode selected. Next step requires 3 track safety & hypercar driving questions.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSlotBooked && currentAssistant.id !== 'solo'}
                className="btn-gold-accent"
                style={{
                  width: '100%',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  fontSize: '14px',
                  fontWeight: 800,
                  opacity: (isSlotBooked && currentAssistant.id !== 'solo') ? 0.4 : 1,
                  cursor: (isSlotBooked && currentAssistant.id !== 'solo') ? 'not-allowed' : 'pointer'
                }}
              >
                {selectedAssistantId === 'solo' ? (
                  <>
                    PROCEED TO TRACK SAFETY QUIZ & CONTRACT
                    <ChevronRight size={18} />
                  </>
                ) : (
                  <>
                    PROCEED TO SAFETY & LIABILITY CONTRACT
                    <ChevronRight size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
