'use client';

import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, ChevronRight, ShieldCheck, Zap } from 'lucide-react';

export default function CinematicShowcase({ onOpenUnifiedBooking }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="cinematic-showcase" style={{
      position: 'relative',
      width: '100%',
      minHeight: '80vh',
      backgroundColor: 'transparent',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      borderBottom: '1px solid rgba(245, 183, 0, 0.2)'
    }}>
      {/* 4K UHD Ultra-Smooth Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        src="/supercar-promo-uhd.mp4"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: 1
        }}
      />

      {/* Dark Luxury Ambient Overlay (BMW M-Performance Style) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(5,6,8,0.4) 0%, rgba(5,6,8,0.85) 100%), linear-gradient(to top, rgba(5,6,8,0.9) 0%, rgba(5,6,8,0.2) 50%, rgba(5,6,8,0.7) 100%)',
          zIndex: 2,
          pointerEvents: 'none'
        }}
      />

      {/* Content Container */}
      <div className="container" style={{ position: 'relative', zIndex: 3, padding: '100px 24px', textAlign: 'center' }}>
        
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(245, 183, 0, 0.15)', border: '1px solid rgba(245, 183, 0, 0.4)', padding: '8px 20px', borderRadius: '30px', marginBottom: '20px', backdropFilter: 'blur(16px)' }}>
          <Sparkles size={14} color="#f5b700" />
          <span style={{ color: '#f5b700', fontSize: '11px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase' }}>
            BMW M-POWER & SUPERCAR CINEMATIC EXPERIENCE
          </span>
        </div>

        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(30px, 5vw, 56px)',
          fontWeight: 900,
          color: '#ffffff',
          textTransform: 'uppercase',
          letterSpacing: '-1px',
          lineHeight: 1.05,
          margin: '0 auto 20px',
          maxWidth: '950px'
        }}>
          PURE ENGINE SOUND & <span style={{ color: 'transparent', WebkitTextStroke: '1.5px #ffffff', background: 'linear-gradient(90deg, #ffffff 0%, #00f0ff 100%)', WebkitBackgroundClip: 'text' }}>UNBRIDLED VELOCITY</span>
        </h2>

        <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: 'clamp(14px, 1.6vw, 16px)', maxWidth: '700px', margin: '0 auto 36px', lineHeight: 1.6 }}>
          Feel the raw acoustic horsepower and active aerodynamics of world-class hypercars on FIA-sanctioned race tracks.
        </p>

        {/* Action Controls & CTA Strip */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          
          <button
            onClick={() => onOpenUnifiedBooking && onOpenUnifiedBooking()}
            className="btn-gold-accent"
            style={{ padding: '16px 36px', fontSize: '13px', fontWeight: 800 }}
          >
            RESERVE TRACK SESSION NOW <ChevronRight size={18} />
          </button>

          {/* Video Control Buttons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={togglePlay}
              style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.25)',
                color: '#fff',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              title={isPlaying ? 'Pause Video' : 'Play Video'}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: '2px' }} />}
            </button>

            <button
              onClick={toggleMute}
              style={{
                backgroundColor: isMuted ? 'rgba(255,255,255,0.1)' : 'rgba(0, 240, 255, 0.25)',
                backdropFilter: 'blur(16px)',
                border: isMuted ? '1px solid rgba(255,255,255,0.25)' : '1px solid #00f0ff',
                color: isMuted ? '#fff' : '#00f0ff',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
