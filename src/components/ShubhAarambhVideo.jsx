import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { getGuestDisplayName } from '../utils/guestUtils';

/**
 * Full-screen Shubh Aarambh video opening screen.
 * Uses a single uncropped `<video>` element and transitions cleanly once via AnimatePresence.
 */
export default function ShubhAarambhVideo({ guestName, onComplete }) {
  const displayName = getGuestDisplayName(guestName);
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsUnmutePrompt, setNeedsUnmutePrompt] = useState(false);

  const handleFinish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const startPlayback = async () => {
      try {
        video.muted = false;
        await video.play();
        if (!cancelled) {
          setIsMuted(false);
          setNeedsUnmutePrompt(false);
        }
      } catch {
        try {
          video.muted = true;
          await video.play();
          if (!cancelled) {
            setIsMuted(true);
            setNeedsUnmutePrompt(true);
          }
        } catch {
          if (!cancelled) {
            setIsMuted(true);
            setNeedsUnmutePrompt(true);
          }
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
      video.pause();
    };
  }, []);

  const toggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setNeedsUnmutePrompt(false);
      video.play().catch(() => {});
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 w-screen h-screen bg-[radial-gradient(circle_at_center,#2C0D14_0%,#140508_100%)] flex items-center justify-center overflow-hidden"
    >
      {/* Single uncropped Shubh Aarambh video */}
      <video
        ref={videoRef}
        src="/assets/shubh-aarambh.mp4"
        playsInline
        preload="auto"
        onEnded={handleFinish}
        onError={handleFinish}
        className="relative z-10 w-full h-full object-contain max-w-full max-h-full"
      />

      {/* Audio Toggle & Unmute Prompt */}
      <div className="absolute top-5 left-5 sm:top-7 sm:left-7 z-30 flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isMuted ? 'Enable video sound' : 'Mute video sound'}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1F090E]/75 backdrop-blur-md border border-[#C5A46D]/55 text-[#F8F3E9] text-xs sm:text-sm font-serif hover:bg-[#711F2C] transition-colors cursor-pointer shadow-lg"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-[#C5A46D]" />
              <span>{needsUnmutePrompt ? 'Tap for Sound' : 'Muted'}</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-[#E7CE9B]" />
              <span>Sound On</span>
            </>
          )}
        </button>
      </div>

      {/* Personalized Guest Badge */}
      <div className="pointer-events-none absolute top-5 right-5 sm:top-7 sm:right-7 z-30">
        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1F090E]/75 backdrop-blur-md border border-[#C5A46D]/55 text-[#F8E4B4] text-xs sm:text-sm font-serif shadow-lg">
          Dear {displayName} ❤️
        </span>
      </div>

      {/* Skip Intro Button */}
      <div className="absolute bottom-6 right-5 sm:bottom-8 sm:right-8 z-30">
        <button
          type="button"
          onClick={handleFinish}
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8F3E9]/92 backdrop-blur-md border border-[#C5A46D]/70 text-[#711F2C] text-xs sm:text-sm font-serif font-medium shadow-[0_12px_30px_rgba(0,0,0,0.35)] hover:bg-[#711F2C] hover:text-[#F8F3E9] transition-all duration-300 cursor-pointer"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  );
}
