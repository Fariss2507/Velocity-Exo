'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Gauge, Wind } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 232;
const FRAME_W = 1280;
const FRAME_H = 720;
const WINDOW = 16; // decoded frames kept ready on each side of the current one
const KEY_STEP = 12; // every 12th frame stays decoded, as a fallback for fast flicks
const MAX_DECODES = 6;
const MAX_FETCHES = 6;

const frameUrl = (n) => `/porsche-frames/${String(n + 1).padStart(3, '0')}.webp`;

// Plays the image sequence on a canvas. Everything lives in plain variables, never in React state,
// so scrolling causes no re-renders. Images are decoded off the main thread before they are needed.
function createSequence(canvas, step) {
  const ctx = canvas.getContext('2d');
  const count = Math.ceil(FRAME_COUNT / step);
  const blobs = new Array(count);
  const bitmaps = new Array(count);
  const decoding = new Set();
  const abort = new AbortController();
  let target = 0;
  let drawn = -1;
  let disposed = false;

  const isWanted = (i) => i % KEY_STEP === 0 || Math.abs(i - target) <= WINDOW;

  const draw = () => {
    let best = -1;
    for (let d = 0; d < count && best < 0; d++) {
      if (bitmaps[target - d]) best = target - d;
      else if (bitmaps[target + d]) best = target + d;
    }
    if (best < 0 || best === drawn) return;
    ctx.drawImage(bitmaps[best], 0, 0, FRAME_W, FRAME_H);
    drawn = best;
  };

  const decode = async (i) => {
    decoding.add(i);
    try {
      const bitmap = await createImageBitmap(blobs[i]);
      if (disposed || !isWanted(i)) bitmap.close();
      else {
        bitmaps[i] = bitmap;
        draw();
      }
    } catch {
      blobs[i] = undefined; // unreadable frame: the nearest one is shown instead
    }
    decoding.delete(i);
    pump();
  };

  const pump = () => {
    if (disposed) return;
    const tryDecode = (i) => {
      if (blobs[i] && !bitmaps[i] && !decoding.has(i) && decoding.size < MAX_DECODES) decode(i);
    };
    for (let d = 0; d <= WINDOW; d++) {
      tryDecode(target + d);
      tryDecode(target - d);
    }
    for (let i = 0; i < count; i += KEY_STEP) tryDecode(i);
  };

  // Download coarse to fine, so the whole animation is scrubbable early and then sharpens up
  const queue = [];
  const queued = new Set();
  for (const gap of [KEY_STEP, 4, 2, 1]) {
    for (let i = 0; i < count; i += gap) {
      if (!queued.has(i)) {
        queued.add(i);
        queue.push(i);
      }
    }
  }
  const fetchNext = async () => {
    while (queue.length && !disposed) {
      const i = queue.shift();
      try {
        const res = await fetch(frameUrl(i * step), { signal: abort.signal });
        if (res.ok) {
          blobs[i] = await res.blob();
          pump();
        }
      } catch {
        // aborted or offline: skip this frame
      }
    }
  };
  for (let n = 0; n < MAX_FETCHES; n++) fetchNext();

  return {
    seek(progress) {
      const next = Math.round(progress * (count - 1));
      if (next === target) return;
      target = next;
      for (let i = 0; i < count; i++) {
        if (bitmaps[i] && !isWanted(i)) {
          bitmaps[i].close();
          bitmaps[i] = undefined;
        }
      }
      draw();
      pump();
    },
    destroy() {
      disposed = true;
      abort.abort();
      bitmaps.forEach((b) => b?.close());
      bitmaps.length = 0;
    }
  };
}

export default function PorscheScrollHero() {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const frameCanvasRef = useRef(null);
  const shadeRef = useRef(null);
  const textRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const snowCanvasRef = useRef(null);

  useEffect(() => {
    // Phones load every second frame: half the download, same motion
    const sequence = createSequence(frameCanvasRef.current, window.innerWidth < 768 ? 2 : 1);

    // Snow overlay, drawn only while the hero is on screen
    const canvas = snowCanvasRef.current;
    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = Array.from({ length: 40 }, () => ({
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
    };
    const snowObserver = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(renderSnow);
      if (entry.isIntersecting) gsap.ticker.add(renderSnow);
    });
    snowObserver.observe(containerRef.current);

    const gsapContext = gsap.context(() => {
      const playhead = { progress: 0 };
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=250%',
            pin: stageRef.current,
            anticipatePin: 1,
            scrub: 0.4,
            invalidateOnRefresh: true
          }
        })
        .to(playhead, { progress: 1, duration: 1, onUpdate: () => sequence.seek(playhead.progress) }, 0)
        .to(scrollIndicatorRef.current, { autoAlpha: 0, y: -20, duration: 0.1 }, 0)
        .to(textRef.current, { autoAlpha: 0, y: -80, duration: 0.25 }, 0.12)
        .to(shadeRef.current, { opacity: 0.45, duration: 0.35 }, 0.12);
    });

    return () => {
      gsapContext.revert();
      snowObserver.disconnect();
      gsap.ticker.remove(renderSnow);
      window.removeEventListener('resize', resizeCanvas);
      sequence.destroy();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="porsche-hero"
      style={{
        position: 'relative',
        width: '100%'
      }}
    >
      {/* Pinned stage: GSAP holds this in place while the frames play */}
      <div ref={stageRef} style={{ position: 'relative', width: '100%', height: '100vh', backgroundColor: '#050608', overflow: 'hidden' }}>
      {/* Porsche image sequence, driven by scroll. The first frame shows while the rest load. */}
      <canvas
        ref={frameCanvasRef}
        width={FRAME_W}
        height={FRAME_H}
        role="img"
        aria-label="White Porsche 911 GT3 RS driving towards the camera on a snowy mountain road"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          background: `url(${frameUrl(0)}) center / cover no-repeat`,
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
        ref={shadeRef}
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
                fontSize: 'clamp(34px, 5vw, 62px)',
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
                fontSize: 'clamp(13px, 1.5vw, 15px)',
                lineHeight: 1.6,
                fontWeight: 400,
                maxWidth: '600px',
                margin: '0 0 24px 0'
              }}
            >
              518 HP Naturally Aspirated 4.0L Boxer-6 with Active DRS Drag Reduction. Experience high-downforce precision engineering on global race tracks.
            </p>

            {/* Quick Specs Badges Container */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <div style={{
                backgroundColor: 'var(--glass-chip)',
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
                  <span style={{ fontSize: '13px', fontWeight: 800, color: '#fff' }}>518 HP @ 9,000 RPM</span>
                </div>
              </div>

              <div style={{
                backgroundColor: 'var(--glass-chip)',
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
                  <span style={{ fontSize: '13px', fontWeight: 800, color: '#00f0ff' }}>860 KG @ 285 KM/H</span>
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
      </div>
    </section>
  );
}
