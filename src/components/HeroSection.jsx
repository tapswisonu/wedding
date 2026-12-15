import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { COUPLE } from '../data/weddingData';
import { getGuestDisplayName } from '../utils/guestUtils';
import { CinematicPetalsAndSparks } from './AnimatedDecorations';
import { CornerFloralLantern, TornPaperEdge } from './OrnamentalMotifs';

/**
 * Animated flying white dove using `/assets/dove-sprite.webp`.
 * Every dove naturally faces right and glides smoothly toward the right.
 */
function SpriteWhiteDove({ className = '', delay = 0, sizeClass = 'w-10 sm:w-14 aspect-[1/2]' }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={
        prefersReducedMotion
          ? { opacity: 0.92 }
          : {
              opacity: [0, 0.95, 0.95],
              y: [0, -8, 2, -5, 0],
              x: [0, 16, 6, 22, 0],
            }
      }
      transition={{
        opacity: { duration: 1.2, delay },
        y: { duration: 5.5, delay, repeat: Infinity, ease: 'easeInOut' },
        x: { duration: 7.5, delay, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={`pointer-events-none select-none will-change-transform ${className}`}
      aria-hidden="true"
    >
      <div
        className={`dove-sprite-flap ${sizeClass} drop-shadow-[0_4px_10px_rgba(113,31,44,0.14)]`}
      />
    </motion.div>
  );
}

/**
 * Refined animated Couple Name stack sized to sit cleanly in the upper sunrise sky above the mandap arch.
 */
function AnimatedCoupleNames() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="my-1 flex flex-col items-center">
      <motion.h1
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, letterSpacing: '0.06em', filter: 'blur(4px)' }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, letterSpacing: '0.01em', filter: 'blur(0px)' }}
        transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif font-semibold text-2xl sm:text-4xl lg:text-[44px] text-[#7A2332] leading-tight drop-shadow-[0_2px_12px_rgba(255,248,240,0.95)]"
      >
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, -2.5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-block"
        >
          {COUPLE.groomFull}
        </motion.span>
      </motion.h1>

      <motion.span
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="my-0.5 font-serif text-base sm:text-xl text-[#9B7340] leading-none"
      >
        &amp;
      </motion.span>

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, letterSpacing: '0.06em', filter: 'blur(4px)' }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, letterSpacing: '0.01em', filter: 'blur(0px)' }}
        transition={{ duration: 0.95, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif font-semibold text-2xl sm:text-4xl lg:text-[44px] text-[#7A2332] leading-tight drop-shadow-[0_2px_12px_rgba(255,248,240,0.95)]"
      >
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, -2.5, 0] }}
          transition={{ duration: 5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-block"
        >
          {COUPLE.brideFull}
        </motion.span>
      </motion.div>
    </div>
  );
}

export default function HeroSection({ guestName = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const displayName = getGuestDisplayName(guestName);
  const invitedText = guestName
    ? `Dear ${displayName} ❤️ • ${displayName}, You Are Cordially Invited!`
    : 'Dear Guest ❤️ • You Are Cordially Invited!';

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-[#FDF2E6] text-[#55402E]"
    >
      {/* Real Shubh Aarambh Sunrise Mandap Background (`/assets/hero-bg.webp`) with subtle Ken Burns glide */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <motion.img
          src="/assets/hero-bg.webp"
          alt="सूर्योदय झील और पुष्प मंडप विवाह पृष्ठभूमि"
          loading="eager"
          decoding="async"
          initial={prefersReducedMotion ? undefined : { scale: 1.06 }}
          animate={prefersReducedMotion ? undefined : { scale: 1 }}
          transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-[50%_75%] sm:object-bottom will-change-transform"
        />
        <div className="absolute inset-x-0 top-0 h-[48%] bg-gradient-to-b from-[#FFF8F0]/65 via-[#FDF0E3]/30 to-transparent" />
      </div>

      {/* Warm Golden Sky Shimmer Sparks */}
      <CinematicPetalsAndSparks petalCount={0} sparkCount={10} />

      {/* Top Corner Floral Garlands & Swaying Lanterns */}
      <CornerFloralLantern side="left" className="absolute top-0 left-0 z-20" />
      <CornerFloralLantern side="right" className="absolute top-0 right-0 z-20" />

      {/* Flying White Doves — all facing right and gliding cleanly in open sky */}
      <SpriteWhiteDove className="hidden sm:block absolute top-12 left-[22%] z-20" delay={0.1} sizeClass="w-12 sm:w-14 lg:w-16 aspect-[1/2]" />
      <SpriteWhiteDove className="hidden xs:block sm:block absolute top-2 left-[37%] sm:left-[41%] z-20" delay={0.5} sizeClass="w-10 sm:w-14 aspect-[1/2]" />
      <SpriteWhiteDove className="hidden sm:block absolute top-10 right-[22%] z-20" delay={0.35} sizeClass="w-12 sm:w-14 lg:w-16 aspect-[1/2]" />
      <SpriteWhiteDove className="hidden sm:block absolute top-20 right-[14%] z-20" delay={0.8} sizeClass="w-10 sm:w-13 aspect-[1/2]" />

      {/* Upper-Center Header Stack Positioned Cleanly Above the Floral Mandap Arch */}
      <div className="relative z-20 max-w-3xl mx-auto px-4 pt-16 sm:pt-7 text-center flex flex-col items-center">
        <motion.img
          src="/assets/ganesha-emblem.webp"
          alt="श्री गणेशाय नमः"
          loading="eager"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="w-8 sm:w-11 h-auto mb-1.5 drop-shadow-sm"
        />

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mb-1.5 px-3.5 py-1 rounded-full bg-[#FFF8F0]/82 backdrop-blur-xs border border-[#C5A46D]/50 font-serif text-[11px] sm:text-xs text-[#711F2C] shadow-xs max-w-[90vw] sm:max-w-full truncate"
        >
          {invitedText}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="font-serif text-[10px] sm:text-xs tracking-[0.2em] text-[#55402E]/90"
        >
          पावन शुभ विवाह निमंत्रण
        </motion.p>

        <AnimatedCoupleNames />
      </div>

      {/* Bottom Torn Paper Transition & Scroll Prompt */}
      <div className="relative z-20 w-full flex flex-col items-center mt-auto">
        <motion.a
          href="#invitation"
          animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-1.5 px-4 py-1.5 rounded-full bg-[#FDF8F4]/85 backdrop-blur-sm border border-[#C5A46D]/35 font-serif text-[11px] tracking-[0.28em] uppercase text-[#55402E] hover:text-[#711F2C] transition-colors shadow-sm"
        >
          SCROLL
        </motion.a>
        <TornPaperEdge fill="#FDF7F3" />
      </div>
    </section>
  );
}
