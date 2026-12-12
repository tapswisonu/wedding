import React from 'react';
import { motion } from 'framer-motion';
import {
  AnimatedDiya,
  CinematicPetalsAndSparks,
  ShubhLabhMedallion,
  SwayingFloralToran,
} from './AnimatedDecorations';
import { DiyasUrliArt, GanpatiRoyalArt, ShubhLabhArt } from './SacredArtworks';
import { MandalaWatermark, SectionHeading } from './OrnamentalMotifs';

const SACRED_CARDS = [
  {
    id: 'ganpati',
    badge: 'गणेश वंदना',
    title: 'श्री सिद्धिविनायक आशीर्वाद',
    subtitle: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ',
    description:
      'प्रथम पूज्य श्री गणेश जी के पावन आशीर्वाद के साथ हमारे परिवार प्रेम, सद्भाव और आजीवन सुख-समृद्धि के इस मंगल बंधन की शुरुआत कर रहे हैं।',
    Artwork: GanpatiRoyalArt,
  },
  {
    id: 'shubh-labh',
    badge: 'शुभ एवं लाभ',
    title: 'मंगल राजभवन स्वागत द्वार',
    subtitle: 'शुभ लाभ • मंगलमय स्वागत',
    description:
      'गेंदे के पुष्प तोरण, आम के पत्तों, पावन कलश और पारंपरिक शुभ-लाभ के साथ प्रत्येक स्नेही अतिथि का हृदय से स्वागत।',
    Artwork: ShubhLabhArt,
  },
  {
    id: 'diyas',
    badge: 'दीपावली आभा',
    title: 'झिलमिलाते दीप एवं पुष्प उरली',
    subtitle: 'संध्या की पावन ज्योति',
    description:
      'तैरते पीतल के दीयों, सुगंधित मोगरा और गेंदे की पंखुड़ियों से आलोकित हमारा उत्सव आँगन।',
    Artwork: DiyasUrliArt,
  },
];

export default function SacredBlessingsSection() {
  return (
    <section
      id="blessings"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#3B0D15] via-[#4D131D] to-[#3B0D15] text-[#FDFBF7] overflow-hidden border-y border-[#E7C983]/30"
    >
      <SwayingFloralToran className="absolute top-0 inset-x-0 z-20" />
      <CinematicPetalsAndSparks petalCount={0} sparkCount={18} />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <MandalaWatermark className="w-[560px] h-[560px] text-[#E7C983]/10" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto pt-8">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">
          <div className="flex items-center gap-4">
            <AnimatedDiya size="lg" delay={0} />
            <ShubhLabhMedallion wordDevanagari="शुभ" wordEnglish="मंगल" delay={0} />
          </div>

          <div className="flex-1 max-w-2xl">
            <SectionHeading
              light
              eyebrow="॥ श्री गणेशाय नमः ॥"
              title="गणपति आशीर्वाद एवं शुभ लाभ"
              subtitle="प्रत्येक पावन भारतीय विवाह श्री गणेश जी की कृपा, मंगल दीपों और पुष्प तोरण के स्वागत से आरंभ होता है।"
            />
          </div>

          <div className="flex items-center gap-4">
            <ShubhLabhMedallion wordDevanagari="लाभ" wordEnglish="समृद्धि" delay={0.8} />
            <AnimatedDiya size="lg" delay={0.4} />
          </div>
        </div>

        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {SACRED_CARDS.map((card, index) => {
            const Artwork = card.Artwork;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-t-[140px] rounded-b-3xl bg-[#2A0B11]/88 border border-[#E7C983]/45 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.42)] flex flex-col transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(212,175,55,0.18)]"
              >
                <div className="relative aspect-[4/5] rounded-t-[128px] rounded-b-2xl overflow-hidden border border-[#E7C983]/35">
                  <Artwork />

                  <span className="absolute top-5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-[#24080E]/85 backdrop-blur-md border border-[#E7C983]/55 font-serif text-xs text-[#F7DF9C] whitespace-nowrap">
                    {card.badge}
                  </span>
                </div>

                <div className="px-4 py-5 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-serif italic text-sm text-[#E7C983]">{card.subtitle}</p>
                    <h3 className="font-display text-2xl text-[#FDFBF7] mt-1">{card.title}</h3>
                    <p className="mt-2.5 text-sm text-[#F3EBE1]/85 font-light leading-relaxed">
                      {card.description}
                    </p>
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
