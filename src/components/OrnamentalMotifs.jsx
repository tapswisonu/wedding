import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Delicate lotus-mandala watermark used softly behind luxury sections.
 */
export function MandalaWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="120" cy="120" r="112" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="90" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="120" cy="120" r="64" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" />
      <circle cx="120" cy="120" r="32" stroke="currentColor" strokeWidth="0.7" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 120 120)`}>
          <path
            d="M120 18 C128 36 128 52 120 64 C112 52 112 36 120 18 Z"
            stroke="currentColor"
            strokeWidth="0.7"
          />
          <path
            d="M120 56 C126 68 126 80 120 88 C114 80 114 68 120 56 Z"
            stroke="currentColor"
            strokeWidth="0.6"
          />
          <circle cx="120" cy="12" r="1.8" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Ornate Indian scalloped floral corner motif for the digital invitation & luxury cards.
 */
export function FloralCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M8 88 V28 C8 16.954 16.954 8 28 8 H88"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M16 80 V30 C16 22.268 22.268 16 30 16 H80"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
      {/* Stylized lotus bloom at corner */}
      <path
        d="M22 22 C28 14 38 14 42 22 C36 28 28 28 22 22 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M22 22 C14 28 14 38 22 42 C28 36 28 28 22 22 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M14 14 C24 14 30 20 30 30 C20 30 14 24 14 14 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="38" cy="12" r="2" fill="currentColor" />
      <circle cx="12" cy="38" r="2" fill="currentColor" />
      <circle cx="54" cy="8" r="1.5" fill="currentColor" fillOpacity="0.7" />
      <circle cx="8" cy="54" r="1.5" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

/**
 * Centered champagne-gold lotus divider used between section headings and content.
 */
export function GoldLotusDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C5A059]/70" />
      <svg viewBox="0 0 48 28" className="w-10 h-6 text-[#C5A059]" fill="none">
        <path
          d="M24 3 C27 9 27 16 24 22 C21 16 21 9 24 3 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <path
          d="M24 22 C17 19 13 13 14 7 C19 9 22 14 24 22 Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M24 22 C31 19 35 13 34 7 C29 9 26 14 24 22 Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M24 22 C15 23 8 20 5 14 C11 14 18 16 24 22 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M24 22 C33 23 40 20 43 14 C37 14 30 16 24 22 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="24" cy="25" r="1.4" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C5A059]/70" />
    </div>
  );
}

/**
 * Reusable section header with eyebrow, serif title, gold divider, and optional subtitle.
 */
export function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="text-center max-w-2xl mx-auto px-4"
    >
      {eyebrow && (
        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className={`font-serif text-xs sm:text-base tracking-[0.12em] mb-2.5 sm:mb-3 ${
            light ? 'text-[#E7C983]' : 'text-[#9B7835]'
          }`}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, delay: 0.14 }}
        className={`font-display text-3xl sm:text-5xl tracking-tight leading-tight ${
          light ? 'text-[#FDFBF7]' : 'text-[#711F2C]'
        }`}
      >
        {title}
      </motion.h2>
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, scaleX: 0.6 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <GoldLotusDivider className="my-4 sm:my-5" />
      </motion.div>
      {subtitle && (
        <p
          className={`text-sm sm:text-base leading-relaxed font-light ${
            light ? 'text-[#F3EBE1]/85' : 'text-[#55402E]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

/**
 * Subtle floating rose petals / golden sparkles overlay for hero or invitation ambience.
 */
export function FloatingFloralParticles({ count = 8 }) {
  const petals = Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: `${8 + ((i * 13) % 84)}%`,
    delay: (i * 0.9) % 5,
    duration: 10 + (i % 5) * 2.5,
    size: 10 + (i % 3) * 4,
    drift: i % 2 === 0 ? 22 : -22,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -30, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0%', '115%'],
            x: [0, petal.drift, -petal.drift / 2, petal.drift / 2],
            opacity: [0, 0.45, 0.45, 0],
            rotate: [0, 120, 260, 360],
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
          <svg viewBox="0 0 24 24" className="w-full h-full text-[#E5B8B7]/70" fill="currentColor">
            <path d="M12 2 C17 6 19 13 12 21 C5 13 7 6 12 2 Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Gold diamond floral divider matching the reference embossed wedding envelope.
 */
export function GoldDiamondDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden="true">
      <span className="h-[1px] w-10 sm:w-14 bg-[#C5A46D]/75" />
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#9B7340]" fill="currentColor">
        <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" />
        <circle cx="12" cy="12" r="2.2" fill="#F4EDE0" />
      </svg>
      <span className="h-[1px] w-10 sm:w-14 bg-[#C5A46D]/75" />
    </div>
  );
}

