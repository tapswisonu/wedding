import React from 'react';
import { motion } from 'framer-motion';
import { COUPLE } from '../data/weddingData';
import { CardFloralEmbossing, GoldDiamondDivider } from './OrnamentalMotifs';

/**
 * Inner ivory wedding invitation card that rises smoothly upward from inside the envelope.
 */
export default function InvitationCard({ stage = 'idle' }) {
  const isRising = stage === 'sliding' || stage === 'entering';

  return (
    <motion.div
      initial={{ y: 40, scale: 0.9, opacity: 0 }}
      animate={
        isRising
          ? { y: -96, scale: 1.02, opacity: 1 }
          : stage === 'opening'
            ? { y: 12, scale: 0.95, opacity: 0.95 }
            : { y: 40, scale: 0.9, opacity: 0 }
      }
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-[86%] mx-auto rounded-2xl real-embossed-card px-5 py-6 sm:px-7 sm:py-8 text-center overflow-hidden"
    >
      <CardFloralEmbossing variant="full" />

      <div className="relative z-10 flex flex-col items-center">
        <img
          src="/assets/ganesha-emblem.webp"
          alt="पावन श्री गणेश"
          className="w-12 h-auto sm:w-14 mb-2 drop-shadow-sm"
        />

        <p className="font-display text-2xl sm:text-3xl text-[#711F2C] tracking-wide">
          शुभ विवाह
        </p>

        <GoldDiamondDivider className="my-2.5" />

        <p className="font-serif text-[11px] sm:text-xs text-[#6B5038] leading-relaxed font-medium max-w-xs">
          वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
          <br />
          निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
        </p>

        <span
          className="my-3 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent"
          aria-hidden="true"
        />

        <h2 className="font-display text-xl sm:text-2xl text-[#711F2C]">
          {COUPLE.groomFormal} <span className="text-[#C5A46D] mx-1">परिणय</span> {COUPLE.brideFormal}
        </h2>
        <p className="mt-1 font-serif text-xs sm:text-sm text-[#55402E]">
          {COUPLE.weddingDateDisplay} • {COUPLE.city}
        </p>
      </div>
    </motion.div>
  );
}
