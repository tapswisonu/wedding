import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, CalendarPlus, Check, Clock, MapPin, RotateCcw } from 'lucide-react';
import { COUPLE, FAMILY_INVITE, WEDDING_EVENTS } from '../data/weddingData';
import {
  CardFloralEmbossing,
  CornerFloralLantern,
  MonogramWaxStamp,
  RoyalCirclePortrait,
  TornPaperEdge,
} from './OrnamentalMotifs';

/**
 * Crimson Handmade Velvet-Fiber "Save The Date" section using `/assets/red-bg.webp` and `/assets/pull-seal.webp`.
 */
export function SaveTheDateCrimsonSection({ onDownloadIcs }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="relative w-full crimson-handmade-paper text-[#FDF8F4] pt-16 pb-20 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <TornPaperEdge fill="#FDF7F3" flip className="absolute top-0 inset-x-0 z-10" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="font-serif italic text-xl sm:text-2xl text-[#E7CE9B]">एक मधुर सरप्राइज़</p>
        <h3 className="font-display text-4xl sm:text-5xl text-[#FFFFFF] mt-1">शुभ तिथि सहेजें</h3>
        <p className="mt-3 text-sm sm:text-base text-[#F3E6DA]/90 max-w-lg mx-auto font-light leading-relaxed">
          इस मोहर के पीछे वह पावन तिथि छिपी है जो हमारे अनंत साथ की शुरुआत करेगी। नीचे खींचें या स्पर्श करें।
        </p>

        {/* Golden Botanical Frame Card (`/assets/pull-card-frame.jpg`) with Gold String & `/assets/pull-seal.webp` */}
        <div className="mt-8 sm:mt-10 mx-auto w-full max-w-[560px] min-h-[260px] sm:min-h-[345px] rounded-2xl bg-[#FDFBF7] shadow-[0_24px_55px_rgba(38,5,11,0.45)] border border-[#C5A46D]/60 px-6 py-8 sm:px-14 sm:py-12 flex flex-col items-center justify-center relative overflow-hidden">
          <img
            src="/assets/pull-card-frame.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-fill select-none pointer-events-none"
          />

          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.div
                key="sealed-pull"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 flex flex-col items-center pt-4 pb-2"
              >
                <span
                  className="w-[1.5px] h-10 bg-gradient-to-b from-[#C5A46D] to-[#9B7340] -mt-10 mb-1"
                  aria-hidden="true"
                />

                <motion.button
                  type="button"
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 72 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.y > 26) setRevealed(true);
                  }}
                  onClick={() => setRevealed(true)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="शुभ तिथि देखने के लिए नीचे खींचें या PULL मोहर पर स्पर्श करें"
                  className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                >
                  <img
                    src="/assets/pull-seal.webp"
                    alt="PULL"
                    className="w-full h-full object-contain drop-shadow-[0_14px_26px_rgba(68,9,17,0.45)] pointer-events-none"
                  />
                </motion.button>

                <p className="mt-4 font-serif text-xs sm:text-sm text-[#711F2C]">
                  नीचे खींचें या मोहर पर स्पर्श करें
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="revealed-date"
                initial={{ opacity: 0, scale: 0.94, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 text-center space-y-2.5 py-2 flex flex-col items-center"
              >
                <MonogramWaxStamp size="sm" />
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#711F2C] font-serif text-xs text-[#F8E4B4]">
                  <Check className="w-3 h-3" />
                  शुभ विवाह तिथि
                </span>
                <h4 className="font-display text-3xl sm:text-4xl text-[#711F2C]">
                  शुक्रवार, {COUPLE.weddingDateDisplay}
                </h4>
                <p className="text-xs sm:text-sm text-[#55402E]">
                  {COUPLE.venueName}, {COUPLE.city}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={onDownloadIcs}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#711F2C] text-[#F8F3E9] font-serif text-xs hover:bg-[#53141E] transition-colors cursor-pointer"
                  >
                    <CalendarPlus className="w-3.5 h-3.5 text-[#E7CE9B]" />
                    कैलेंडर में जोड़ें
                  </button>
                  <button
                    type="button"
                    onClick={() => setRevealed(false)}
                    aria-label="मोहर पुनः बंद करें"
                    className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-full border border-[#711F2C]/40 text-[#711F2C] font-serif text-xs hover:bg-[#711F2C]/10 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    पुनः बंद करें
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <TornPaperEdge fill="#FDF7F3" className="absolute bottom-0 inset-x-0 z-10" />
    </div>
  );
}

/**
 * Interactive "Wedding Functions" Booklet Card styled like a real embossed floral wedding card.
 */
export function WeddingFunctionsBookletCard() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="text-center mb-6 max-w-md">
        <p className="font-serif italic text-lg text-[#9B7B45]">समारोह पुस्तिका</p>
        <h3 className="font-display text-3xl sm:text-4xl text-[#711F2C]">मांगलिक कार्यक्रम</h3>
        <p className="mt-2 text-sm text-[#55402E] font-light">
          विवाह की सभी रस्मों का पूर्ण विवरण देखने के लिए निमंत्रण पत्रिका पर स्पर्श करें।
        </p>
      </div>

      <div className="w-full max-w-[440px] perspective-[1200px]">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="cover"
              type="button"
              onClick={() => setOpened(true)}
              initial={{ opacity: 0, rotateY: -12 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="relative w-full text-center rounded-2xl real-embossed-card px-7 py-9 cursor-pointer group overflow-hidden"
            >
              <CardFloralEmbossing variant="full" />

              <div className="relative z-10">
                <img
                  src="/assets/ganesha-emblem.webp"
                  alt="श्री गणेशाय नमः"
                  loading="lazy"
                  className="w-12 h-auto mx-auto"
                />

                <h4 className="mt-3 font-display text-3xl text-[#711F2C]">मांगलिक कार्यक्रम</h4>
                <p className="mt-1 text-xs text-[#755C48]">हर समारोह में आपकी उपस्थिति सादर प्रार्थनीय है।</p>

                <div className="my-5 h-[1px] bg-[#C5A46D]/45" />

                <ul className="space-y-2.5 text-left text-xs sm:text-sm text-[#55402E]">
                  {WEDDING_EVENTS.map((ev) => (
                    <li key={ev.id} className="flex items-baseline gap-2">
                      <span className="font-medium text-[#711F2C] shrink-0">{ev.name}</span>
                      <span className="flex-1 border-b border-dotted border-[#C5A46D]/50" />
                      <span className="text-xs text-[#755C48] shrink-0">{ev.date}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 inline-flex items-center justify-center gap-2 w-full py-3 rounded-full border border-[#C5A46D]/65 font-serif text-xs sm:text-sm text-[#711F2C] group-hover:bg-[#711F2C] group-hover:text-[#F8F3E9] group-hover:border-[#711F2C] transition-colors">
                  <BookOpen className="w-3.5 h-3.5" />
                  पत्रिका खोलने के लिए स्पर्श करें
                </div>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="inside"
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full rounded-2xl real-embossed-card p-6 sm:p-8 overflow-hidden"
            >
              <CardFloralEmbossing />

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-[#C5A46D]/30 pb-3 mb-4">
                  <h4 className="font-display text-2xl text-[#711F2C]">समारोह विवरण</h4>
                  <button
                    type="button"
                    onClick={() => setOpened(false)}
                    className="text-xs font-serif text-[#9B7B45] hover:text-[#711F2C] cursor-pointer"
                  >
                    पत्रिका बंद करें
                  </button>
                </div>

                <div className="space-y-3.5 text-left">
                  {WEDDING_EVENTS.map((ev) => (
                    <div key={ev.id} className="pb-2.5 border-b border-[#C5A46D]/20 last:border-none last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-serif text-lg font-medium text-[#711F2C]">{ev.name}</span>
                        <span className="text-[11px] font-medium text-[#9B7B45]">{ev.date}</span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#55402E]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#C5A46D]" />
                          {ev.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#C5A46D]" />
                          {ev.venue.split(',')[0]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <a
                  href="#location"
                  className="mt-5 block w-full text-center py-2.5 rounded-full bg-[#711F2C] text-[#F8F3E9] font-serif text-xs sm:text-sm hover:bg-[#53141E] transition-colors"
                >
                  विवाह स्थल एवं दिशा-निर्देश देखें
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * "Meet The Couple" in exact 2-column circular portrait layout matching Screenshot 2:
 * Top & bottom corner floral garlands, side-by-side RoyalCirclePortrait frames directly on damask backdrop,
 * and delicate centered floral divider between Groom & Bride.
 */
export function MeetTheCoupleShowcase() {
  return (
    <div className="relative mt-16 sm:mt-24 pt-12 pb-20 sm:pb-24">
      {/* Top Corner Floral Lanterns */}
      <CornerFloralLantern side="left" className="hidden sm:block absolute top-0 left-0 opacity-95" />
      <CornerFloralLantern side="right" className="hidden sm:block absolute top-0 right-0 opacity-95" />

      {/* Bottom Corner Botanical Garlands */}
      <img
        src="/assets/corner-floral.webp"
        alt=""
        aria-hidden="true"
        className="hidden sm:block pointer-events-none select-none absolute bottom-0 left-0 w-36 lg:w-44 scale-y-[-1] opacity-90"
      />
      <img
        src="/assets/corner-floral.webp"
        alt=""
        aria-hidden="true"
        className="hidden sm:block pointer-events-none select-none absolute bottom-0 right-0 w-36 lg:w-44 scale-[-1] opacity-90"
      />

      <div className="relative z-10 text-center max-w-xl mx-auto px-4">
        <p className="font-serif italic text-xl sm:text-2xl text-[#B68B4C]">आइए जानें हमारे बारे में</p>
        <h3 className="font-display text-4xl sm:text-5xl text-[#711F2C] mt-1">वर-वधू परिचय</h3>
        <p className="mt-3 text-sm text-[#55402E]">
          दो दिल, एक सुंदर जीवन यात्रा।
          <span className="block mt-1 font-semibold text-[#711F2C]">{COUPLE.hashtag}</span>
        </p>
      </div>

      {/* Side-by-Side Royal Diamond-Gold Circular Portraits directly on Damask Backdrop */}
      <div className="relative z-10 mt-12 max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-11 gap-10 md:gap-4 items-center">
        {/* Groom */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="md:col-span-5 group text-center flex flex-col items-center"
        >
          <RoyalCirclePortrait
            src="/images/groom.jpg"
            alt={COUPLE.groomFull}
            sizeClass="w-52 h-52 sm:w-72 sm:h-72"
            objectPosition="object-[50%_12%]"
          />
          <span className="mt-5 font-serif text-xs tracking-[0.22em] uppercase text-[#9B7B45]">
            वर (आयुष्मान)
          </span>
          <h4 className="font-display text-3xl sm:text-4xl text-[#711F2C] mt-1">
            {COUPLE.groomFormal}
          </h4>
          <p className="mt-1.5 text-xs sm:text-sm text-[#711F2C] font-medium">
            {FAMILY_INVITE.hostsTop}
          </p>
          <p className="mt-1 text-xs text-[#55402E] max-w-xs">
            {COUPLE.groomAddress}
          </p>
        </motion.div>

        {/* Center Delicate Floral & Vertical Hairline Divider matching Screenshot 2 */}
        <div className="hidden md:flex md:col-span-1 flex-col items-center justify-center h-64" aria-hidden="true">
          <span className="w-[1px] flex-1 bg-gradient-to-b from-transparent to-[#C5A46D]/45" />
          <svg viewBox="0 0 36 36" className="w-7 h-7 my-3 text-[#C5A46D]" fill="none">
            <circle cx="18" cy="18" r="2.8" fill="currentColor" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx={18 + Math.cos((deg * Math.PI) / 180) * 8}
                cy={18 + Math.sin((deg * Math.PI) / 180) * 8}
                rx="3.2"
                ry="1.8"
                transform={`rotate(${deg} ${18 + Math.cos((deg * Math.PI) / 180) * 8} ${18 + Math.sin((deg * Math.PI) / 180) * 8})`}
                stroke="currentColor"
                strokeWidth="1"
              />
            ))}
          </svg>
          <span className="w-[1px] flex-1 bg-gradient-to-t from-transparent to-[#C5A46D]/45" />
        </div>

        {/* Bride */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="md:col-span-5 group text-center flex flex-col items-center"
        >
          <RoyalCirclePortrait
            src="/images/bride.jpg"
            alt={COUPLE.brideFull}
            sizeClass="w-52 h-52 sm:w-72 sm:h-72"
            objectPosition="object-[50%_18%]"
          />
          <span className="mt-5 font-serif text-xs tracking-[0.22em] uppercase text-[#9B7B45]">
            वधू (सौभाग्यवती)
          </span>
          <h4 className="font-display text-3xl sm:text-4xl text-[#711F2C] mt-1">
            {COUPLE.brideFormal}
          </h4>
          <p className="mt-1.5 text-xs sm:text-sm text-[#711F2C] font-medium">
            {FAMILY_INVITE.hostsBottom}
          </p>
          <p className="mt-1 text-xs text-[#55402E] max-w-xs">
            {COUPLE.brideAddress}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
