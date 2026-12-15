import React from 'react';
import { motion } from 'framer-motion';
import { COUPLE, FAMILY_INVITE } from '../data/weddingData';
import { getGuestDisplayName } from '../utils/guestUtils';

/**
 * Clean Royal Scroll Patrika built directly on `/assets/scroll-frame.webp` & `/assets/ganesha-emblem.webp`,
 * matching the exact airy presentation from the reference screenshot.
 */
export default function RoyalScrollCard({ guestName = '' }) {
  const displayName = getGuestDisplayName(guestName);
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[540px] mx-auto"
    >
      <div className="relative w-full aspect-[576/1024] mx-auto drop-shadow-[0_26px_55px_rgba(67,16,24,0.2)]">
        <img
          src="/assets/scroll-frame.webp"
          alt="शाही विवाह निमंत्रण पत्रिका"
          className="w-full h-full object-contain select-none pointer-events-none"
        />

        <div className="absolute inset-x-[14%] top-[12.5%] bottom-[14.5%] flex flex-col items-center justify-center text-center px-3 sm:px-6">
          <img
            src="/assets/ganesha-emblem.webp"
            alt="श्री गणेशाय नमः"
            loading="lazy"
            className="w-12 sm:w-16 h-auto mb-2"
          />

          <p className="font-serif text-[11px] sm:text-sm text-[#711F2C] font-semibold">
            {FAMILY_INVITE.sacredBlessing}
          </p>

          <p className="mt-1 font-serif text-[10px] sm:text-xs font-semibold text-[#8B3A4B]">
            Dear {displayName} ❤️ — We Would Love to Celebrate With You!
          </p>

          <p className="mt-1.5 font-serif text-[10px] sm:text-xs text-[#9C5530] leading-relaxed max-w-xs">
            {FAMILY_INVITE.panchangLine}
          </p>

          <div className="my-2.5 sm:my-3.5 space-y-1">
            <h3 className="font-display text-xl sm:text-3xl text-[#711F2C]">
              {COUPLE.groomFormal}
            </h3>
            <p className="font-sans text-[10px] sm:text-xs font-semibold text-[#9C5530]">
              {FAMILY_INVITE.hostsTop}
            </p>
            <p className="font-serif text-[9px] sm:text-[11px] text-[#55402E]">
              {COUPLE.groomAddress}
            </p>

            <p className="font-serif italic text-base sm:text-xl text-[#C27D58] py-0.5">परिणय</p>

            <h3 className="font-display text-xl sm:text-3xl text-[#711F2C]">
              {COUPLE.brideFormal}
            </h3>
            <p className="font-sans text-[10px] sm:text-xs font-semibold text-[#9C5530]">
              {FAMILY_INVITE.hostsBottom}
            </p>
            <p className="font-serif text-[9px] sm:text-[11px] text-[#55402E]">
              {COUPLE.brideAddress}
            </p>
          </div>

          <p className="mt-1 font-serif text-[9px] sm:text-[11px] text-[#8B3A4B] font-medium">
            {FAMILY_INVITE.ritualDirectionNote}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
