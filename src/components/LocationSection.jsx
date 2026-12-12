import React from 'react';
import { motion } from 'framer-motion';
import { Car, MapPin, Navigation, Phone, Plane } from 'lucide-react';
import { COUPLE } from '../data/weddingData';
import { CardFloralEmbossing, SectionHeading } from './OrnamentalMotifs';

export default function LocationSection() {
  return (
    <section
      id="location"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#EFE6D6]/65 border-t border-[#C5A46D]/25"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="यात्रा एवं विवाह स्थल"
          title="शाही विवाह स्थल"
          subtitle="पिछोला झील के शांत तट पर बसा यह भव्य राजमहल आपके स्वागत के लिए प्रतीक्षारत है।"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5 relative rounded-3xl real-embossed-card p-7 sm:p-9 flex flex-col justify-between overflow-hidden"
          >
            <CardFloralEmbossing />

            <div className="relative z-10">
              <span className="font-serif text-xs tracking-[0.14em] text-[#9B7B45]">
                मुख्य विवाह स्थल
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-[#711F2C] mt-2">
                {COUPLE.venueName}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#55402E] leading-relaxed font-light">
                {COUPLE.venueAddress}
              </p>

              <div className="mt-7 space-y-4 border-t border-[#C5A46D]/25 pt-6 text-sm text-[#55402E]">
                <div className="flex items-start gap-3">
                  <Plane className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#711F2C]">महाराणा प्रताप हवाई अड्डा (UDR)</p>
                    <p className="text-xs text-[#755C48]">
                      लगभग ४५ मिनट की दूरी • आगमन पर वाहन व्यवस्था उपलब्ध
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#711F2C]">वैले पार्किंग एवं नाव स्वागत</p>
                    <p className="text-xs text-[#755C48]">
                      निःशुल्क शाही वैले पार्किंग व पिछोला झील द्वारा विशेष स्वागत
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#711F2C]">अतिथि स्वागत सहायता</p>
                    <p className="text-xs text-[#755C48]">+91 98290 07527 (प्रातः १० – रात्रि ८ बजे)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-[#C5A46D]/25">
              <a
                href={COUPLE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#711F2C] text-[#FDF8F4] font-serif text-sm hover:bg-[#570E19] shadow-md transition-colors duration-300"
              >
                <Navigation className="w-4 h-4 text-[#E7CE9B]" />
                गूगल मैप्स से मार्ग देखें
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
                title="द ओबेरॉय उदयविलास, उदयपुर का गूगल मैप्स मानचित्र"
                src={COUPLE.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                allowFullScreen
              />
              <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDF8F4]/92 backdrop-blur-sm border border-[#C5A46D]/50 text-xs font-medium text-[#711F2C] shadow-md">
                <MapPin className="w-3.5 h-3.5 text-[#C5A46D]" />
                पिछोला झील, उदयपुर
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
