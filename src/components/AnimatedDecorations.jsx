import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Ornate glowing brass Diya with realistic multi-layered flickering flame and pulsing aura.
 */
export function AnimatedDiya({ className = '', size = 'md', delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const dimensions =
    size === 'lg' ? 'w-16 h-16 sm:w-20 sm:h-20' : size === 'sm' ? 'w-10 h-10' : 'w-12 h-12 sm:w-14 sm:h-14';

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${dimensions} ${className}`} aria-hidden="true">
      {/* Pulsing warm candle halo */}
      <motion.div
        animate={
          prefersReducedMotion
            ? { opacity: 0.45 }
            : {
                scale: [0.92, 1.18, 0.96, 1.12, 0.92],
                opacity: [0.35, 0.65, 0.42, 0.6, 0.35],
              }
        }
        transition={{
          duration: 2.6,
          delay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-2 w-12 h-12 rounded-full bg-[radial-gradient(circle,rgba(255,204,92,0.85)_0%,rgba(232,140,36,0.35)_45%,transparent_75%)] blur-sm pointer-events-none"
      />

      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full relative z-10 overflow-visible">
        {/* Outer flickering amber flame */}
        <motion.path
          d="M40 8 C46 18 50 26 46 34 C44 37 36 37 34 34 C30 26 34 18 40 8 Z"
          fill="url(#diyaOuterFlame)"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scaleX: [1, 0.92, 1.07, 0.95, 1],
                  scaleY: [1, 1.08, 0.94, 1.05, 1],
                  rotate: [-2, 3, -3, 2, -2],
                }
          }
          style={{ transformOrigin: '40px 35px' }}
          transition={{
            duration: 1.9,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        {/* Inner bright core flame */}
        <motion.path
          d="M40 16 C43.5 22 45 28 43 33 C42 35 38 35 37 33 C35 28 36.5 22 40 16 Z"
          fill="#FFF7D1"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scaleY: [1, 1.12, 0.92, 1.06, 1],
                  opacity: [0.9, 1, 0.82, 0.98, 0.9],
                }
          }
          style={{ transformOrigin: '40px 34px' }}
          transition={{
            duration: 1.4,
            delay: delay + 0.15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Brass Diya Bowl */}
        <path
          d="M14 40 C16 54 27 61 40 61 C53 61 64 54 66 40 C58 43 49 44 40 44 C31 44 22 43 14 40 Z"
          fill="url(#diyaBrass)"
          stroke="#F7DF9C"
          strokeWidth="1.2"
        />
        {/* Diya Lip / Rim */}
        <ellipse cx="40" cy="40" rx="26" ry="5.5" fill="#7B222D" stroke="#E7C983" strokeWidth="1.2" />
        {/* Oil shimmer */}
        <ellipse cx="40" cy="40.5" rx="18" ry="3" fill="#C97C1A" fillOpacity="0.65" />
        {/* Carved Pedestal */}
        <path d="M31 60 L27 68 H53 L49 60 Z" fill="url(#diyaBrass)" stroke="#E7C983" strokeWidth="1" />
        <rect x="23" y="68" width="34" height="4" rx="2" fill="#9B7835" stroke="#F7DF9C" strokeWidth="0.8" />

        <defs>
          <linearGradient id="diyaOuterFlame" x1="40" y1="8" x2="40" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF2A6" />
            <stop offset="45%" stopColor="#FFB636" />
            <stop offset="100%" stopColor="#E65C1C" />
          </linearGradient>
          <linearGradient id="diyaBrass" x1="14" y1="40" x2="66" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0D07E" />
            <stop offset="50%" stopColor="#C5963B" />
            <stop offset="100%" stopColor="#8A611C" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Swaying Indian marigold, mogra jasmine, and dusty rose floral toran garland.
 */
export function SwayingFloralToran({ className = '' }) {
  const strands = Array.from({ length: 13 }).map((_, i) => ({
    id: i,
    height: i % 2 === 0 ? 52 : 36,
    delay: i * 0.14,
  }));

  return (
    <div
      className={`pointer-events-none select-none w-full overflow-hidden flex justify-center ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-start justify-between w-full max-w-6xl px-2 sm:px-6">
        {strands.map((strand) => (
          <motion.div
            key={strand.id}
            animate={{ rotate: [-2.2, 2.2, -2.2], y: [0, 2, 0] }}
            transition={{
              duration: 4.5 + (strand.id % 3) * 0.6,
              delay: strand.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: 'top center' }}
            className="flex flex-col items-center"
          >
            {/* Mango leaf / gold cap */}
            <span className="w-2.5 h-3 rounded-b-full bg-[#4D6B44] border border-[#C5A059]/60" />
            {/* Jasmine buds */}
            <span className="w-1.5 h-2 rounded-full bg-[#FDFBF7] shadow-sm my-0.5" />
            {/* Marigold bloom */}
            <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-br from-[#F7B733] to-[#D97706] border border-[#FCE38A]/70 shadow-sm" />
            <span className="w-1.5 h-2 rounded-full bg-[#FDFBF7] my-0.5" />
            {strand.height > 40 && (
              <>
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-br from-[#E2959B] to-[#9E424B] border border-[#F8D7DA]/60 shadow-sm" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#E7C983] mt-0.5" />
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#B45309] mt-0.5 shadow" />
              </>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/**
 * Auspicious Shubh / Labh traditional gold-foil medallion badge.
 */
export function ShubhLabhMedallion({ wordDevanagari, wordEnglish, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      animate={{ y: [0, -5, 0] }}
      transition={{
        y: { duration: 4.2, delay, repeat: Infinity, ease: 'easeInOut' },
        opacity: { duration: 0.7 },
        scale: { duration: 0.7 },
      }}
      className="relative inline-flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#5E1924] via-[#7A2230] to-[#431018] border-2 border-[#E7C983] shadow-[0_14px_34px_rgba(94,25,36,0.28)]"
    >
      <span
        className="pointer-events-none absolute inset-1.5 rounded-full border border-[#E7C983]/45 border-dashed"
        aria-hidden="true"
      />
      <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#F7DF9C] leading-none">
        {wordDevanagari}
      </span>
      <span className="mt-1 font-display text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-[#F3EBE1]/90">
        {wordEnglish}
      </span>
    </motion.div>
  );
}

/**
 * Rich cinematic layer of drifting marigold & rose petals + golden stardust sparks (like a live wedding film).
 */
export function CinematicPetalsAndSparks({ petalCount = 14, sparkCount = 16 }) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  const petals = Array.from({ length: petalCount }).map((_, i) => ({
    id: `p-${i}`,
    left: `${(i * 7.3 + 4) % 94}%`,
    delay: (i * 0.75) % 6,
    duration: 9 + (i % 5) * 2.2,
    size: 11 + (i % 4) * 4,
    drift: i % 2 === 0 ? 36 : -36,
    isMarigold: i % 3 === 0,
  }));

  const sparks = Array.from({ length: sparkCount }).map((_, i) => ({
    id: `s-${i}`,
    left: `${(i * 6.4 + 3) % 95}%`,
    bottom: `${(i * 11) % 70}%`,
    delay: (i * 0.45) % 4,
    duration: 4.5 + (i % 4) * 1.3,
    size: 3 + (i % 3) * 2,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Floating Marigold & Dusty Rose Petals */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: '-8%', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0%', '115%'],
            x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.4],
            opacity: [0, 0.72, 0.68, 0],
            rotate: [0, 140, 270, 380],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: petal.left, width: petal.size, height: petal.size }}
          className="absolute -top-6"
        >
          {petal.isMarigold ? (
            <svg viewBox="0 0 24 24" className="w-full h-full text-[#F5B041]/80" fill="currentColor">
              <circle cx="12" cy="12" r="7" />
              <circle cx="12" cy="6" r="3.5" />
              <circle cx="17" cy="12" r="3.5" />
              <circle cx="12" cy="18" r="3.5" />
              <circle cx="7" cy="12" r="3.5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-full h-full text-[#E8B4B8]/80" fill="currentColor">
              <path d="M12 2 C18 6 20 14 12 22 C4 14 6 6 12 2 Z" />
            </svg>
          )}
        </motion.div>
      ))}

      {/* Rising Warm Diya Golden Bokeh Sparks */}
      {sparks.map((spark) => (
        <motion.span
          key={spark.id}
          initial={{ y: 0, opacity: 0, scale: 0.6 }}
          animate={{
            y: [-10, -140],
            x: [0, spark.id.length % 2 === 0 ? 14 : -14, 0],
            opacity: [0, 0.85, 0],
            scale: [0.6, 1.25, 0.4],
          }}
          transition={{
            duration: spark.duration,
            delay: spark.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          style={{
            left: spark.left,
            bottom: spark.bottom,
            width: spark.size,
            height: spark.size,
          }}
          className="absolute rounded-full bg-[#FFE394] shadow-[0_0_10px_rgba(255,215,112,0.95)]"
        />
      ))}
    </div>
  );
}
