import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Film, Mail, MailOpen, Share2 } from 'lucide-react';
import { COUPLE } from '../data/weddingData';
import { AnimatedDiya } from './AnimatedDecorations';
import { GoldLotusDivider } from './OrnamentalMotifs';

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const FOOTER_HEARTS = [
  { id: 1, left: '6%', size: 14, duration: 7.5, delay: 0, opacity: 0.55, drift: 16, pink: false },
  { id: 2, left: '14%', size: 18, duration: 9, delay: 1.2, opacity: 0.45, drift: -14, pink: true },
  { id: 3, left: '23%', size: 12, duration: 6.8, delay: 2.5, opacity: 0.6, drift: 18, pink: false },
  { id: 4, left: '32%', size: 20, duration: 8.5, delay: 0.6, opacity: 0.42, drift: -16, pink: true },
  { id: 5, left: '42%', size: 15, duration: 7.8, delay: 3.1, opacity: 0.52, drift: 12, pink: false },
  { id: 6, left: '53%', size: 17, duration: 9.2, delay: 1.9, opacity: 0.48, drift: -18, pink: true },
  { id: 7, left: '63%', size: 13, duration: 7.2, delay: 4.0, opacity: 0.58, drift: 14, pink: false },
  { id: 8, left: '72%', size: 19, duration: 8.8, delay: 0.9, opacity: 0.44, drift: -12, pink: true },
  { id: 9, left: '82%', size: 14, duration: 7.6, delay: 2.7, opacity: 0.54, drift: 15, pink: false },
  { id: 10, left: '91%', size: 16, duration: 8.3, delay: 3.6, opacity: 0.46, drift: -15, pink: true },
  { id: 11, left: '28%', size: 11, duration: 9.5, delay: 4.8, opacity: 0.4, drift: 10, pink: true },
  { id: 12, left: '68%', size: 15, duration: 8.1, delay: 5.2, opacity: 0.5, drift: -14, pink: false },
];

function FallingFooterHearts() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      {FOOTER_HEARTS.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: -24, x: 0, opacity: 0, rotate: -12 }}
          animate={{
            y: ['-10%', '112%'],
            x: [0, heart.drift, -heart.drift * 0.5, 0],
            opacity: [0, heart.opacity, heart.opacity, 0],
            rotate: [-12, 16, -10, 14],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: heart.left, width: heart.size, height: heart.size }}
          className={`absolute -top-6 ${heart.pink ? 'text-[#F4A4B4]' : 'text-[#D63349]'}`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-sm">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export default function Footer({ onReplayIntro, onReplayVideo }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#2D0D14] text-[#FDFBF7] pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-[#C5A059]/30 overflow-hidden">
      {/* Continuous Animated Falling Red & Pink Hearts */}
      <FallingFooterHearts />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        <p className="font-serif text-sm text-[#E7C983]">{COUPLE.hashtag}</p>

        <div className="mt-3 flex items-center justify-center gap-4 sm:gap-6">
          <AnimatedDiya size="sm" delay={0} />
          <h2 className="font-display text-4xl sm:text-5xl text-[#FDFBF7]">
            {COUPLE.groom} <span className="text-[#E7C983] mx-1">संग</span> {COUPLE.bride}
          </h2>
          <AnimatedDiya size="sm" delay={0.4} />
        </div>

        <p className="mt-2 font-serif text-sm sm:text-base text-[#F3EBE1]/85">
          {COUPLE.weddingDateDisplay} • {COUPLE.city}
        </p>

        <GoldLotusDivider className="my-7" />

        <div className="flex items-center justify-center gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="विवाह इंस्टाग्राम"
            className="w-10 h-10 rounded-full border border-[#E7C983]/45 flex items-center justify-center text-[#F3EBE1] hover:bg-[#C5A059] hover:text-[#2D0D14] transition-colors duration-300"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href="mailto:celebrate@aaravananya2027.com"
            aria-label="विवाह सहायता ईमेल"
            className="w-10 h-10 rounded-full border border-[#E7C983]/45 flex items-center justify-center text-[#F3EBE1] hover:bg-[#C5A059] hover:text-[#2D0D14] transition-colors duration-300"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              if (navigator.share) {
                navigator
                  .share({
                    title: `${COUPLE.groom} एवं ${COUPLE.bride} — ${COUPLE.weddingDateDisplay}`,
                    text: COUPLE.tagline,
                    url: window.location.href,
                  })
                  .catch(() => {});
              } else {
                navigator.clipboard?.writeText(window.location.href);
              }
            }}
            aria-label="निमंत्रण लिंक साझा करें"
            className="w-10 h-10 rounded-full border border-[#E7C983]/45 flex items-center justify-center text-[#F3EBE1] hover:bg-[#C5A059] hover:text-[#2D0D14] transition-colors duration-300 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-8 font-serif text-base sm:text-lg text-[#F7DF9C] tracking-wide">
          Two Hearts, One Soul, Forever Together ❤️
        </p>
        <p className="mt-1.5 text-xs text-[#F3EBE1]/70 font-light">प्रेम सहित निर्मित ❤️</p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {onReplayVideo && (
            <button
              type="button"
              onClick={onReplayVideo}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E7C983]/50 bg-[#FDFBF7]/5 text-xs font-serif text-[#F8F3E9] hover:bg-[#C5A46D] hover:text-[#2D0D14] transition-all duration-300 cursor-pointer"
            >
              <Film className="w-3.5 h-3.5" />
              शुभ आरंभ वीडियो देखें
            </button>
          )}
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E7C983]/50 bg-[#FDFBF7]/5 text-xs font-serif text-[#F8F3E9] hover:bg-[#C5A46D] hover:text-[#2D0D14] transition-all duration-300 cursor-pointer"
            >
              <MailOpen className="w-3.5 h-3.5" />
              निमंत्रण लिफ़ाफ़ा पुनः देखें
            </button>
          )}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="शीर्ष पर जाएँ"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E7C983]/45 bg-[#FDFBF7]/5 text-xs font-serif text-[#E7C983] hover:bg-[#C5A46D] hover:text-[#2D0D14] transition-all duration-300 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            शीर्ष पर जाएँ
          </button>
        </div>
      </div>
    </footer>
  );
}
