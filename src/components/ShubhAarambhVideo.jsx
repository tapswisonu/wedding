import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { getGuestHindiSalutation } from '../utils/guestUtils';

/**
 * Full-screen responsive Shubh Aarambh video opening experience.
 * Starts muted for universal mobile autoplay compliance, hugs the true video
 * aspect ratio with a subtle gold cinema frame, and avoids harsh black bars.
 */
export default function ShubhAarambhVideo({ guestName, onComplete }) {
  const salutation = getGuestHindiSalutation(guestName);
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef(null);
  const completedRef = useRef(false);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFinish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    let cancelled = false;
    video.muted = true;

    const startMutedAutoplay = async () => {
      try {
        await video.play();
        if (!cancelled) {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }
      } catch {
        if (!cancelled) {
          setIsPlaying(false);
          setAutoplayBlocked(true);
        }
      }
    };

    startMutedAutoplay();

    return () => {
      cancelled = true;
      video.pause();
    };
  }, []);

  const toggleAudio = async () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
        setAutoplayBlocked(false);
      } catch {
        setAutoplayBlocked(true);
      }
    }
  };

  const togglePlayPause = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
        setAutoplayBlocked(false);
      } catch {
        setAutoplayBlocked(true);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    setProgress(Math.min(100, (video.currentTime / video.duration) * 100));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
      transition={{ duration: prefersReducedMotion ? 0.25 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 w-full max-w-full h-[100dvh] bg-[#19060B] grid grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden select-none"
    >
      {/* Blurred Ambient Backdrop preventing harsh black bars on mobile portrait/widescreen */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/hero-bg.webp"
          alt=""
          className="w-full h-full object-cover scale-110 blur-2xl opacity-35"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,12,22,0.55)_0%,rgba(18,4,8,0.88)_100%)]" />
      </div>

      {/* Top Safe-Area Overlay Bar */}
      <div className="relative z-30 w-full flex items-center justify-between gap-2 px-3 sm:px-7 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isMuted ? 'Enable video sound' : 'Mute video sound'}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-full bg-[#1F090E]/85 backdrop-blur-md border border-[#C5A46D]/60 text-[#F8F3E9] text-[11px] sm:text-sm font-serif hover:bg-[#711F2C] transition-colors cursor-pointer shadow-lg shrink-0"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E7CE9B] shrink-0" />
              <span>Tap for Sound</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E7CE9B] shrink-0" />
              <span>Sound On</span>
            </>
          )}
        </button>

        <span className="pointer-events-none inline-flex items-center px-3 py-1 min-h-[36px] rounded-full bg-[#1F090E]/85 backdrop-blur-md border border-[#C5A46D]/55 text-[#F8E4B4] text-[11px] sm:text-sm font-serif shadow-lg max-w-[48%] truncate">
          प्रिय {salutation} ❤️
        </span>
      </div>

      {/* Centered Aspect-Preserving Cinema Video Frame */}
      <div className="relative z-20 min-h-0 min-w-0 w-full h-full flex items-center justify-center px-3 sm:px-8 py-2 overflow-hidden">
        <div className="relative flex items-center justify-center w-full h-full max-w-[440px] sm:max-w-4xl max-h-[calc(100dvh-8.5rem)] rounded-2xl overflow-hidden border border-[#C5A46D]/50 bg-[#140408] shadow-[0_24px_65px_rgba(0,0,0,0.65)]">
          <video
            ref={videoRef}
            src="/assets/shubh-aarambh.mp4"
            poster="/assets/hero-bg.webp"
            autoPlay
            muted
            playsInline
            preload="metadata"
            onPlay={() => {
              setIsPlaying(true);
              setAutoplayBlocked(false);
            }}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleFinish}
            onError={handleFinish}
            className="block w-full h-full object-contain"
          />

          {/* Subtle Playback Progress Strip */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#F8F3E9]/15"
            aria-hidden="true"
          >
            <div
              className="h-full bg-gradient-to-r from-[#C5A46D] via-[#F5DC9B] to-[#C5A46D] transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Fallback Play Overlay if Mobile Browser Blocks Autoplay */}
          {autoplayBlocked && !isPlaying && (
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label="Play Shubh Aarambh video"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#1B060B]/55 backdrop-blur-[2px] text-[#F8F3E9] cursor-pointer"
            >
              <span className="w-16 h-16 rounded-full bg-[#711F2C]/90 border-2 border-[#E7CE9B] flex items-center justify-center shadow-2xl">
                <Play className="w-7 h-7 text-[#F8E4B4] fill-[#F8E4B4] ml-0.5" />
              </span>
              <span className="font-serif text-sm text-[#F8E4B4]">शुभ आरंभ वीडियो चलाएँ</span>
            </button>
          )}
        </div>
      </div>

      {/* Bottom Safe-Area Controls Bar */}
      <div className="relative z-30 w-full flex items-center justify-between gap-3 px-3 sm:px-7 pb-[max(0.95rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={togglePlayPause}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#1F090E]/80 backdrop-blur-md border border-[#C5A46D]/55 text-[#F8F3E9] text-xs sm:text-sm font-serif hover:bg-[#711F2C] transition-colors cursor-pointer shadow-lg"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 text-[#E7CE9B]" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-[#E7CE9B] fill-[#E7CE9B]" />
              <span>Play</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleFinish}
          className="group inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-full bg-[#F8F3E9]/95 backdrop-blur-md border border-[#C5A46D]/75 text-[#711F2C] text-xs sm:text-sm font-serif font-medium shadow-[0_12px_30px_rgba(0,0,0,0.35)] hover:bg-[#711F2C] hover:text-[#F8F3E9] transition-all duration-300 cursor-pointer"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  );
}
