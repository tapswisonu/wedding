import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Flower2,
  Heart,
  MapPin,
  Navigation,
  Sparkles,
  Sun,
  Wine,
} from 'lucide-react';
import { WEDDING_EVENTS } from '../data/weddingData';
import { CardFloralEmbossing, SectionHeading } from './OrnamentalMotifs';

const ICON_MAP = {
  Sparkles,
  Sun,
  Flower2,
  Heart,
  Wine,
};

export default function EventsSection() {
  return (
    <section
      id="events"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#EFE6D6]/65 border-y border-[#C5A46D]/25"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="पावन रस्में एवं उत्सव"
          title="विवाह कार्यक्रम"
          subtitle="झीलों की नगरी उदयपुर में चार दिवसीय परंपरा, संगीत, पुष्प उत्सव और पावन सात फेरों का मंगलमय संगम।"
        />

        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {WEDDING_EVENTS.map((event, index) => {
            const IconComponent = ICON_MAP[event.iconName] || Sparkles;
            const spanClass = event.featured ? 'md:col-span-2 lg:col-span-2' : '';

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col rounded-3xl overflow-hidden real-embossed-card p-3 sm:p-4 transition-shadow duration-300 ${spanClass}`}
              >
                {/* Sculpted Cream-Ivory Floral Embossing along Card Borders */}
                <CardFloralEmbossing />

                {/* Event Image */}
                <div
                  className={`relative z-10 rounded-2xl overflow-hidden border border-[#C5A46D]/35 ${
                    event.featured ? 'h-64 sm:h-72' : 'h-56 sm:h-60'
                  }`}
                >
                  <img
                    src={event.image}
                    alt={event.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#250C11]/78 via-[#250C11]/15 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FDF8F4]/92 backdrop-blur-sm text-[#711F2C] font-serif text-xs border border-[#C5A46D]/45">
                      <IconComponent className="w-3.5 h-3.5 text-[#B68B4C]" />
                      {event.ritualTag}
                    </span>
                    {event.featured && (
                      <span className="px-3 py-1 rounded-full bg-[#711F2C] text-[#F8E4B4] font-serif text-xs border border-[#E7CE9B]/50">
                        मुख्य विवाह समारोह
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-4 left-5 right-5">
                    <h3 className="font-display text-2xl sm:text-3xl text-[#FDF8F4] tracking-wide">
                      {event.name}
                    </h3>
                  </div>
                </div>

                {/* Details Body */}
                <div className="relative z-10 flex-1 px-3 sm:px-4 pt-5 pb-3 flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-[#55402E] leading-relaxed font-light mb-5">
                      {event.description}
                    </p>

                    <dl className="space-y-2.5 text-sm border-t border-[#C5A46D]/25 pt-4">
                      <div className="flex items-start gap-2.5 text-[#55402E]">
                        <Calendar className="w-4 h-4 text-[#9B7B45] shrink-0 mt-0.5" />
                        <dd className="font-medium text-[#711F2C]">{event.date}</dd>
                      </div>
                      <div className="flex items-start gap-2.5 text-[#55402E]">
                        <Clock className="w-4 h-4 text-[#9B7B45] shrink-0 mt-0.5" />
                        <dd>{event.time}</dd>
                      </div>
                      <div className="flex items-start gap-2.5 text-[#55402E]">
                        <MapPin className="w-4 h-4 text-[#9B7B45] shrink-0 mt-0.5" />
                        <dd>
                          <span className="font-medium block text-[#711F2C]">{event.venue}</span>
                          <span className="text-xs text-[#755C48]">{event.address}</span>
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C5A46D]/25 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-serif italic text-[#711F2C]/85">
                      परिधान: {event.attire}
                    </span>

                    <a
                      href={event.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C5A46D]/65 bg-[#FDF8F4] text-[#711F2C] font-serif text-xs hover:bg-[#711F2C] hover:text-[#FDF8F4] hover:border-[#711F2C] transition-colors duration-300"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      दिशा-निर्देश
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
