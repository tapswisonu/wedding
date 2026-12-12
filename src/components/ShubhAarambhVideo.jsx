import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';

/**
 * Full-screen Shubh Aarambh video opening screen.
 * Plays `/assets/shubh-aarambh.mp4` automatically with proper aspect ratio (no cropping),
 * transitions smoothly to the Wedding Invitation Envelope on completion or Skip Intro.
 */
export default function ShubhAarambhVideo({ onComplete }) {
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsUnmutePrompt, setNeedsUnmutePrompt] = useState(false);
  const [exiting, setExiting] = useState(false);

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    setTimeout(() => {
      onComplete?.();
    }, 650);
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
        // Browser blocked unmuted autoplay; fall back to muted autoplay cleanly
        try {
          video.muted = true;
          await video.play();
          if (!cancelled) {
            setIsMuted(true);
            setNeedsUnmutePrompt(true);
          }
        } catch {
          // If autoplay is completely blocked, keep controls / skip accessible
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
      animate={exiting ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 w-screen h-screen bg-[#1B080D] flex items-center justify-center overflow-hidden"
    >
      {/* Soft blurred ambient backdrop so non-16:9 screens never show harsh black bars */}
      <video
        src="/assets/shubh-aarambh.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45"
      />

      {/* Main uncropped Shubh Aarambh video */}
      <video
        ref={videoRef}
        src="/assets/shubh-aarambh.mp4"
        playsInline
        preload="auto"
        onEnded={triggerExit}
        onError={triggerExit}
        className="relative z-10 w-full h-full object-contain max-w-full max-h-full"
      />

      {/* Subtle warm vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(22,6,10,0.45)_100%)]"
        aria-hidden="true"
      />

      {/* Audio Toggle & Unmute Prompt */}
      <div className="absolute top-5 left-5 sm:top-7 sm:left-7 z-30 flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isMuted ? 'Enable video sound' : 'Mute video sound'}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1F090E]/70 backdrop-blur-md border border-[#C5A46D]/55 text-[#F8F3E9] text-xs sm:text-sm font-serif hover:bg-[#711F2C] transition-colors cursor-pointer shadow-lg"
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

      {/* Skip Intro Button */}
      <div className="absolute bottom-6 right-5 sm:bottom-8 sm:right-8 z-30">
        <button
          type="button"
          onClick={triggerExit}
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8F3E9]/90 backdrop-blur-md border border-[#C5A46D]/70 text-[#711F2C] text-xs sm:text-sm font-serif font-medium shadow-[0_12px_30px_rgba(0,0,0,0.35)] hover:bg-[#711F2C] hover:text-[#F8F3E9] transition-all duration-300 cursor-pointer"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  );
}