/**
 * Sculpted cream-ivory embossed rose & leafy botanical corner/side relief for real-card look.
 */
export function CardFloralEmbossing({ variant = 'corners', className = '' }) {
  const showSideRoses = variant === 'full';
  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 w-full h-full ${className}`}
    >
      <defs>
        <filter id="cardEmboss" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="1" dy="1.5" stdDeviation="1" floodColor="#B8A78D" floodOpacity="0.45" />
          <feDropShadow dx="-0.8" dy="-0.8" stdDeviation="0.8" floodColor="#FFFFFF" floodOpacity="0.85" />
        </filter>
        <linearGradient id="cardRoseGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCF8F1" />
          <stop offset="60%" stopColor="#EFE5D5" />
          <stop offset="100%" stopColor="#DFD0B8" />
        </linearGradient>
      </defs>

      {[0, 1].map((side) => (
        <g
          key={side}
          transform={side === 1 ? 'translate(400, 0) scale(-1, 1)' : undefined}
          filter="url(#cardEmboss)"
        >
          {/* Top-left embossed rose & trailing leaf vine */}
          <path d="M16 92 C18 52 34 22 92 16" stroke="#D5C4AA" strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="44" cy="24" rx="9" ry="3.8" transform="rotate(-14 44 24)" fill="url(#cardRoseGrad)" stroke="#C9B89C" strokeWidth="0.7" />
          <ellipse cx="66" cy="18" rx="8" ry="3.4" transform="rotate(-6 66 18)" fill="url(#cardRoseGrad)" stroke="#C9B89C" strokeWidth="0.7" />
          <ellipse cx="22" cy="54" rx="8.5" ry="3.5" transform="rotate(-70 22 54)" fill="url(#cardRoseGrad)" stroke="#C9B89C" strokeWidth="0.7" />
          <g transform="translate(26, 26)">
            <circle r="14" fill="url(#cardRoseGrad)" stroke="#CCBA9E" strokeWidth="0.8" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx={Math.cos((deg * Math.PI) / 180) * 7.5}
                cy={Math.sin((deg * Math.PI) / 180) * 7.5}
                rx="6"
                ry="4"
                transform={`rotate(${deg + 90} ${Math.cos((deg * Math.PI) / 180) * 7.5} ${Math.sin((deg * Math.PI) / 180) * 7.5})`}
                fill="url(#cardRoseGrad)"
                stroke="#C8B69A"
                strokeWidth="0.7"
              />
            ))}
            <circle r="5.5" fill="#F8F2E6" stroke="#C5B397" strokeWidth="0.8" />
          </g>

          {/* Bottom-left embossed rose & trailing leaf vine */}
          <path d="M16 308 C18 348 34 378 92 384" stroke="#D5C4AA" strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="44" cy="376" rx="9" ry="3.8" transform="rotate(14 44 376)" fill="url(#cardRoseGrad)" stroke="#C9B89C" strokeWidth="0.7" />
          <ellipse cx="22" cy="346" rx="8.5" ry="3.5" transform="rotate(70 22 346)" fill="url(#cardRoseGrad)" stroke="#C9B89C" strokeWidth="0.7" />
          <g transform="translate(26, 374)">
            <circle r="13" fill="url(#cardRoseGrad)" stroke="#CCBA9E" strokeWidth="0.8" />
            <circle r="6" fill="#F8F2E6" stroke="#C5B397" strokeWidth="0.8" />
          </g>

          {/* Optional mid-side sculpted rose blossom */}
          {showSideRoses && (
            <g transform="translate(20, 200)">
              <path d="M0 -64 V64" stroke="#D5C4AA" strokeWidth="1.3" />
              <ellipse cx="-6" cy="-32" rx="7" ry="3.2" transform="rotate(-32 -6 -32)" fill="url(#cardRoseGrad)" stroke="#C9B89C" strokeWidth="0.7" />
              <ellipse cx="6" cy="32" rx="7" ry="3.2" transform="rotate(32 6 32)" fill="url(#cardRoseGrad)" stroke="#C9B89C" strokeWidth="0.7" />
              <circle r="15" fill="url(#cardRoseGrad)" stroke="#CCBA9E" strokeWidth="0.8" />
              <circle r="6.5" fill="#F8F2E6" stroke="#C5B397" strokeWidth="0.8" />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

/**
 * Crimson scalloped wax stamp (`/assets/wax-stamp-frame.webp`) with crisp white "S & T" monogram.
 */
export function MonogramWaxStamp({ size = 'md', className = '' }) {
  const dims =
    size === 'lg'
      ? 'w-28 h-28 sm:w-32 sm:h-32'
      : size === 'sm'
        ? 'w-16 h-16 sm:w-20 sm:h-20'
        : 'w-24 h-24 sm:w-28 sm:h-28';

  const textSize =
    size === 'lg'
      ? 'text-2xl sm:text-3xl'
      : size === 'sm'
        ? 'text-sm sm:text-base'
        : 'text-xl sm:text-2xl';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${dims} ${className}`}
      aria-label="S and T Wedding Monogram Stamp"
    >
      <img
        src="/assets/wax-stamp-frame.webp"
        alt=""
        aria-hidden="true"
        className="w-full h-full object-contain drop-shadow-[0_12px_22px_rgba(62,10,16,0.38)]"
      />
      <span
        className={`absolute inset-0 flex items-center justify-center font-serif font-semibold tracking-wider text-[#FFFFFF] drop-shadow-[0_2px_4px_rgba(45,6,11,0.75)] ${textSize}`}
        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
      >
        S<span className="text-[#F8E4B4] mx-0.5 text-[0.8em] italic">&amp;</span>T
      </span>
    </div>
  );
}

