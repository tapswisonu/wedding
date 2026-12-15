import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { COUPLE, FAMILY_INVITE } from '../data/weddingData';
import { getGuestHindiSalutation } from '../utils/guestUtils';

/**
 * Clean Royal Scroll Patrika built directly on `/assets/scroll-frame.webp` & `/assets/ganesha-emblem.webp`,
 * sized cleanly from 320px mobile phones through desktop.
 */
export default function RoyalScrollCard({ guestName = '' }) {
  const salutation = getGuestHindiSalutation(guestName);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[540px] mx-auto"
    >
      <div className="relative w-full aspect-[576/1024] mx-auto drop-shadow-[0_26px_55px_rgba(67,16,24,0.2)]">
        <img
          src="/assets/scroll-frame.webp"
          alt="शाही विवाह निमंत्रण पत्रिका"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain select-none pointer-events-none"
        />

        <div className="absolute inset-x-[15.5%] top-[10.5%] bottom-[19.5%] flex flex-col items-center justify-center text-center px-2 sm:px-5 overflow-hidden">
          <img
            src="/assets/ganesha-emblem.webp"
            alt="श्री गणेशाय नमः"
            loading="lazy"
            decoding="async"
            className="w-8 sm:w-16 h-auto mb-1 sm:mb-2 shrink-0"
          />

          <p className="font-serif text-[9.5px] sm:text-sm text-[#711F2C] font-semibold leading-tight">
            {FAMILY_INVITE.sacredBlessing}
          </p>

          <p className="mt-0.5 sm:mt-1 font-serif text-[8.5px] sm:text-xs font-semibold text-[#8B3A4B] leading-snug max-w-full truncate">
            प्रिय {salutation} ❤️ — स्नेहिल आमंत्रण!
          </p>

          <p className="mt-0.5 sm:mt-1.5 font-serif text-[8px] sm:text-xs text-[#9C5530] leading-tight sm:leading-relaxed max-w-xs">
            {FAMILY_INVITE.panchangLine}
          </p>

          <div className="my-1 sm:my-3.5 space-y-0.5 sm:space-y-1">
            <h3 className="font-display text-base sm:text-3xl text-[#711F2C] leading-tight">
              {COUPLE.groomFormal}
            </h3>
            <p className="font-sans text-[8px] sm:text-xs font-semibold text-[#9C5530] leading-tight">
              {FAMILY_INVITE.hostsTop}
            </p>
            <p className="font-serif text-[7.5px] sm:text-[11px] text-[#55402E] leading-tight">
              {COUPLE.groomAddress}
            </p>

            <p className="font-serif italic text-xs sm:text-xl text-[#C27D58] py-0.5">परिणय</p>

            <h3 className="font-display text-base sm:text-3xl text-[#711F2C] leading-tight">
              {COUPLE.brideFormal}
            </h3>
            <p className="font-sans text-[8px] sm:text-xs font-semibold text-[#9C5530] leading-tight">
              {FAMILY_INVITE.hostsBottom}
            </p>
            <p className="font-serif text-[7.5px] sm:text-[11px] text-[#55402E] leading-tight">
              {COUPLE.brideAddress}
            </p>
          </div>

          <p className="mt-0.5 sm:mt-1 font-serif text-[7.5px] sm:text-[11px] text-[#8B3A4B] font-medium leading-tight">
            {FAMILY_INVITE.ritualDirectionNote}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
