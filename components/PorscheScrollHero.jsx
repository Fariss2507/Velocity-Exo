'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Gauge, Wind } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PorscheScrollHero() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const specsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const snowCanvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Simple, clean GSAP ScrollTrigger to lift text & specs smoothly as user scrolls past hero
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: '+=100%',
        pin: false,
        scrub: 0.8
      }
    });

    tl.to([textRef.current, specsRef.current, scrollIndicatorRef.current], {
      opacity: 0,
      y: -60,
      stagger: 0.04,
      ease: 'power2.out'
    });

    // Snow Canvas Particle Overlay
    const canvas = snowCanvasRef.current;
    let snowFrameId;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      const particlesCount = 40;
      const particles = Array.from({ length: particlesCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.8 + 0.6,
        speedX: Math.random() * 1.0 - 0.5,
        speedY: Math.random() * 1.5 + 0.6,
        opacity: Math.random() * 0.4 + 0.2
      }));

      const renderSnow = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
          ctx.fill();

          p.x += p.speedX;
          p.y += p.speedY;

          if (p.y > canvas.height) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
        });
        snowFrameId = requestAnimationFrame(renderSnow);
      };

      renderSnow();

      return () => {
        cancelAnimationFrame(snowFrameId);
        window.removeEventListener('resize', resizeCanvas);
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="porsche-hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundColor: '#050608',
        overflow: 'hidden'
      }}
    >
      {/* Silky 60FPS Smooth Continuous Video Playback (No Scroll Seeking) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        src="/porsche-new-cut.mp4"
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

      {/* Snow Particle Canvas Overlay */}
      <canvas
        ref={snowCanvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 2,
          pointerEvents: 'none'
        }}
      />

      {/* Dark Ambient Contrast Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to top, rgba(5,6,8,0.92) 0%, rgba(5,6,8,0.2) 50%, rgba(5,6,8,0.6) 100%), linear-gradient(to right, rgba(5,6,8,0.8) 0%, rgba(5,6,8,0) 60%)',
          zIndex: 3,
          pointerEvents: 'none'
        }}
      />

      {/* Hero Typography Overlay Container */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingTop: '130px',
          paddingBottom: '40px',
          boxSizing: 'border-box'
        }}
      >
        <div className="container" />

        {/* Center Main Text */}
        <div className="container">
          <div ref={textRef} style={{ maxWidth: '780px' }}>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(40px, 6vw, 76px)',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.05,
                letterSpacing: '-1px',
                textTransform: 'uppercase',
                margin: '0 0 16px 0'
              }}
            >
              PORSCHE 911 <br />
              <span
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1.5px #ffffff',
                  background: 'linear-gradient(90deg, #ffffff 0%, #f5b700 100%)',
                  WebkitBackgroundClip: 'text'
                }}
              >
                GT3 RS HIGH-AERO
              </span>
            </h1>

            <p
              style={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontSize: 'clamp(14px, 1.8vw, 17px)',
                lineHeight: 1.6,
                fontWeight: 400,
                maxWidth: '600px',
                margin: '0 0 24px 0'
              }}
            >
              518 HP Naturally Aspirated 4.0L Boxer-6 with Active DRS Drag Reduction. Experience high-downforce precision engineering on global race tracks.
            </p>

            {/* Quick Specs Badges Container */}
            <div ref={specsRef} style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <div style={{
                backgroundColor: 'rgba(10, 12, 18, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                padding: '10px 18px',
                borderRadius: '12px',
                backdropFilter: 'blur(16px)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <Gauge size={18} color="#f5b700" />
                <div>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', display: 'block', fontWeight: 600 }}>MAX POWER</span>
                  <span style={{ fontSize: '14px', fontWeight: 800, color: '#fff' }}>518 HP @ 9,000 RPM</span>
                </div>
              </div>

              <div style={{
                backgroundColor: 'rgba(10, 12, 18, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                padding: '10px 18px',
                borderRadius: '12px',
                backdropFilter: 'blur(16px)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <Wind size={18} color="#00f0ff" />
                <div>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', display: 'block', fontWeight: 600 }}>ACTIVE DOWNFORCE</span>
                  <span style={{ fontSize: '14px', fontWeight: 800, color: '#00f0ff' }}>860 KG @ 285 KM/H</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="container">
          <div
            ref={scrollIndicatorRef}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: 'rgba(255, 255, 255, 0.75)',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              textTransform: 'uppercase'
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ArrowDown size={16} color="#f5b700" className="animate-bounce" />
            </div>
            <span>SCROLL DOWN TO EXPLORE SUPERCAR FLEET</span>
          </div>
        </div>
      </div>
    </section>
  );
}
