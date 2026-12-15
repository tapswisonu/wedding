import React from 'react';
import { motion } from 'framer-motion';
import { Home, MapPin, Navigation, Plane, Train } from 'lucide-react';
import { COUPLE } from '../data/weddingData';
import { SectionHeading } from './OrnamentalMotifs';

export default function LocationSection() {
  return (
    <section
      id="location"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#EFE6D6]/65 border-t border-[#C5A46D]/25"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="यात्रा एवं विवाह स्थल"
          title="पावन विवाह एवं निवास स्थान"
          subtitle="ग्राम हिसामपुर (चन्दवक - डोभी), ज़िला जौनपुर एवं ग्राम शेरपुर (निज़ामाबाद), ज़िला आज़मगढ़ में आपका हार्दिक स्वागत है।"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5 relative rounded-3xl bg-[#FDF9F4] border border-[#C5A46D]/55 shadow-[0_20px_45px_rgba(72,50,32,0.14)] hover:shadow-[0_24px_55px_rgba(72,50,32,0.2)] transition-shadow duration-300 px-12 pt-24 pb-20 sm:px-[14%] sm:pt-[18%] sm:pb-[16%] lg:px-16 lg:pt-24 lg:pb-20 flex flex-col justify-between overflow-hidden"
          >
            <img
              src="/assets/location-card-frame.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-fill select-none pointer-events-none"
            />
            <div
              className="pointer-events-none absolute inset-x-[12.5%] inset-y-[13.5%] rounded-2xl bg-[#FDF9F4]/80"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <span className="font-serif text-xs tracking-[0.14em] text-[#9B7B45]">
                मुख्य विवाह स्थल (वधू पक्ष)
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-[#711F2C] mt-2">
                {COUPLE.venueName}
              </h3>
              <p className="mt-2 text-sm text-[#55402E] leading-relaxed font-light">
                {COUPLE.brideAddress}
              </p>

              <div className="mt-6 space-y-4 border-t border-[#C5A46D]/25 pt-5 text-sm text-[#55402E]">
                <div className="flex items-start gap-3">
                  <Home className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#711F2C]">वर पक्ष निवास (तिलकोत्सव स्थल)</p>
                    <p className="text-xs text-[#755C48]">{COUPLE.groomAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Plane className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#711F2C]">निकटतम हवाई अड्डा — वाराणसी (VNS)</p>
                    <p className="text-xs text-[#755C48]">
                      लाल बहादुर शास्त्री अंतर्राष्ट्रीय हवाई अड्डा • लगभग ५० मिनट की दूरी
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Train className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#711F2C]">निकटतम रेलवे स्टेशन</p>
                    <p className="text-xs text-[#755C48]">
                      डोभी / औड़िहार / जौनपुर जंक्शन एवं आज़मगढ़ रेलवे स्टेशन
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-[#C5A46D]/25 flex flex-col sm:flex-row gap-3">
              <a
                href={COUPLE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#711F2C] text-[#FDF8F4] font-serif text-xs sm:text-sm hover:bg-[#570E19] shadow-md transition-colors duration-300"
              >
                <Navigation className="w-4 h-4 text-[#E7CE9B]" />
                हिसामपुर (जौनपुर) मार्ग
              </a>
              <a
                href={COUPLE.groomMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#C5A46D] bg-[#FDF8F4] text-[#711F2C] font-serif text-xs sm:text-sm hover:bg-[#EFE6D6] transition-colors duration-300"
              >
                <MapPin className="w-4 h-4 text-[#C5A46D]" />
                शेरपुर (आज़मगढ़) मार्ग
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 relative rounded-3xl overflow-hidden real-embossed-card p-3 min-h-[360px] sm:min-h-[440px]"
          >
            <div className="relative w-full h-full min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-[#C5A46D]/35">
              <iframe
                title="हिसामपुर, चन्दवक-डोभी, जौनपुर का गूगल मैप्स मानचित्र"
                src={COUPLE.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                allowFullScreen
              />
              <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDF8F4]/92 backdrop-blur-sm border border-[#C5A46D]/50 text-xs font-medium text-[#711F2C] shadow-md">
                <MapPin className="w-3.5 h-3.5 text-[#C5A46D]" />
                हिसामपुर, चन्दवक - डोभी, जौनपुर
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
