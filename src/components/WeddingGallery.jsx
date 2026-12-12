import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/weddingData';
import { CardFloralEmbossing, SectionHeading } from './OrnamentalMotifs';

export default function WeddingGallery() {
  const [activeCategory, setActiveCategory] = useState('सभी');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'सभी') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 royal-paper-bg"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="संजोई गई यादें"
          title="हमारी चित्र दीर्घा"
          subtitle="हमारी साझा यात्रा से हँसी, शांत प्रेम और पारिवारिक स्नेह के कुछ अनमोल झरोखे।"
        />

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="चित्र दीर्घा श्रेणियाँ"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`px-5 py-2.5 rounded-full font-serif text-xs sm:text-sm transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? 'bg-[#711F2C] text-[#F8F3E9] border-[#711F2C] shadow-[0_10px_25px_rgba(113,31,44,0.22)]'
                    : 'bg-[#F8F3E9] text-[#55402E] border-[#C5A46D]/45 hover:border-[#C5A46D] hover:text-[#711F2C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45 }}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden real-embossed-card p-3 cursor-pointer"
                onClick={() => setSelectedIndex(idx)}
              >
                <CardFloralEmbossing />
                <div className={`relative z-10 overflow-hidden rounded-xl border border-[#C5A46D]/30 ${item.aspect}`}>
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#250C11]/85 via-[#250C11]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-between p-5">
                    <div className="flex justify-end">
                      <span className="w-9 h-9 rounded-full bg-[#F8F3E9]/92 text-[#711F2C] flex items-center justify-center shadow-md">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                    <div>
                      <span className="font-serif text-xs text-[#E7C983]">
                        {item.category}
                      </span>
                      <figcaption className="font-display text-lg text-[#F8F3E9] mt-0.5">
                        {item.title}
                      </figcaption>
                    </div>
                  </div>
                </div>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 bg-[#18070A]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="लाइटबॉक्स बंद करें"
              className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-[#F8F3E9]/12 border border-[#C5A46D]/55 text-[#F8F3E9] hover:bg-[#C5A46D] hover:text-[#55402E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="पिछली तस्वीर"
              className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-[#F8F3E9]/12 border border-[#C5A46D]/55 text-[#F8F3E9] hover:bg-[#C5A46D] hover:text-[#55402E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="अगली तस्वीर"
              className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-[#F8F3E9]/12 border border-[#C5A46D]/55 text-[#F8F3E9] hover:bg-[#C5A46D] hover:text-[#55402E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#C5A46D]/45 shadow-2xl max-h-[75vh]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
              <div className="mt-5 text-center px-4">
                <p className="font-serif text-xs text-[#E7C983]">
                  {activePhoto.category} • {selectedIndex + 1} / {filteredItems.length}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F8F3E9] mt-1">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-[#E8DDCC]/85 mt-1">{activePhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
