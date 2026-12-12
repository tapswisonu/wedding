import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Calendar, Film, MapPin } from 'lucide-react';
import { COUPLE } from '../data/weddingData';
import { useCountdown } from '../hooks/useCountdown';
import { CardFloralEmbossing, CornerFloralLantern, TornPaperEdge } from './OrnamentalMotifs';

const HERO_REEL_FRAMES = [
  {
    src: '/images/hero-palace.jpg',
    alt: 'झूमरों और गेंदे के फूलों से सजा शाही भारतीय विवाह आँगन',
    fromScale: 1.04,
    toScale: 1.13,
    toX: -10,
  },
  {
    src: '/images/event-wedding.jpg',
    alt: 'पावन पुष्प मंडप में हाथ थामे शाही वर और वधू',
    fromScale: 1.11,
    toScale: 1.03,
    toX: 10,
  },
  {
    src: '/images/gallery-prewedding.jpg',
    alt: 'महल के मेहराबों तले साथ चलते स्वप्निल और तपस्वी',
    fromScale: 1.04,
    toScale: 1.12,
    toX: -8,
  },
  {
    src: '/images/event-reception.jpg',
    alt: 'क्रिस्टल झूमरों और दीपों से सजा भव्य रिसेप्शन हॉल',
    fromScale: 1.1,
    toScale: 1.02,
    toX: 8,
  },
];

function HeroGanpatiEmblem() {
  return (
    <img
      src="/assets/ganesha-emblem.webp"
      alt="श्री गणेशाय नमः"
      className="w-12 sm:w-14 h-auto mx-auto drop-shadow-sm"
    />
  );
}

export default function HeroSection() {
  const { days, hours, minutes, seconds, isToday } = useCountdown(COUPLE.weddingDateIso);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % HERO_REEL_FRAMES.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const currentFrame = HERO_REEL_FRAMES[frameIndex];

  const units = [
    { label: 'दिन', value: days },
    { label: 'घंटे', value: hours },
    { label: 'मिनट', value: minutes },
    { label: 'सेकंड', value: seconds },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#FBF0E4] text-[#55402E] pt-24 pb-20"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={currentFrame.src}
          initial={{ opacity: 0, scale: currentFrame.fromScale, x: 0 }}
          animate={{ opacity: 1, scale: currentFrame.toScale, x: currentFrame.toX }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.6, ease: 'easeInOut' },
            scale: { duration: 6.5, ease: 'linear' },
            x: { duration: 6.5, ease: 'linear' },
          }}
          className="absolute inset-0"
        >
          <img
            src={currentFrame.src}
            alt={currentFrame.alt}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      <div
        className="absolute inset-0 bg-gradient-to-b from-[#FDF4EA]/92 via-[#F8DFCD]/74 to-[#E8C5B0]/58"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,250,242,0.9)_0%,rgba(249,224,204,0.35)_60%,rgba(113,31,44,0.18)_100%)]"
        aria-hidden="true"
      />

      <CornerFloralLantern side="left" className="absolute top-12 sm:top-14 left-0 z-10" />
      <CornerFloralLantern side="right" className="absolute top-12 sm:top-14 right-0 z-10" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="mb-2"
        >
          <HeroGanpatiEmblem />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="font-serif text-sm sm:text-base tracking-[0.14em] text-[#55402E]/90 mb-3"
        >
          पावन शुभ विवाह निमंत्रण
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-7xl md:text-8xl font-normal tracking-tight leading-[1.14] text-[#711F2C]"
        >
          <span className="block">{COUPLE.groomFormal}</span>
          <span className="block my-2 font-serif text-2xl sm:text-3xl text-[#C5A46D]">परिणय</span>
          <span className="block">{COUPLE.brideFormal}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6 }}
          className="mt-4 font-serif italic text-lg sm:text-2xl text-[#55402E]"
        >
          “{COUPLE.tagline}”
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.72 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm sm:text-base font-serif text-[#711F2C]"
        >
          <span className="inline-flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#B68B4C]" />
            {COUPLE.weddingDateDisplay}
          </span>
          <span className="hidden sm:inline text-[#B68B4C]">•</span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#B68B4C]" />
            {COUPLE.venueName}, {COUPLE.city}
          </span>
        </motion.div>

        {/* Real Embossed Card Countdown Tiles */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.88 }}
          className="mt-7 w-full max-w-xl"
        >
          {isToday ? (
            <div className="relative px-6 py-5 rounded-2xl real-embossed-card overflow-hidden">
              <CardFloralEmbossing />
              <p className="relative z-10 font-display text-2xl sm:text-3xl text-[#711F2C]">
                आज हमारा शुभ विवाह दिवस है!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
              {units.map((item) => (
                <div
                  key={item.label}
                  className="relative rounded-2xl real-embossed-card px-2 py-3 sm:px-4 sm:py-4 overflow-hidden"
                >
                  <div className="font-display text-2xl sm:text-4xl text-[#711F2C] tabular-nums">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <div className="mt-1 font-serif text-xs sm:text-sm text-[#9B7B45]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.02 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#invitation"
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#711F2C] text-[#F8F3E9] font-serif text-sm sm:text-base shadow-[0_14px_30px_rgba(113,31,44,0.28)] hover:bg-[#570E19] hover:-translate-y-0.5 transition-all duration-300"
          >
            विवाह उत्सव देखें
            <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
          <a
            href="#rsvp"
            className="inline-flex items-center px-7 py-3.5 rounded-full border border-[#711F2C]/45 bg-[#FDF8F4]/85 backdrop-blur-md text-[#711F2C] font-serif text-sm sm:text-base hover:bg-[#FDF8F4] transition-all duration-300"
          >
            उपस्थिति दर्ज करें
          </a>
        </motion.div>

        <div className="mt-5 flex items-center gap-2" aria-label="विवाह चलचित्र दृश्य">
          <Film className="w-3.5 h-3.5 text-[#711F2C]/70 mr-1" aria-hidden="true" />
          {HERO_REEL_FRAMES.map((frame, i) => (
            <button
              key={frame.src}
              type="button"
              onClick={() => setFrameIndex(i)}
              aria-label={`दृश्य ${i + 1} देखें`}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                i === frameIndex ? 'w-7 bg-[#711F2C]' : 'w-2 bg-[#711F2C]/30 hover:bg-[#711F2C]/65'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 z-20 flex flex-col items-center">
        <a
          href="#blessings"
          className="mb-1 font-serif text-xs tracking-[0.18em] text-[#55402E]/85 hover:text-[#711F2C] transition-colors"
        >
          नीचे स्क्रॉल करें
        </a>
        <TornPaperEdge fill="#3B0D15" />
      </div>
    </section>
  );
}
