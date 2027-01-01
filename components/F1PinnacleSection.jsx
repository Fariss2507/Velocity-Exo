'use client';

import React, { useState } from 'react';
import { ShieldCheck, Award, Zap, Radio, AlertTriangle, Check, ChevronRight, Lock, FileText, Activity, Volume2, HelpCircle, Download, Sparkles, Trophy, X, CheckCircle2 } from 'lucide-react';

const F1_EXAM_QUESTIONS = [
  {
    id: 1,
    question: 'When is the Mercedes Dual-Axis Steering (DAS) toe-in adjustment deployed on track?',
    options: [
      { key: 'a', text: 'During high-speed corner entry to induce oversteer' },
      { key: 'b', text: 'Along long straights to equalize front tire temperatures and minimize drag', correct: true },
      { key: 'c', text: 'Only inside the pitlane during emergency stops' }
    ]
  },
  {
    id: 2,
    question: 'How is maximum MGU-K hybrid energy harvest achieved under heavy braking zones?',
    options: [
      { key: 'a', text: 'Full MGU-K harvesting paired with rear brake-by-wire balance shift', correct: true },
      { key: 'b', text: 'Disabling all front wheel brakes' },
      { key: 'c', text: 'Holding down the clutch pedal through the corner apex' }
    ]
  },
  {
    id: 3,
    question: 'What is the optimal carcass temperature window for Pirelli Cinturato Blue Wet F1 tires?',
    options: [
      { key: 'a', text: '120°C - 150°C' },
      { key: 'b', text: '65°C - 85°C', correct: true },
      { key: 'c', text: 'Under 20°C ambient room temperature' }
    ]
  },
  {
    id: 4,
    question: 'What is the mandatory driver action upon receiving a "RED FLAG, RED FLAG" pit radio alert?',
    options: [
      { key: 'a', text: 'Immediately reduce speed and enter the pitlane single file', correct: true },
      { key: 'b', text: 'Overtake the safety car at maximum throttle' },
      { key: 'c', text: 'Park the car on the racing line at the apex' }
    ]
  }
];

