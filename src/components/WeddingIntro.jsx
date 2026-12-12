import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Envelope from './Envelope';

/**
 * Full-screen opening wedding invitation experience.
 * Displays `/assets/envelope-cover.webp` centered with enlarged blurred versions on both sides on desktop,
 * subtle floating golden dust particles, and the complete Ganesh wax seal opening animation.
 */
export default function WeddingIntro({ onComplete }) {
  const [stage, setStage] = useState('idle'); // idle -> pressing -> opening -> sliding -> entering
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  const handleSealClick = () => {
    if (stage !== 'idle') return;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(528, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(792, ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.66);
      }
    } catch {
      // Ignore audio restrictions
    }

    setStage('pressing');

    timersRef.current.push(
      setTimeout(() => setStage('opening'), 280),
      setTimeout(() => setStage('sliding'), 1050),
      setTimeout(() => setStage('entering'), 2500),
      setTimeout(() => {
        onComplete?.();
      }, 3250)
    );
  };

  const goldenDust = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    left: `${4 + ((i * 11) % 92)}%`,
    top: `${6 + ((i * 17) % 86)}%`,
    size: 3 + (i % 3) * 2,
    duration: 5 + (i % 4) * 1.4,
    delay: (i * 0.35) % 3,
  }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={
        stage === 'entering'
          ? { opacity: 0, scale: 1.05 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen w-full bg-[#F8F3E9] text-[#55402E] flex items-center justify-center overflow-hidden px-3 py-4 sm:px-6 sm:py-6"
    >
      {/* Desktop Blurred & Enlarged Flanking Mirror Panels using the actual envelope artwork */}
      <div
        className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-[38%] overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/assets/envelope-cover.webp"
          alt=""
          className="w-full h-full object-cover scale-125 blur-[16px] opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F3E9]/25 via-transparent to-[#2D1E12]/12" />
      </div>

      <div
        className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-[38%] overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/assets/envelope-cover.webp"
          alt=""
          className="w-full h-full object-cover scale-125 blur-[16px] opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#F8F3E9]/25 via-transparent to-[#2D1E12]/12" />
      </div>

      {/* Subtle Floating Golden Particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-20" aria-hidden="true">
        {goldenDust.map((p) => (
          <motion.span
            key={p.id}
            animate={{
              y: [0, -28, 0],
              x: [0, p.id % 2 === 0 ? 10 : -10, 0],
              opacity: [0.2, 0.65, 0.2],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            className="absolute rounded-full bg-[#C5A46D] shadow-[0_0_8px_rgba(197,164,109,0.75)]"
          />
        ))}
      </div>

      {/* Central Vertical Invitation Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full flex flex-col items-center justify-center"
      >
        <Envelope stage={stage} onSealClick={handleSealClick} />
      </motion.div>
    </motion.div>
  );
}
