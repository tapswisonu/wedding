import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PETALS = [
  { id: 1, left: '5%', size: 22, duration: 13, delay: 0, drift: 42, opacity: 0.85, rotateStart: 15, rotateEnd: 310 },
  { id: 2, left: '13%', size: 18, duration: 15.5, delay: 2.2, drift: -36, opacity: 0.72, rotateStart: -20, rotateEnd: 260 },
  { id: 3, left: '22%', size: 28, duration: 12, delay: 4.5, drift: 48, opacity: 0.88, rotateStart: 40, rotateEnd: 380 },
  { id: 4, left: '31%', size: 16, duration: 16.5, delay: 1.1, drift: -28, opacity: 0.68, rotateStart: 0, rotateEnd: 290 },
  { id: 5, left: '40%', size: 24, duration: 14, delay: 6.2, drift: 38, opacity: 0.82, rotateStart: 25, rotateEnd: 350 },
  { id: 6, left: '49%', size: 20, duration: 15, delay: 3.3, drift: -44, opacity: 0.76, rotateStart: -35, rotateEnd: 240 },
  { id: 7, left: '58%', size: 30, duration: 11.5, delay: 0.8, drift: 34, opacity: 0.86, rotateStart: 10, rotateEnd: 330 },
  { id: 8, left: '67%', size: 19, duration: 17, delay: 5.1, drift: -32, opacity: 0.7, rotateStart: 50, rotateEnd: 410 },
  { id: 9, left: '75%', size: 25, duration: 13.5, delay: 2.7, drift: 40, opacity: 0.84, rotateStart: -15, rotateEnd: 300 },
  { id: 10, left: '84%', size: 17, duration: 16, delay: 7.4, drift: -38, opacity: 0.74, rotateStart: 30, rotateEnd: 360 },
  { id: 11, left: '92%', size: 23, duration: 12.8, delay: 4.0, drift: -30, opacity: 0.8, rotateStart: -25, rotateEnd: 280 },
  { id: 12, left: '18%', size: 26, duration: 14.8, delay: 8.1, drift: 36, opacity: 0.78, rotateStart: 5, rotateEnd: 315 },
  { id: 13, left: '53%', size: 18, duration: 15.8, delay: 9.2, drift: 28, opacity: 0.66, rotateStart: 60, rotateEnd: 390 },
  { id: 14, left: '79%', size: 22, duration: 13.8, delay: 6.8, drift: -42, opacity: 0.82, rotateStart: -10, rotateEnd: 325 },
  { id: 15, left: '36%', size: 21, duration: 14.4, delay: 10.2, drift: 32, opacity: 0.75, rotateStart: 20, rotateEnd: 340 },
  { id: 16, left: '63%', size: 16, duration: 16.8, delay: 11.4, drift: -26, opacity: 0.65, rotateStart: -40, rotateEnd: 270 },
];

/**
 * Continuous fixed-position falling red rose petals layer using `/assets/rose-petal.webp`.
 * Always visible across scrolling while never blocking clicks, links, or text.
 */
export default function FallingRedPetals() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <motion.img
          key={petal.id}
          src="/assets/rose-petal.webp"
          alt=""
          loading="eager"
          decoding="async"
          initial={{
            y: '-10vh',
            x: 0,
            opacity: 0,
            rotate: petal.rotateStart,
          }}
          animate={{
            y: ['-8vh', '108vh'],
            x: [0, petal.drift, -petal.drift * 0.65, petal.drift * 0.45, 0],
            opacity: [0, petal.opacity, petal.opacity, petal.opacity * 0.85, 0],
            rotate: [petal.rotateStart, petal.rotateEnd],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: petal.left,
            width: petal.size,
            height: 'auto',
          }}
          className="absolute -top-8 will-change-transform drop-shadow-[0_4px_6px_rgba(113,31,44,0.18)]"
        />
      ))}
    </div>
  );
}