export default function F1PinnacleSection({ onOpenUnifiedBooking, currentUser }) {
  const [examOpen, setExamOpen] = useState(false);
  const [examAnswers, setExamAnswers] = useState({ 1: '', 2: '', 3: '', 4: '' });
  const [examError, setExamError] = useState('');
  const [passedCertificate, setPassedCertificate] = useState(null);
  const [radioSimOpen, setRadioSimOpen] = useState(false);
  const [radioMessages, setRadioMessages] = useState([
    { sender: 'CHIEF RACE ENGINEER (James V.)', text: 'Radio check, driver. Telemetry link established on W11 chassis. All systems green.', time: '10:00:01 AM', tag: 'PIT WALL' },
    { sender: 'BRAKE BIAS SPECIALIST', text: 'Brake bias set to 55.5% front. Mind turn 1 lockup in wet sector 2.', time: '10:00:05 AM', tag: 'TELEMETRY' },
    { sender: 'AERODYNAMICS LEAD', text: 'DAS active. Pull steering column on main straight for drag reduction.', time: '10:00:10 AM', tag: 'AERO' }
  ]);
  const [driverRadioInput, setDriverRadioInput] = useState('');

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (examOpen || radioSimOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [examOpen, radioSimOpen]);

  // Check existing certification in localStorage
  React.useEffect(() => {
    try {
      const savedCert = localStorage.getItem('velocity_f1_super_license');
      if (savedCert) {
        setPassedCertificate(JSON.parse(savedCert));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleExamSubmit = (e) => {
    e.preventDefault();
    const isAllCorrect = 
      examAnswers[1] === 'b' &&
      examAnswers[2] === 'a' &&
      examAnswers[3] === 'b' &&
      examAnswers[4] === 'a';

    if (isAllCorrect) {
      setExamError('');
      const certObj = {
        driverName: currentUser?.name || 'ALEX VANCE',
        licenseNo: `FIA-F1-W11-${Math.floor(100000 + Math.random() * 900000)}`,
        issueDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        tier: 'FIA SUPER LICENSE GRADE A (HYBRID F1)'
      };
      setPassedCertificate(certObj);
      try {
        localStorage.setItem('velocity_f1_super_license', JSON.stringify(certObj));
      } catch (err) {
        console.error(err);
      }
      setExamOpen(false);
    } else {
      setExamError('Exam Verification Failed! Please answer all 4 telemetry & safety questions correctly to earn your FIA Super License.');
    }
  };

  const sendRadioMessage = (e) => {
    e.preventDefault();
    if (!driverRadioInput.trim()) return;

    const userMsg = {
      sender: `DRIVER (${currentUser?.name || 'YOU'})`,
      text: driverRadioInput,
      time: new Date().toLocaleTimeString(),
      tag: 'COCKPIT'
    };

    setRadioMessages(prev => [...prev, userMsg]);
    const inputVal = driverRadioInput.toLowerCase();
    setDriverRadioInput('');

    setTimeout(() => {
      let replyText = 'Copy that, driver. Data received on pit wall. Keep pushing.';
      if (inputVal.includes('radio') || inputVal.includes('check')) {
        replyText = 'Loud and clear, driver. Signal 5/5 on telemetry telemetry link.';
      } else if (inputVal.includes('mode') || inputVal.includes('power')) {
        replyText = 'Engine Mode 1 (STRAT 1) active. Full 1,025 HP hybrid boost enabled.';
      } else if (inputVal.includes('box') || inputVal.includes('pit')) {
        replyText = 'Box box box! Crew ready in pitlane with wet tire sets.';
      } else if (inputVal.includes('das') || inputVal.includes('steering')) {
        replyText = 'DAS toe adjustment confirmed. Front tire temp is 78°C optimal.';
      }

      setRadioMessages(prev => [
        ...prev,
        {
          sender: 'CHIEF RACE ENGINEER (James V.)',
          text: replyText,
          time: new Date().toLocaleTimeString(),
          tag: 'PIT WALL'
        }
      ]);
    }, 1000);
  };

  return (
    <section id="f1-pinnacle" style={{
      padding: '120px 0',
      backgroundColor: 'transparent',
      position: 'relative',
      overflow: 'hidden',
      borderTop: '1px solid rgba(0, 240, 255, 0.15)',
      borderBottom: '1px solid rgba(245, 183, 0, 0.15)'
    }}>
      {/* Ambient Radial Background Glow */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-5%',
        width: '50%',
        height: '80%',
        background: 'radial-gradient(circle, rgba(0, 240, 255, 0.06) 0%, rgba(245, 183, 0, 0.03) 50%, transparent 70%)',
        filter: 'blur(80px)',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(0, 240, 255, 0.12)', border: '1px solid rgba(0, 240, 255, 0.3)', padding: '6px 18px', borderRadius: '30px', marginBottom: '16px' }}>
            <Trophy size={14} color="#00f0ff" />
            <span style={{ color: '#00f0ff', fontSize: '11px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase' }}>
              PINNACLE MOTORSPORT TIER · FIA SUPER LICENSE REQUIRED
            </span>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(30px, 4.2vw, 50px)',
            fontWeight: 800,
            color: '#fff',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            margin: '0 auto 16px',
            maxWidth: '900px'
          }}>
            MERCEDES-AMG <span style={{ color: '#00f0ff' }}>F1 W11</span> EQ PERFORMANCE
          </h2>

          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
            The most dominant Formula 1 hypercar in motorsport history. Featuring Dual-Axis Steering (DAS), 1,025+ HP hybrid powertrain, and active telemetry pit wall coordination.
          </p>
        </div>

        {/* 2-COLUMN FEATURE HERO DISPLAY */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '40px',
          alignItems: 'center',
          backgroundColor: 'var(--colors-surface-glass)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 240, 255, 0.25)',
          borderRadius: '32px',
          padding: '40px',
          boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 40px rgba(0, 240, 255, 0.1)'
        }}>
          
          {/* Left Column: High-Res User Provided Images Showcase */}
          <div>
            <div style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              height: '380px',
              border: '1px solid rgba(255,255,255,0.15)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
              marginBottom: '16px'
            }}>
              <img 
                src="/f1-w11-wet-1.jpg" 
                alt="Mercedes F1 W11 Wet Track Session" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                backgroundColor: 'var(--glass-chip)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(0, 240, 255, 0.4)',
                padding: '6px 14px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Radio size={14} color="#00f0ff" />
                <span style={{ color: '#fff', fontSize: '11px', fontWeight: 800 }}>WET TRACK TELEMETRY ACTIVE</span>
              </div>

              <div style={{
                position: 'absolute',
                bottom: '16px',
                right: '16px',
                backgroundColor: 'rgba(245, 183, 0, 0.9)',
                color: '#000',
                padding: '6px 14px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 900
              }}>
                $45,000 / SESSION
              </div>
            </div>

            {/* Thumbnail Gallery & Specs strip */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              <div style={{ height: '80px', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.2)' }}>
                <img src="/f1-w11-wet-2.jpg" alt="F1 W11 Cornering" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', padding: '10px', textAlign: 'center' }}>
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', display: 'block' }}>POWER OUTPUT</span>
                <span style={{ fontSize: '13px', fontWeight: 800, color: '#00f0ff' }}>1,025+ HP</span>
              </div>

              <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', padding: '10px', textAlign: 'center' }}>
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', display: 'block' }}>0–100 KM/H</span>
                <span style={{ fontSize: '13px', fontWeight: 800, color: '#f5b700' }}>1.9 SECONDS</span>
              </div>
            </div>
          </div>

          {/* Right Column: Requirements, Certificate Status & Pit Crew Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f5b700', fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
                <Award size={16} /> SPECIALIST CHIEF: JAMES V. (F1 RACE DIRECTOR)
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, color: '#fff', margin: '0 0 12px 0' }}>
                FULL PIT CREW TELEMETRY INCLUDED
              </h3>

              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', lineHeight: 1.6, margin: 0 }}>
                Driving the W11 includes a 12-person Mercedes AMG pit wall crew coordinating live via headset. You must hold an official <strong style={{ color: '#00f0ff' }}>FIA Super License Certificate</strong> to qualify.
              </p>
            </div>

            {/* CERTIFICATE STATUS BADGE */}
            {passedCertificate ? (
              <div style={{
                backgroundColor: 'rgba(0, 240, 255, 0.08)',
                border: '1px solid #00f0ff',
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#00f0ff', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase' }}>
                    <CheckCircle2 size={16} /> FIA SUPER LICENSE EARNED
                  </div>
                  <div style={{ color: '#fff', fontSize: '15px', fontWeight: 800, marginTop: '4px' }}>
                    {passedCertificate.driverName}
                  </div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>
                    License ID: <span style={{ color: '#f5b700' }}>{passedCertificate.licenseNo}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <button
                    onClick={() => onOpenUnifiedBooking && onOpenUnifiedBooking({ car: 'Mercedes-AMG F1 W11 EQ Performance', assistant: 'James V. (F1 Chief Engineer)' })}
                    className="btn-gold-accent"
                    style={{ fontSize: '12px', padding: '10px 18px' }}
                  >
                    BOOK F1 W11 ($45,000)
                  </button>

                  <button
                    onClick={() => setRadioSimOpen(true)}
                    style={{
                      backgroundColor: 'rgba(0, 240, 255, 0.15)',
                      border: '1px solid #00f0ff',
                      color: '#00f0ff',
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      fontSize: '11px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    <Radio size={12} /> OPEN PIT RADIO SIMULATOR
                  </button>
                </div>
              </div>
            ) : (
              <div style={{
                backgroundColor: 'rgba(255, 50, 50, 0.08)',
                border: '1px dashed rgba(255, 50, 50, 0.4)',
                borderRadius: '16px',
                padding: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ff4d4d', fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '6px' }}>
                  <Lock size={16} /> DRIVER UNQUALIFIED — SUPER LICENSE EXAM MANDATORY
                </div>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', lineHeight: 1.5, margin: '0 0 16px 0' }}>
                  You must pass the 4-question FIA F1 Telemetry Exam to unlock driving privileges for the F1 W11.
                </p>

                <button
                  onClick={() => setExamOpen(true)}
                  className="btn-gold-accent"
                  style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '12px' }}
                >
                  TAKE FIA F1 SUPER LICENSE EXAM <ChevronRight size={16} />
                </button>
              </div>
            )}

            {/* PIT CREW AUDIO SIMULATION QUICK LAUNCH */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'rgba(255,255,255,0.03)', padding: '14px 18px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src="/james_f1_specialist.jpg" alt="James V." style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <div style={{ color: '#fff', fontSize: '12px', fontWeight: 800 }}>James V. (F1 Chief Specialist)</div>
                  <div style={{ color: '#00f0ff', fontSize: '11px' }}>Mercedes Pit Wall Telemetry Lead</div>
                </div>
              </div>

              <button
                onClick={() => setRadioSimOpen(true)}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Radio size={14} color="#00f0ff" /> PIT RADIO TEST
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* 1. FIA SUPER LICENSE EXAM MODAL */}
      {examOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'var(--glass-overlay)',
          backdropFilter: 'blur(24px)',
          zIndex: 99999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          overflowY: 'auto'
        }}>
          <div className="glass-card custom-scrollbar" data-lenis-prevent="true" style={{
            backgroundColor: 'var(--glass-panel)',
            border: '1px solid rgba(0, 240, 255, 0.4)',
            borderRadius: '24px',
            maxWidth: '720px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '36px',
            position: 'relative',
            boxShadow: '0 30px 80px rgba(0,240,255,0.2)'
          }}>
            <button
              onClick={() => setExamOpen(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: 'none',
                color: '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '8px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(0, 240, 255, 0.12)', border: '1px solid rgba(0, 240, 255, 0.3)', padding: '4px 12px', borderRadius: '16px' }}>
                  <Award size={14} color="#00f0ff" />
                  <span style={{ color: '#00f0ff', fontSize: '11px', fontWeight: 800 }}>FIA OFFICIAL CERTIFICATION EXAM</span>
                </div>

                {/* DEMO INSTANT AUTO-PASS BUTTON */}
                <button
                  type="button"
                  onClick={() => {
                    const certObj = {
                      driverName: currentUser?.name || 'ALEX VANCE',
                      licenseNo: `FIA-F1-W11-${Math.floor(100000 + Math.random() * 900000)}`,
                      issueDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                      tier: 'FIA SUPER LICENSE GRADE A (HYBRID F1)'
                    };
                    setPassedCertificate(certObj);
                    try {
                      localStorage.setItem('velocity_f1_super_license', JSON.stringify(certObj));
                    } catch (err) {
                      console.error(err);
                    }
                    setExamOpen(false);
                  }}
                  style={{
                    backgroundColor: 'rgba(245, 183, 0, 0.18)',
                    border: '1px solid #f5b700',
                    color: '#f5b700',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  ⚡ INSTANT DEMO AUTO-PASS
                </button>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 800, color: '#fff', margin: 0 }}>
                FIA F1 SUPER LICENSE TELEMETRY TEST
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '12px', marginTop: '6px' }}>
                Answer all 4 telemetry questions or click <strong style={{ color: '#f5b700' }}>⚡ INSTANT DEMO AUTO-PASS</strong> to earn your official FIA Grade A F1 Driver Certificate.
              </p>
            </div>

            {examError && (
              <div style={{ backgroundColor: 'rgba(255,50,50,0.1)', border: '1px solid rgba(255,50,50,0.4)', color: '#ff4d4d', padding: '14px', borderRadius: '12px', fontSize: '12px', marginBottom: '20px' }}>
                <AlertTriangle size={16} style={{ display: 'inline-block', marginRight: '6px', verticalAlign: 'middle' }} />
                {examError}
              </div>
            )}

            <form onSubmit={handleExamSubmit}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '28px' }}>
                {F1_EXAM_QUESTIONS.map((q) => (
                  <div key={q.id} style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '14px', padding: '18px' }}>
                    <div style={{ color: '#fff', fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>
                      Question {q.id}: {q.question}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {q.options.map((opt) => (
                        <label key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.8)', fontSize: '12px', cursor: 'pointer' }}>
                          <input 
                            type="radio" 
                            name={`exam_${q.id}`} 
                            value={opt.key}
                            checked={examAnswers[q.id] === opt.key}
                            onChange={(e) => setExamAnswers({ ...examAnswers, [q.id]: e.target.value })}
                          />
                          {opt.text}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="btn-gold-accent"
                style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '13px' }}
              >
                SUBMIT EXAM & GENERATE FIA CERTIFICATE <CheckCircle2 size={18} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. PIT CREW LIVE RADIO SIMULATION MODAL */}
      {radioSimOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'var(--glass-overlay)',
          backdropFilter: 'blur(20px)',
          zIndex: 99999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="glass-card custom-scrollbar" data-lenis-prevent="true" style={{
            backgroundColor: 'var(--glass-panel)',
            border: '1px solid rgba(0, 240, 255, 0.4)',
            borderRadius: '24px',
            maxWidth: '680px',
            width: '100%',
            maxHeight: '88vh',
            padding: '28px',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 30px 80px rgba(0,240,255,0.3)'
          }}>
            <button
              onClick={() => setRadioSimOpen(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: 'none',
                color: '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(0,240,255,0.15)', border: '2px solid #00f0ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Radio size={24} color="#00f0ff" />
              </div>
              <div>
                <h3 style={{ color: '#fff', fontSize: '18px', fontWeight: 800, margin: 0, fontFamily: 'var(--font-display)' }}>
                  MERCEDES AMG F1 W11 LIVE PIT WALL RADIO
                </h3>
                <p style={{ color: '#00f0ff', fontSize: '12px', margin: 0, fontWeight: 600 }}>
                  Active Crew Link · Chief Engineer James V. & Telemetry Crew
                </p>
              </div>
            </div>

            {/* Radio Message History Box */}
            <div style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              marginBottom: '20px',
              minHeight: '260px'
            }} className="custom-scrollbar">
              {radioMessages.map((msg, index) => (
                <div key={index} style={{
                  backgroundColor: msg.sender.includes('DRIVER') ? 'rgba(245, 183, 0, 0.1)' : 'rgba(0, 240, 255, 0.08)',
                  border: msg.sender.includes('DRIVER') ? '1px solid rgba(245, 183, 0, 0.3)' : '1px solid rgba(0, 240, 255, 0.2)',
                  borderRadius: '12px',
                  padding: '12px 14px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 800, color: msg.sender.includes('DRIVER') ? '#f5b700' : '#00f0ff' }}>
                      {msg.sender}
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>{msg.time}</span>
                  </div>
                  <div style={{ color: '#fff', fontSize: '12px', lineHeight: 1.4 }}>
                    "{msg.text}"
                  </div>
                </div>
              ))}
            </div>

            {/* Radio Transmission Input */}
            <form onSubmit={sendRadioMessage} style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={driverRadioInput}
                onChange={(e) => setDriverRadioInput(e.target.value)}
                placeholder="Type radio command (e.g. 'Radio check', 'Requesting engine mode', 'Box this lap')..."
                style={{
                  flex: 1,
                  padding: '14px 16px',
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(0, 240, 255, 0.3)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                className="btn-gold-accent"
                style={{ padding: '14px 20px', fontSize: '12px' }}
              >
                TRANSMIT RADIO <Volume2 size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
