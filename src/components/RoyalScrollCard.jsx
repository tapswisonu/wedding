import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollText } from 'lucide-react';
import { COUPLE, FAMILY_INVITE } from '../data/weddingData';

/**
 * Royal Scroll Patrika built directly on `/assets/scroll-frame.webp` and `/assets/ganesha-emblem.webp`
 * displaying the exact Samvat 2084 Lagna Patrika details for Swapnil Yadav & Tapswi Yadav.
 */
export default function RoyalScrollCard() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="w-full max-w-[560px] mx-auto">
      <div className="flex justify-center mb-5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FDF8F4] border border-[#C5A46D]/60 text-[#711F2C] font-serif text-xs sm:text-sm shadow-sm hover:bg-[#711F2C] hover:text-[#FDF8F4] transition-colors cursor-pointer"
        >
          <ScrollText className="w-3.5 h-3.5" />
          {isOpen ? 'शाही पत्रिका समेटें' : 'शाही पत्रिका खोलें'}
        </button>
      </div>

      <motion.div
        initial={false}
        animate={{
          scaleY: isOpen ? 1 : 0.24,
          opacity: isOpen ? 1 : 0.85,
        }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'top center' }}
        className="relative w-full aspect-[576/1024] mx-auto drop-shadow-[0_26px_55px_rgba(67,16,24,0.22)]"
      >
        <img
          src="/assets/scroll-frame.webp"
          alt="शाही विवाह निमंत्रण पत्रिका"
          className="w-full h-full object-contain select-none pointer-events-none"
        />

        <motion.div
          animate={{ opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.45 }}
          className="absolute inset-x-[14%] top-[12.5%] bottom-[14.5%] flex flex-col items-center justify-center text-center px-3 sm:px-6"
        >
          <img
            src="/assets/ganesha-emblem.webp"
            alt="श्री गणेशाय नमः"
            loading="lazy"
            className="w-12 sm:w-16 h-auto mb-2"
          />

          <p className="font-serif text-[11px] sm:text-sm text-[#711F2C] font-semibold">
            {FAMILY_INVITE.sacredBlessing}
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
        </motion.div>
      </motion.div>
    </div>
  );
}
