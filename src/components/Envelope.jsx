import React from 'react';
import { motion } from 'framer-motion';
import InvitationCard from './InvitationCard';
import WaxSeal from './WaxSeal';

function GoldenSparkleBurst({ active }) {
  if (!active) return null;

  const sparks = Array.from({ length: 20 }).map((_, i) => {
    const angle = (i / 20) * Math.PI * 2;
    const distance = 70 + (i % 4) * 32;
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      size: 4 + (i % 3) * 2.5,
      delay: (i % 4) * 0.035,
    };
  });

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-50" aria-hidden="true">
      {sparks.map((s) => (
        <motion.span
          key={s.id}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{ x: s.x, y: s.y, scale: [0, 1.5, 0], opacity: [1, 0.95, 0] }}
          transition={{ duration: 1.05, delay: s.delay, ease: 'easeOut' }}
          style={{ width: s.size, height: s.size }}
          className="absolute rounded-full bg-[#E9C987] shadow-[0_0_14px_rgba(197,164,109,0.98)]"
        />
      ))}
    </div>
  );
}

/**
 * Interactive vertical ivory embossed envelope built directly from `/assets/envelope-cover.webp`,
 * split cleanly into hinged 3D top V-flap + lower pocket so clicking the Ganesha seal physically opens it.
 */
export default function Envelope({ stage, onSealClick }) {
  const isFlapOpen = stage === 'opening' || stage === 'sliding' || stage === 'entering';
  const showSparkles = stage === 'opening' || stage === 'sliding';

  return (
    <div className="relative w-full max-w-[350px] sm:max-w-[400px] mx-auto">
      <div
        className="relative w-full aspect-[9/16] max-h-[84vh] mx-auto"
        style={{ perspective: '1400px' }}
      >
        {/* Envelope Base Container */}
        <div className="relative w-full h-full rounded-[18px] ivory-paper-texture shadow-[0_32px_90px_rgba(68,48,32,0.38)] overflow-visible">
          {/* Inner Envelope Pocket Interior (visible once top flap unfolds) */}
          <div
            className="absolute inset-0 rounded-[18px] ivory-paper-texture border border-[#C5A46D]/45 shadow-inner"
            aria-hidden="true"
          />

          {/* Sliding Inner Invitation Card */}
          <div className="absolute inset-x-0 top-[14%] bottom-[12%] z-20 flex items-center justify-center pointer-events-none">
            <InvitationCard stage={stage} />
          </div>

          {/* Lower Envelope Pocket & Side Wings from `/assets/envelope-cover.webp` */}
          <div
            className="absolute inset-0 z-30 rounded-[18px] overflow-hidden pointer-events-none"
            style={{
              clipPath: 'polygon(0 14%, 50% 45.5%, 100% 14%, 100% 100%, 0 100%)',
            }}
          >
            <img
              src="/assets/envelope-cover.webp"
              alt="शुभ विवाह निमंत्रण लिफ़ाफ़ा"
              className="w-full h-full object-cover select-none"
            />
          </div>

          {/* 3D Hinged Top V-Flap from `/assets/envelope-cover.webp` */}
          <motion.div
            initial={false}
            animate={{ rotateX: isFlapOpen ? -175 : 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              clipPath: 'polygon(0 0, 100% 0, 100% 14.5%, 50% 46%, 0 14.5%)',
            }}
            className={`absolute inset-0 rounded-t-[18px] overflow-hidden pointer-events-none ${
              isFlapOpen ? 'z-10' : 'z-40'
            }`}
          >
            <img
              src="/assets/envelope-cover.webp"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover select-none"
            />
          </motion.div>

          {/* Center Interactive Lord Ganesha Wax Seal Overlay */}
          <div className="absolute left-1/2 top-[45.2%] -translate-x-1/2 -translate-y-1/2 z-50">
            <GoldenSparkleBurst active={showSparkles} />
            <WaxSeal
              stage={stage}
              onClick={onSealClick}
              disabled={stage !== 'idle'}
            />
          </div>
        </div>
      </div>

      {/* Subtle Bottom Hint */}
      <motion.p
        animate={{ opacity: stage === 'idle' ? 0.9 : 0 }}
        className="mt-4 text-center font-serif text-xs sm:text-sm text-[#55402E]"
      >
        Tap to Reveal • श्री गणेश मोहर पर स्पर्श करें
      </motion.p>
    </div>
  );
}
