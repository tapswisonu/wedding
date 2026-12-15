import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { COUPLE } from '../data/weddingData';
import { useCountdown } from '../hooks/useCountdown';
import { AnimatedDiya, CinematicPetalsAndSparks } from './AnimatedDecorations';
import { MandalaWatermark, SectionHeading } from './OrnamentalMotifs';

function AnimatedDigit({ value, label }) {
  const prefersReducedMotion = useReducedMotion();
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full aspect-square max-w-[148px] rounded-3xl bg-[#2D0D14]/84 backdrop-blur-md border border-[#E7C983]/55 shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:-translate-y-1 transition-transform duration-300 flex flex-col items-center justify-center overflow-hidden p-3">
        <span
          className="pointer-events-none absolute inset-1.5 rounded-2xl border border-[#E7C983]/20"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute inset-x-4 top-1/2 h-[1px] bg-[#E7C983]/15"
          aria-hidden="true"
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={prefersReducedMotion ? { opacity: 0 } : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: -16, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-6xl text-[#FDFBF7] tabular-nums leading-none"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
        <span className="mt-2 font-serif text-xs sm:text-sm text-[#E7C983]">
          {label}
        </span>
      </div>
    </div>
  );
}

export default function CountdownSection() {
  const { days, hours, minutes, seconds, isToday } = useCountdown(COUPLE.weddingDateIso);

  return (
    <section
      id="countdown"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 crimson-handmade-paper text-[#FDFBF7] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.16)_0%,transparent_65%)]"
        aria-hidden="true"
      />
      <CinematicPetalsAndSparks petalCount={0} sparkCount={16} />
      <MandalaWatermark className="w-[420px] h-[420px] text-[#E7C983]/10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 absolute" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <SectionHeading
          light
          eyebrow="हर धड़कन की गिनती"
          title="शुभ विवाह की प्रतीक्षा"
          subtitle={`शुभ तिथि याद रखें — ${COUPLE.weddingDateDisplay} • ${COUPLE.venueName}, ${COUPLE.city}`}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="mt-12 sm:mt-14"
        >
          {isToday ? (
            <div className="inline-flex flex-col items-center gap-4 px-8 py-10 rounded-3xl bg-[#2D0D14]/75 border border-[#E7C983]/60 shadow-2xl">
              <Sparkles className="w-8 h-8 text-[#E7C983]" />
              <p className="font-display text-3xl sm:text-5xl text-[#F7DF9C]">
                आज हमारा शुभ विवाह दिवस है!
              </p>
              <p className="text-sm sm:text-base text-[#F3EBE1]/85 max-w-md">
                प्रतीक्षा समाप्त हुई — {COUPLE.groom} एवं {COUPLE.bride} के पावन विवाह उत्सव में पधारें।
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full max-w-3xl mx-auto">
                <AnimatedDigit value={days} label="दिन" />
                <AnimatedDigit value={hours} label="घंटे" />
                <AnimatedDigit value={minutes} label="मिनट" />
                <AnimatedDigit value={seconds} label="सेकंड" />
              </div>
              <div className="flex items-center justify-center gap-6">
                <AnimatedDiya size="md" delay={0} />
                <span className="font-serif italic text-sm sm:text-base text-[#E7C983]">
                  ७ मई २०२७ के पावन मिलन के मंगल दीप
                </span>
                <AnimatedDiya size="md" delay={0.35} />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