/**
 * Royal gold-and-diamond circular portrait frame (`/assets/circle-frame.png`).
 */
export function RoyalCirclePortrait({
  src,
  alt,
  sizeClass = 'w-56 h-56 sm:w-64 sm:h-64',
  objectPosition = 'object-top',
  className = '',
}) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${className}`}>
      {/* Circular cropped photo tucked cleanly inside the inner gold bevel */}
      <div className="absolute inset-[17.5%] rounded-full overflow-hidden bg-[#EFE6D6]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover ${objectPosition} transition-transform duration-700 ease-out group-hover:scale-105`}
        />
      </div>

      {/* Gold & Diamond Royal Circular Frame Overlay */}
      <img
        src="/assets/circle-frame.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="relative z-10 w-full h-full object-contain pointer-events-none drop-shadow-[0_14px_28px_rgba(85,64,46,0.22)]"
      />
    </div>
  );
}

/**
 * Corner floral jasmine & blush-rose garland (`/assets/corner-floral.webp`)
 * with real hanging golden brass lantern (`/assets/lantern.webp`).
 */
export function CornerFloralLantern({ side = 'left', className = '' }) {
  const isRight = side === 'right';
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`pointer-events-none select-none ${isRight ? 'scale-x-[-1]' : ''} ${className}`}
      aria-hidden="true"
    >
      <div className="relative w-24 h-32 sm:w-52 sm:h-60 lg:w-60 lg:h-68">
        {/* Swaying Real Golden Lantern (`/assets/lantern.webp`) */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: [-2.4, 2.4, -2.4] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top center' }}
          className="absolute top-4 sm:top-6 left-7 sm:left-14 w-11 sm:w-20 lg:w-22 z-10 will-change-transform"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { opacity: [0.35, 0.72, 0.35], scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-[radial-gradient(circle,rgba(255,226,154,0.8)_0%,transparent_72%)] blur-sm"
          />
          <img
            src="/assets/lantern.webp"
            alt=""
            className="relative z-10 w-full h-auto drop-shadow-[0_12px_20px_rgba(85,64,46,0.28)]"
          />
        </motion.div>

        {/* Real Corner Jasmine & Blush-Rose Garland (`/assets/corner-floral.webp`) */}
        <img
          src="/assets/corner-floral.webp"
          alt=""
          className="relative z-20 w-full h-auto object-contain drop-shadow-[0_8px_16px_rgba(85,64,46,0.18)]"
        />
      </div>
    </div>
  );
}

/**
 * Torn handmade paper deckle edge transition between sections (matching Screenshots 2 & 5).
 */
export function TornPaperEdge({ fill = '#FDF7F3', flip = false, className = '' }) {
  return (
    <div
      className={`pointer-events-none select-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1200 44" preserveAspectRatio="none" className="w-full h-7 sm:h-10 block">
        <path
          d="M0 44 V18 L24 22 L48 13 L72 24 L96 14 L122 25 L148 12 L176 23 L204 15 L232 26 L260 14 L288 22 L318 11 L348 25 L376 15 L406 23 L436 12 L466 26 L498 14 L528 22 L558 10 L590 24 L620 14 L652 25 L682 13 L714 23 L746 11 L778 24 L808 14 L840 25 L872 13 L904 22 L936 12 L968 25 L1000 14 L1032 23 L1064 11 L1096 24 L1128 15 L1160 22 L1182 14 L1200 20 V44 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

