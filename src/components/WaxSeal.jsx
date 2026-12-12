import React from 'react';
import { motion } from 'framer-motion';

/**
 * Interactive hitbox + animated press/glow effect aligned directly over
 * the Lord Ganesha crimson wax seal in `/assets/envelope-cover.webp`.
 */
export default function WaxSeal({ onClick, stage = 'idle', disabled = false }) {
  const isPressed = stage === 'pressing';
  const isOpened = stage === 'opening' || stage === 'sliding' || stage === 'entering';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Tap Lord Ganesha wax seal to open wedding invitation"
      initial={false}
      animate={
        isPressed
          ? { scale: 0.9, y: 2, opacity: 1 }
          : isOpened
            ? { scale: 0.82, y: -16, opacity: 0 }
            : { scale: 1, y: 0, opacity: 1 }
      }
      whileHover={!disabled ? { scale: 1.05 } : undefined}
      whileTap={!disabled ? { scale: 0.91 } : undefined}
      transition={{ duration: isOpened ? 0.55 : 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] cursor-pointer disabled:cursor-default select-none"
    >
      {/* Pulsing champagne gold ring inviting the visitor to tap */}
      {stage === 'idle' && (
        <>
          <motion.span
            animate={{ scale: [0.92, 1.18, 0.92], opacity: [0.25, 0.65, 0.25] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#C5A46D]/70 shadow-[0_0_24px_rgba(197,164,109,0.55)]"
            aria-hidden="true"
          />
          <motion.span
            animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2.6, delay: 0.4, repeat: Infinity, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-1 rounded-full border border-[#E7CE9B]/65"
            aria-hidden="true"
          />
        </>
      )}

      {/* When pressed/opening, show tactile crimson-gold press highlight */}
      {isPressed && (
        <span
          className="pointer-events-none absolute inset-2 rounded-full bg-[#711F2C]/25 ring-2 ring-[#E7CE9B]/80"
          aria-hidden="true"
        />
      )}
    </motion.button>
  );
}
