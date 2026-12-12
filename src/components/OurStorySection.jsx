import React from 'react';
import { motion } from 'framer-motion';
import { STORY_TIMELINE } from '../data/weddingData';
import { CardFloralEmbossing, MandalaWatermark, SectionHeading } from './OrnamentalMotifs';

export default function OurStorySection() {
  return (
    <section
      id="story"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 royal-paper-bg overflow-hidden"
    >
      <MandalaWatermark className="w-72 h-72 sm:w-96 sm:h-96 text-[#C5A46D]/12 -top-20 -left-24 absolute" />
      <MandalaWatermark className="w-72 h-72 sm:w-96 sm:h-96 text-[#C88A8E]/12 -bottom-24 -right-24 absolute" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="प्रथम मिलन से अनंत साथ तक"
          title="हमारी सुंदर कहानी"
          subtitle="हर सुंदर प्रेम कहानी शांत पलों, साझा मुस्कान और ईश्वर के रचे सुखद संयोगों से लिखी जाती है। आइए जानें हमारी इस मधुर यात्रा के कुछ यादगार पन्ने।"
        />

        <div className="relative mt-16 sm:mt-20">
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#C5A46D]/55 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-14 sm:space-y-20">
            {STORY_TIMELINE.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-center"
                >
                  <div
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#FDF8F4] border border-[#C5A46D] items-center justify-center shadow-sm"
                    aria-hidden="true"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#711F2C]" />
                  </div>

                  {/* Real Embossed Photo Card */}
                  <div className={`${isReversed ? 'md:order-2 md:pl-8' : 'md:pr-8'}`}>
                    <div className="group relative rounded-2xl real-embossed-card p-3 sm:p-4 overflow-hidden">
                      <CardFloralEmbossing />
                      <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-xl border border-[#C5A46D]/30">
                        <motion.img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 14 + idx * 2, repeat: Infinity, ease: 'easeInOut' }}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2F1D20]/30 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                      </div>
                    </div>
                  </div>

                  {/* Real Embossed Floral Story Text Card */}
                  <div className={`${isReversed ? 'md:order-1 md:pr-8 md:text-right' : 'md:pl-8'}`}>
                    <div className="relative rounded-2xl real-embossed-card p-7 sm:p-9 overflow-hidden">
                      <CardFloralEmbossing />
                      <div className="relative z-10">
                        <span className="inline-block font-serif text-xs sm:text-sm text-[#9B7B45] mb-1">
                          {item.chapter}
                        </span>
                        <p className="text-xs sm:text-sm font-medium text-[#B68B4C] mb-2">
                          {item.date}
                        </p>
                        <h3 className="font-display text-2xl sm:text-3xl text-[#711F2C] mb-3 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#55402E] leading-relaxed font-light">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
