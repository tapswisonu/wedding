import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollText } from 'lucide-react';
import { COUPLE, FAMILY_INVITE } from '../data/weddingData';

/**
 * Royal Scroll Patrika built directly on `/assets/scroll-frame.webp` and `/assets/ganesha-emblem.webp`
 * with smooth unroll/roll animation.
 */
export default function RoyalScrollCard() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="w-full max-w-[540px] mx-auto">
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
        {/* Real Golden Carved Wooden Scroll Frame */}
        <img
          src="/assets/scroll-frame.webp"
          alt="शाही विवाह निमंत्रण पत्रिका"
          className="w-full h-full object-contain select-none pointer-events-none"
        />

        {/* Invitation Wording Overlay Inside Parchment Interior */}
        <motion.div
          animate={{ opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.45 }}
          className="absolute inset-x-[15%] top-[14%] bottom-[16%] flex flex-col items-center justify-center text-center px-3 sm:px-6"
        >
          <img
            src="/assets/ganesha-emblem.webp"
            alt="श्री गणेशाय नमः"
            loading="lazy"
            className="w-14 sm:w-20 h-auto mb-3 sm:mb-4"
          />

          <p className="font-serif text-xs sm:text-sm text-[#B4673F] leading-relaxed font-medium">
            वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ,
            <br />
            निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
          </p>

          <p className="mt-4 sm:mt-5 font-sans text-xs sm:text-sm font-semibold text-[#9C5530]">
            {FAMILY_INVITE.hostsTop}
          </p>

          <p className="mt-1.5 font-serif italic text-[11px] sm:text-sm text-[#55402E] leading-relaxed max-w-xs">
            अपने प्रिय सुपुत्र के शुभ विवाह के पावन अवसर पर सपरिवार पधारने का स्नेहभरा आमंत्रण देते हैं
          </p>

          <div className="my-3 sm:my-4 space-y-0.5">
            <h3 className="font-display text-2xl sm:text-4xl text-[#711F2C]">
              {COUPLE.groomFull}
            </h3>
            <p className="font-serif italic text-lg sm:text-2xl text-[#C27D58]">संग</p>
            <h3 className="font-display text-2xl sm:text-4xl text-[#711F2C]">
              {COUPLE.brideFull}
            </h3>
          </div>

          <p className="font-serif text-xs sm:text-sm text-[#55402E]">सुपुत्री</p>
          <p className="mt-0.5 font-sans text-xs sm:text-sm font-semibold text-[#9C5530]">
            {FAMILY_INVITE.hostsBottom}
          </p>

          <p className="mt-3 font-serif text-xs sm:text-sm text-[#C27D58] font-medium">
            {COUPLE.hashtag} • {COUPLE.weddingDateDisplay}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
