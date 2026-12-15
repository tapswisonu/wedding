import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { VolumeX } from 'lucide-react';

const BAR_HEIGHTS = [
  ['35%', '85%', '45%', '35%'],
  ['75%', '35%', '95%', '75%'],
  ['50%', '95%', '40%', '50%'],
  ['80%', '45%', '85%', '80%'],
];

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const buttonRef = useRef(null);
  const manualPauseRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || manualPauseRef.current) return false;

    try {
      audio.volume = 0.65;
      await audio.play();
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    let unlocked = false;
    const handleUnlock = async (event) => {
      if (unlocked || manualPauseRef.current) return;
      if (buttonRef.current && event.target instanceof Node && buttonRef.current.contains(event.target)) {
        return;
      }
      const started = await tryPlay();
      if (started) {
        unlocked = true;
        window.removeEventListener('pointerdown', handleUnlock);
        window.removeEventListener('keydown', handleUnlock);
      }
    };

    tryPlay().then((started) => {
      if (started) {
        unlocked = true;
      } else {
        window.addEventListener('pointerdown', handleUnlock, { passive: true });
        window.addEventListener('keydown', handleUnlock, { passive: true });
      }
    });

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      window.removeEventListener('pointerdown', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
    };
  }, [tryPlay]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      manualPauseRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    manualPauseRef.current = false;
    try {
      audio.volume = 0.65;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/wedding-song.mp3"
        loop
        preload="auto"
      />

      <motion.button
        ref={buttonRef}
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'संगीत बंद करें' : 'विवाह गीत चलाएँ'}
        aria-pressed={isPlaying}
        title={isPlaying ? 'संगीत बंद करें' : 'संगीत चलाएँ'}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.07 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        transition={{ duration: 0.35 }}
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A46D]/80 bg-[#F8F3E9]/95 text-[#711F2C] shadow-[0_8px_24px_rgba(85,64,46,0.22)] backdrop-blur-md transition-colors hover:border-[#711F2C] hover:bg-[#FFFDF8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
      >
        {isPlaying ? (
          <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
            {BAR_HEIGHTS.map((keyframes, idx) => (
              <motion.span
                key={idx}
                className="w-[3px] rounded-full bg-[#711F2C]"
                animate={
                  shouldReduceMotion
                    ? { height: idx % 2 === 0 ? '55%' : '85%' }
                    : { height: keyframes }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 0.85 + idx * 0.14,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                }
                style={{ height: idx % 2 === 0 ? '60%' : '90%' }}
              />
            ))}
          </span>
        ) : (
          <VolumeX className="h-5 w-5 text-[#711F2C]" aria-hidden="true" />
        )}
      </motion.button>
    </>
  );
}
