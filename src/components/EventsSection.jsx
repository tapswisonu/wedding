import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
} from 'lucide-react';
import { COUPLE, WEDDING_EVENTS } from '../data/weddingData';
import { GoldDiamondDivider, SectionHeading } from './OrnamentalMotifs';

function downloadEventIcs(event) {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Swapnil & Tapswi Wedding//HI',
    'BEGIN:VEVENT',
    `UID:${event.id}-swapnil-tapswi@wedding`,
    'DTSTAMP:20261214T120000Z',
    'DTSTART:20270507T130000Z',
    'DTEND:20270507T180000Z',
    `SUMMARY:${event.name} — ${COUPLE.groomFormal} परिणय ${COUPLE.brideFormal}`,
    `LOCATION:${event.venue}, ${event.address}`,
    `DESCRIPTION:${event.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-swapnil-tapswi.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Interactive 3D Animated Wedding Functions Book matching the reference cover & 2-page spread.
 */
export default function EventsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalPages = WEDDING_EVENTS.length;
  const activeEvent = WEDDING_EVENTS[pageIndex];

  const handleOpenBook = () => {
    setPageIndex(0);
    setDirection(1);
    setIsBookOpen(true);
  };

  const handleCloseBook = () => {
    setIsBookOpen(false);
  };

  const goNext = () => {
    if (pageIndex < totalPages - 1) {
      setDirection(1);
      setPageIndex((p) => p + 1);
    } else {
      handleCloseBook();
    }
  };

  const goPrev = () => {
    if (pageIndex > 0) {
      setDirection(-1);
      setPageIndex((p) => p - 1);
    } else {
      handleCloseBook();
    }
  };

  const pageLabel = String(pageIndex + 1).padStart(2, '0');
  const totalLabel = String(totalPages).padStart(2, '0');

  return (
    <section
      id="events"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 damask-backdrop border-y border-[#C5A46D]/25 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="पावन रस्में एवं मांगलिक कार्यक्रम"
          title="विवाह कार्यक्रम"
          subtitle="हमारी शाही विवाह पुस्तिका खोलें और हर पावन रस्म का शुभ समय व स्थान जानें।"
        />

        <div className="mt-12 sm:mt-14 flex flex-col items-center">
          <div className="w-full flex justify-center" style={{ perspective: '1800px' }}>
            <AnimatePresence mode="wait">
              {!isBookOpen ? (
                /* CLOSED HARDCOVER BOOK (matches Screenshot 1) */
                <motion.button
                  key="book-cover"
                  type="button"
                  onClick={handleOpenBook}
                  initial={{ opacity: 0, rotateY: -22, scale: 0.96 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: -85, scale: 0.95 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="group relative w-full max-w-[430px] rounded-r-2xl rounded-l-md crimson-handmade-paper text-[#FDF8F4] shadow-[0_30px_75px_rgba(67,16,24,0.38),-8px_0_18px_rgba(40,6,12,0.3)] border border-[#DFBC76]/55 p-5 sm:p-7 text-center overflow-hidden cursor-pointer"
                >
                  {/* Realistic Book Spine Highlight on Left Edge */}
                  <span
                    className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#2D050B]/80 via-[#8E2030]/40 to-transparent border-r border-[#F5DDA7]/20"
                    aria-hidden="true"
                  />

                  {/* Hanging Lantern on Top-Right Cover */}
                  <img
                    src="/assets/lantern.webp"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 right-3 w-11 sm:w-14 h-auto opacity-95 drop-shadow-md"
                  />

                  {/* Floral Corner Blooms */}
                  <img
                    src="/assets/corner-floral.webp"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 w-28 sm:w-32 opacity-90"
                  />
                  <img
                    src="/assets/corner-floral.webp"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 w-28 sm:w-32 scale-y-[-1] opacity-90"
                  />
                  <img
                    src="/assets/corner-floral.webp"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 w-28 sm:w-32 scale-[-1] opacity-90"
                  />

                  {/* Ornate Gold Arched Mehrab Frame */}
                  <div className="relative z-10 rounded-xl border border-[#DFBC76]/60 px-5 py-8 sm:px-7 sm:py-9 bg-[#4F0914]/35 backdrop-blur-[1px]">
                    <img
                      src="/assets/ganesha-emblem.webp"
                      alt="श्री गणेशाय नमः"
                      className="w-11 sm:w-14 h-auto mx-auto brightness-200 contrast-125 sepia drop-shadow"
                    />

                    <h3 className="mt-3 font-display text-3xl sm:text-4xl text-[#FCECC4]">
                      विवाह कार्यक्रम
                    </h3>
                    <p className="mt-1.5 font-serif text-xs sm:text-sm text-[#F3E2CA]/90">
                      हर समारोह में आपकी उपस्थिति सादर प्रार्थनीय है।
                    </p>

                    <div className="my-5 h-[1px] bg-gradient-to-r from-transparent via-[#DFBC76]/70 to-transparent" />

                    {/* Dotted-leader Event Overview */}
                    <ul className="space-y-2.5 text-left text-xs sm:text-sm text-[#FAF0DF]">
                      {WEDDING_EVENTS.map((ev) => (
                        <li key={ev.id} className="flex items-baseline gap-2">
                          <span className="font-medium text-[#FCECC4] shrink-0">{ev.name}</span>
                          <span className="flex-1 border-b border-dotted border-[#DFBC76]/45" />
                          <span className="text-[11px] sm:text-xs text-[#F3DEC0] shrink-0">
                            {ev.date}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 inline-flex items-center justify-center gap-2.5 w-full py-3 rounded-full bg-[#3A060E]/85 border border-[#DFBC76]/75 font-serif text-xs sm:text-sm tracking-[0.08em] text-[#FCECC4] group-hover:bg-[#DFBC76] group-hover:text-[#4F0914] transition-colors duration-300 shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-[#DFBC76] group-hover:bg-[#4F0914]" />
                      खोलने के लिए स्पर्श करें
                    </div>
                  </div>
                </motion.button>
              ) : (
                /* OPENED 2-PAGE ANIMATED BOOK SPREAD (matches Screenshot 2) */
                <motion.div
                  key="book-open"
                  initial={{ opacity: 0, rotateY: 22, scale: 0.95 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: -20, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-[920px]"
                >
                  {/* Hardcover Red Outer Binding with Gold Corners */}
                  <div className="relative rounded-2xl crimson-handmade-paper p-2.5 sm:p-4 shadow-[0_34px_85px_rgba(67,16,24,0.34)] border border-[#DFBC76]/60">
                    {/* Gold Corner Tips */}
                    <span className="pointer-events-none absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-[#E5C170] rounded-tl-xl" aria-hidden="true" />
                    <span className="pointer-events-none absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-[#E5C170] rounded-tr-xl" aria-hidden="true" />
                    <span className="pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-[#E5C170] rounded-bl-xl" aria-hidden="true" />
                    <span className="pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-[#E5C170] rounded-br-xl" aria-hidden="true" />

                    {/* Inner Open 2-Page Spread */}
                    <div className="relative rounded-xl overflow-hidden bg-[#FAF3E6] shadow-inner">
                      {/* Center Book Spine Shadow */}
                      <div
                        className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-20 bg-gradient-to-r from-transparent via-[#7A5B3A]/25 to-transparent"
                        aria-hidden="true"
                      />

                      <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                          key={activeEvent.id}
                          custom={direction}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, rotateY: direction > 0 ? 14 : -14, x: direction > 0 ? 20 : -20 }
                          }
                          animate={{ opacity: 1, rotateY: 0, x: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, rotateY: direction > 0 ? -14 : 14, x: direction > 0 ? -20 : 20 }
                          }
                          transition={{ duration: prefersReducedMotion ? 0.25 : 0.48, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: 'center center' }}
                          className="grid grid-cols-1 md:grid-cols-2"
                        >
                          {/* LEFT PAGE: Event Number + Tilted Photo + Poetic Note */}
                          <div className="relative ivory-paper-texture p-5 sm:p-9 border-b md:border-b-0 md:border-r border-[#C5A46D]/35 flex flex-col justify-between min-h-[320px] md:min-h-[500px]">
                            <div
                              className="pointer-events-none absolute inset-3 rounded-lg border border-[#C5A46D]/35"
                              aria-hidden="true"
                            />

                            <div className="relative z-10 text-center flex flex-col items-center">
                              <GoldDiamondDivider className="mb-2" />
                              <p className="font-serif text-xs sm:text-sm tracking-[0.22em] text-[#755C48]">
                                समारोह • {pageLabel}
                              </p>

                              {/* Tilted Photo Frame */}
                              <motion.div
                                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.45, delay: 0.08 }}
                                className="mt-4 sm:mt-5 -rotate-1 hover:rotate-0 transition-transform duration-500 bg-[#FFFFFF] p-2 sm:p-2.5 rounded-2xl border border-[#E4D6C1] shadow-[0_16px_38px_rgba(85,64,46,0.16)] w-full max-w-[265px] sm:max-w-[275px]"
                              >
                                <div className="aspect-[4/3] rounded-xl overflow-hidden">
                                  <img
                                    src={activeEvent.image}
                                    alt={activeEvent.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                  />
                                </div>
                              </motion.div>

                              <p className="mt-4 sm:mt-5 font-serif italic text-sm sm:text-base text-[#55402E] leading-relaxed max-w-xs">
                                {activeEvent.description}
                              </p>
                            </div>

                            <div className="relative z-10 mt-6 flex items-center justify-between pt-2">
                              <button
                                type="button"
                                onClick={handleCloseBook}
                                className="inline-flex items-center gap-1 min-h-[36px] px-4 py-1.5 rounded-full bg-[#FDF8F4] border border-[#C5A46D]/55 text-xs font-serif text-[#711F2C] hover:bg-[#EFE6D6] transition-colors cursor-pointer shadow-sm"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                                बंद करें
                              </button>
                              <span className="md:hidden font-serif text-xs text-[#9B7B45]">
                                {pageLabel} / {totalLabel}
                              </span>
                            </div>
                          </div>

                          {/* RIGHT PAGE: Event Title, Date, Time, Venue, Directions & Calendar */}
                          <div className="relative ivory-paper-texture p-5 sm:p-9 flex flex-col justify-between min-h-[340px] md:min-h-[500px]">
                            <div
                              className="pointer-events-none absolute inset-3 rounded-lg border border-[#C5A46D]/35"
                              aria-hidden="true"
                            />

                            <div className="relative z-10 text-center flex flex-col items-center my-auto py-2">
                              <GoldDiamondDivider className="mb-3" />

                              <span className="font-serif text-xs text-[#9B7B45]">
                                {activeEvent.ritualTag}
                              </span>

                              <h3 className="mt-1 font-display text-3xl sm:text-4xl text-[#711F2C] leading-snug">
                                {activeEvent.name}
                              </h3>

                              <p className="mt-2 font-serif text-sm sm:text-base font-semibold tracking-wide text-[#B68B4C]">
                                {activeEvent.date}
                              </p>

                              <span className="my-4 w-2 h-2 rotate-45 bg-[#C5A46D]/70" aria-hidden="true" />

                              <div className="space-y-2.5 text-sm text-[#55402E] max-w-xs">
                                <p className="inline-flex items-center justify-center gap-2">
                                  <Clock className="w-4 h-4 text-[#9B7B45] shrink-0" />
                                  <span>{activeEvent.time}</span>
                                </p>
                                <p className="flex items-start justify-center gap-2">
                                  <MapPin className="w-4 h-4 text-[#9B7B45] shrink-0 mt-0.5" />
                                  <span>
                                    <span className="block font-medium text-[#711F2C]">
                                      {activeEvent.venue}
                                    </span>
                                    <span className="text-xs text-[#755C48]">{activeEvent.address}</span>
                                  </span>
                                </p>
                              </div>

                              {/* Action Pills matching Screenshot 2 */}
                              <div className="mt-7 w-full max-w-[260px] space-y-3">
                                <a
                                  href={activeEvent.mapsUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#8E2434] to-[#6B1220] text-[#FDF8F4] font-serif text-xs sm:text-sm shadow-[0_10px_24px_rgba(113,31,44,0.28)] hover:brightness-110 transition"
                                >
                                  <Navigation className="w-3.5 h-3.5 text-[#F8E4B4]" />
                                  दिशा-निर्देश देखें
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </a>

                                <button
                                  type="button"
                                  onClick={() => downloadEventIcs(activeEvent)}
                                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FDF8F4] border border-[#C5A46D]/60 text-[#55402E] font-serif text-xs sm:text-sm hover:border-[#711F2C] hover:text-[#711F2C] transition cursor-pointer shadow-sm"
                                >
                                  <CalendarPlus className="w-3.5 h-3.5 text-[#9B7B45]" />
                                  कैलेंडर में जोड़ें
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            <div className="relative z-10 mt-4 flex items-center justify-between pt-2">
                              <button
                                type="button"
                                onClick={goPrev}
                                className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#FDF8F4] border border-[#C5A46D]/55 text-xs font-serif text-[#711F2C] hover:bg-[#EFE6D6] transition-colors cursor-pointer shadow-sm"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                                {pageIndex === 0 ? 'आवरण' : 'पिछला'}
                              </button>
                              <button
                                type="button"
                                onClick={goNext}
                                className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#FDF8F4] border border-[#C5A46D]/55 text-xs font-serif text-[#711F2C] hover:bg-[#EFE6D6] transition-colors cursor-pointer shadow-sm"
                              >
                                {pageIndex === totalPages - 1 ? 'समाप्त करें' : 'अगला'}
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* External Circular Pagination Bar below Book matching Screenshot 2 */}
                  <div className="mt-6 flex items-center justify-center gap-5">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="पिछला समारोह"
                      className="w-10 h-10 rounded-full bg-[#FDF8F4] border border-[#C5A46D]/55 text-[#711F2C] flex items-center justify-center shadow-sm hover:bg-[#711F2C] hover:text-[#FDF8F4] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-serif text-sm tracking-[0.18em] text-[#55402E] tabular-nums">
                      {pageLabel} / {totalLabel}
                    </span>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="अगला समारोह"
                      className="w-10 h-10 rounded-full bg-[#FDF8F4] border border-[#C5A46D]/55 text-[#711F2C] flex items-center justify-center shadow-sm hover:bg-[#711F2C] hover:text-[#FDF8F4] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
