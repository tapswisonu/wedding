import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, CalendarPlus, Check, Clock, MapPin, RotateCcw } from 'lucide-react';
import { COUPLE, FAMILY_INVITE, WEDDING_EVENTS } from '../data/weddingData';
import { CardFloralEmbossing, CornerFloralLantern, TornPaperEdge } from './OrnamentalMotifs';

/**
 * Crimson Handmade Velvet-Fiber "Save The Date" section with gold flecks and circular crimson-gold PULL seal.
 */
export function SaveTheDateCrimsonSection({ onDownloadIcs }) {
  const [revealed, setRevealed] = useState(false);

  const goldFlecks = Array.from({ length: 24 }).map((_, i) => ({
    id: i,
    left: `${(i * 13 + 5) % 94}%`,
    top: `${(i * 19 + 8) % 88}%`,
    size: 2 + (i % 3) * 1.5,
  }));

  return (
    <div className="relative w-full crimson-handmade-paper text-[#FDF8F4] pt-16 pb-20 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <TornPaperEdge fill="#FDF7F3" flip className="absolute top-0 inset-x-0 z-10" />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {goldFlecks.map((f) => (
          <span
            key={f.id}
            style={{ left: f.left, top: f.top, width: f.size, height: f.size }}
            className="absolute rounded-full bg-[#E6C77E]/45 rotate-45"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="font-serif italic text-xl sm:text-2xl text-[#E7CE9B]">एक मधुर सरप्राइज़</p>
        <h3 className="font-display text-4xl sm:text-5xl text-[#FFFFFF] mt-1">शुभ तिथि सहेजें</h3>
        <p className="mt-3 text-sm sm:text-base text-[#F3E6DA]/90 max-w-lg mx-auto font-light leading-relaxed">
          इस मोहर के पीछे वह पावन तिथि छिपी है जो हमारे अनंत साथ की शुरुआत करेगी। नीचे खींचें या स्पर्श करें।
        </p>

        {/* Real Embossed Parchment Card with Gold String & Crimson/Gold Seal */}
        <div className="mt-10 mx-auto w-full max-w-[540px] min-h-[270px] rounded-2xl real-embossed-card p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden">
          <CardFloralEmbossing />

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
                  aria-label="शुभ तिथि देखने के लिए नीचे खींचें या स्पर्श करें"
                  className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#8F1926] via-[#6D0E1B] to-[#4A0710] border-[3px] border-[#DFBC76] shadow-[0_14px_30px_rgba(68,9,17,0.45)] flex flex-col items-center justify-center cursor-grab active:cursor-grabbing select-none"
                >
                  <span
                    className="pointer-events-none absolute inset-1.5 rounded-full border border-[#F5DDA7]/55"
                    aria-hidden="true"
                  />
                  <svg viewBox="0 0 32 16" className="w-6 h-3 text-[#F5DDA7] mb-0.5" fill="none" aria-hidden="true">
                    <path d="M16 2 C18 6 18 10 16 13 C14 10 14 6 16 2 Z" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M16 13 C11 12 8 8 9 4 C13 6 15 9 16 13 Z" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M16 13 C21 12 24 8 23 4 C19 6 17 9 16 13 Z" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                  <span className="font-display text-lg sm:text-xl text-[#F8E4B4]">
                    खोलें
                  </span>
                  <svg viewBox="0 0 32 10" className="w-5 h-2 text-[#F5DDA7] mt-0.5" fill="currentColor" aria-hidden="true">
                    <circle cx="16" cy="5" r="2" />
                    <circle cx="9" cy="5" r="1.2" />
                    <circle cx="23" cy="5" r="1.2" />
                  </svg>
                </motion.button>

                <p className="mt-5 font-serif text-xs sm:text-sm text-[#711F2C]">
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
                className="relative z-10 text-center space-y-3 py-2"
              >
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

      <TornPaperEdge fill="#FDF8F4" className="absolute bottom-0 inset-x-0 z-10" />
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
                  href="#rsvp"
                  className="mt-5 block w-full text-center py-2.5 rounded-full bg-[#711F2C] text-[#F8F3E9] font-serif text-xs sm:text-sm hover:bg-[#53141E] transition-colors"
                >
                  समारोह हेतु स्वीकृति भेजें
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
 * "Meet The Couple" in Hindi with Corner Floral Lanterns & Real Embossed Polaroid Card.
 */
export function MeetTheCoupleShowcase() {
  const bulbs = [10, 26, 42, 58, 74, 90];

  return (
    <div className="relative mt-16 sm:mt-20 pt-16 pb-6 border-t border-[#C5A46D]/25">
      <CornerFloralLantern side="left" className="hidden sm:block absolute top-4 left-0 opacity-90" />
      <CornerFloralLantern side="right" className="hidden sm:block absolute top-4 right-0 opacity-90" />

      <div className="relative z-10 text-center max-w-xl mx-auto">
        <p className="font-serif italic text-xl sm:text-2xl text-[#B68B4C]">आइए जानें हमारे बारे में</p>
        <h3 className="font-display text-4xl sm:text-5xl text-[#711F2C] mt-1">वर-वधू परिचय</h3>
        <p className="mt-3 text-sm text-[#55402E]">
          दो दिल, एक सुंदर जीवन यात्रा।
          <span className="block mt-1 font-semibold text-[#711F2C]">{COUPLE.hashtag}</span>
        </p>
      </div>

      <div className="relative z-10 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Groom Embossed Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-4 relative rounded-3xl real-embossed-card p-6 sm:p-7 text-center flex flex-col items-center overflow-hidden"
        >
          <CardFloralEmbossing />
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full p-1.5 border-2 border-[#C5A46D]/70 bg-[#FDF8F4] shadow-[0_18px_40px_rgba(85,64,46,0.12)] overflow-hidden">
              <img
                src="/images/gallery-prewedding.jpg"
                alt={COUPLE.groomFull}
                loading="lazy"
                className="w-full h-full object-cover object-top rounded-full"
              />
            </div>
            <span className="mt-5 font-serif text-xs tracking-[0.18em] text-[#9B7B45]">
              वर (आयुष्मान)
            </span>
            <h4 className="font-display text-3xl text-[#711F2C] mt-1">{COUPLE.groomFormal}</h4>
            <p className="mt-1.5 text-xs sm:text-sm text-[#711F2C] font-medium max-w-xs">
              {FAMILY_INVITE.hostsTop}
            </p>
            <p className="mt-1 text-xs text-[#55402E] max-w-xs">
              {COUPLE.groomAddress}
            </p>
          </div>
        </motion.div>

        {/* Center Warm Fairy-Light Polaroid Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-4 relative py-6 flex flex-col items-center"
        >
          <div className="relative w-full max-w-[300px] h-8 -mb-3 z-20" aria-hidden="true">
            <svg viewBox="0 0 300 32" className="w-full h-full overflow-visible">
              <path d="M0 8 Q150 28 300 8" stroke="#755C48" strokeWidth="1.2" fill="none" />
              {bulbs.map((x, idx) => (
                <g key={x} transform={`translate(${x * 3}, ${14 + (idx === 2 || idx === 3 ? 4 : 0)})`}>
                  <motion.circle
                    r="11"
                    fill="#FFE082"
                    animate={{ opacity: [0.3, 0.75, 0.35, 0.78, 0.3] }}
                    transition={{ duration: 2.2, delay: idx * 0.25, repeat: Infinity }}
                  />
                  <rect x="-2.5" y="-6" width="5" height="4" rx="1" fill="#8C735B" />
                  <ellipse cx="0" cy="2" rx="4" ry="5.5" fill="#FFF8DC" stroke="#FBBF24" strokeWidth="1" />
                </g>
              ))}
            </svg>
          </div>

          <motion.div
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="relative -rotate-2 transition-transform duration-500 real-embossed-card p-3 pb-7 rounded-2xl max-w-[290px] w-full overflow-hidden"
          >
            <CardFloralEmbossing />
            <div className="relative z-10 aspect-[4/5] rounded-xl overflow-hidden border border-[#C5A46D]/35">
              <img
                src="/images/event-wedding.jpg"
                alt="स्वप्निल और तपस्वी के विवाह का पावन पल"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="relative z-10 mt-4 text-center font-serif italic text-base text-[#711F2C]">
              “दो आत्माएँ, एक सुंदर यात्रा — पावन मंत्रों और मोगरे की जयमाला में बँधी हुई।”
            </p>
          </motion.div>
        </motion.div>

        {/* Bride Embossed Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-4 relative rounded-3xl real-embossed-card p-6 sm:p-7 text-center flex flex-col items-center overflow-hidden"
        >
          <CardFloralEmbossing />
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full p-1.5 border-2 border-[#C5A46D]/70 bg-[#FDF8F4] shadow-[0_18px_40px_rgba(85,64,46,0.12)] overflow-hidden">
              <img
                src="/images/story-proposal.jpg"
                alt={COUPLE.brideFull}
                loading="lazy"
                className="w-full h-full object-cover object-top rounded-full"
              />
            </div>
            <span className="mt-5 font-serif text-xs tracking-[0.18em] text-[#9B7B45]">
              वधू (सौभाग्यवती)
            </span>
            <h4 className="font-display text-3xl text-[#711F2C] mt-1">{COUPLE.brideFormal}</h4>
            <p className="mt-1.5 text-xs sm:text-sm text-[#711F2C] font-medium max-w-xs">
              {FAMILY_INVITE.hostsBottom}
            </p>
            <p className="mt-1 text-xs text-[#55402E] max-w-xs">
              {COUPLE.brideAddress}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
