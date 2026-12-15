import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ArrowRight, Film, Heart, Sparkles } from 'lucide-react';
import { COUPLE } from '../data/weddingData';
import { getGuestHindiSalutation } from '../utils/guestUtils';
import { GoldLotusDivider } from './OrnamentalMotifs';

/**
 * Full-screen personalized welcome experience in Hindi using the floral embossed wedding card artwork.
 */
export default function PersonalizedWelcome({ guestName, onEnter, onReplayVideo }) {
  const hasNamedGuest = Boolean(guestName);
  const salutation = getGuestHindiSalutation(guestName);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
      transition={{ duration: prefersReducedMotion ? 0.25 : 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-[100dvh] w-full flex items-center justify-center px-3 sm:px-4 py-8 damask-backdrop overflow-hidden"
    >
      {/* Soft warm vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,248,240,0.45)_0%,rgba(113,31,44,0.08)_100%)]"
        aria-hidden="true"
      />

      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[500px] min-h-[500px] sm:min-h-[710px] rounded-2xl shadow-[0_26px_60px_rgba(67,16,24,0.24)] border border-[#C5A46D]/60 overflow-hidden flex items-center justify-center"
      >
        {/* Uploaded Floral Damask Card Background */}
        <img
          src="/assets/welcome-card-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />

        {/* Gentle center veil so embossed pattern shows through while text stays crisp */}
        <div
          className="pointer-events-none absolute inset-x-[12%] inset-y-[12.5%] rounded-2xl bg-[#F8F2E6]/52 backdrop-blur-[0.5px]"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full px-10 py-14 sm:px-16 sm:py-22 text-center flex flex-col items-center">
          <motion.img
            src="/assets/ganesha-emblem.webp"
            alt="श्री गणेशाय नमः"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="w-12 sm:w-14 h-auto mb-2.5 drop-shadow-sm"
          />

          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#711F2C]/10 border border-[#C5A46D]/60 font-serif text-[11px] sm:text-xs text-[#711F2C]"
          >
            <Sparkles className="w-3 h-3 text-[#C5A46D]" />
            पावन शुभ विवाह निमंत्रण
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-4 font-serif text-base sm:text-lg text-[#9C5530]"
          >
            प्रिय {salutation} ❤️
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34 }}
            className="mt-1.5 font-display text-3xl sm:text-4xl text-[#711F2C] leading-tight break-words max-w-full"
          >
            सुस्वागतम्, {salutation}!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-2.5 font-serif text-base sm:text-lg text-[#711F2C]/90 font-medium"
          >
            {hasNamedGuest
              ? `${salutation}, आप सपरिवार सादर आमंत्रित हैं!`
              : 'आप सपरिवार सादर आमंत्रित हैं!'}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56 }}
            className="mt-1.5 text-xs sm:text-sm text-[#55402E] max-w-xs leading-relaxed"
          >
            हमारे इस पावन दिन पर आपके साथ खुशियाँ बाँटने की हमें हार्दिक प्रतीक्षा रहेगी!
          </motion.p>

          <GoldLotusDivider className="my-4 sm:my-5" />

          <div className="space-y-1 text-center">
            <p className="font-serif text-base sm:text-lg text-[#711F2C] font-medium">
              {COUPLE.groom} <span className="text-[#C5A46D] mx-1">संग</span> {COUPLE.bride}
            </p>
            <p className="text-[11px] sm:text-xs text-[#755C48]">
              {COUPLE.weddingDateDisplay} • {COUPLE.city}
            </p>
          </div>

          <motion.button
            type="button"
            onClick={onEnter}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#711F2C] to-[#8C2B3B] text-[#F8F3E9] font-serif text-sm sm:text-base shadow-[0_12px_28px_rgba(113,31,44,0.28)] hover:shadow-[0_16px_34px_rgba(113,31,44,0.36)] border border-[#C5A46D]/60 transition-all cursor-pointer"
          >
            <Heart className="w-4 h-4 text-[#E7CE9B] fill-[#E7CE9B]/30 shrink-0" />
            <span>निमंत्रण खोलें</span>
            <ArrowRight className="w-4 h-4 text-[#E7CE9B] shrink-0" />
          </motion.button>

          {onReplayVideo && (
            <button
              type="button"
              onClick={onReplayVideo}
              className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-serif text-[#755C48] hover:text-[#711F2C] transition-colors cursor-pointer"
            >
              <Film className="w-3.5 h-3.5 text-[#C5A46D]" />
              <span>शुभ आरंभ वीडियो पुनः देखें</span>
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Graceful fallback when an `/invite/:token` URL is invalid or expired.
 */
export function InvalidInviteScreen({ message, onContinueAsGuest }) {
  return (
    <div className="relative min-h-[100dvh] w-full flex items-center justify-center px-3 sm:px-4 py-8 damask-backdrop overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-[490px] min-h-[540px] sm:min-h-[650px] rounded-2xl shadow-[0_26px_60px_rgba(67,16,24,0.24)] border border-[#C5A46D]/60 overflow-hidden flex items-center justify-center"
      >
        <img
          src="/assets/welcome-card-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />

        <div
          className="pointer-events-none absolute inset-x-[12%] inset-y-[13%] rounded-2xl bg-[#F8F2E6]/52 backdrop-blur-[0.5px]"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full px-9 py-16 sm:px-14 sm:py-20 text-center flex flex-col items-center">
          <img
            src="/assets/ganesha-emblem.webp"
            alt="श्री गणेशाय नमः"
            className="w-12 h-auto mb-3"
          />

          <div className="w-11 h-11 rounded-full bg-[#711F2C]/10 border border-[#C5A46D]/50 flex items-center justify-center text-[#711F2C] mb-3">
            <AlertCircle className="w-5 h-5" />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl text-[#711F2C]">
            अमान्य या समाप्त निमंत्रण लिंक
          </h1>

          <p className="mt-4 text-xs sm:text-sm text-[#55402E] leading-relaxed max-w-xs">
            {message ||
              'यह व्यक्तिगत निमंत्रण लिंक अमान्य है या हटाया जा चुका है। आप सामान्य अतिथि के रूप में विवाह निमंत्रण देख सकते हैं।'}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onContinueAsGuest}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#711F2C] text-[#F8F3E9] font-serif text-xs sm:text-sm hover:bg-[#53141E] transition-colors cursor-pointer shadow-md"
            >
              <span>सामान्य निमंत्रण देखें</span>
              <ArrowRight className="w-4 h-4 text-[#E7CE9B]" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
