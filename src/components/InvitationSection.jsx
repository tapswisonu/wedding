import React from 'react';
import { motion } from 'framer-motion';
import { COUPLE } from '../data/weddingData';
import {
  MeetTheCoupleShowcase,
  SaveTheDateCrimsonSection,
  WeddingFunctionsBookletCard,
} from './InteractiveInvitationSuite';
import { SectionHeading } from './OrnamentalMotifs';
import RoyalScrollCard from './RoyalScrollCard';

export default function InvitationSection() {
  const handleDownloadIcs = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Swapnil & Tapswi Wedding//HI',
      'BEGIN:VEVENT',
      'UID:swapnil-tapswi-20270507@wedding',
      'DTSTAMP:20261212T120000Z',
      'DTSTART:20270507T130000Z',
      'DTEND:20270508T060000Z',
      `SUMMARY:${COUPLE.groomFormal} परिणय ${COUPLE.brideFormal} — शुभ विवाह`,
      `LOCATION:${COUPLE.venueAddress}`,
      `DESCRIPTION:${COUPLE.tagline} — यादव परिवार की ओर से ग्राम हीशामपुर, चन्दवक-डोभी, जौनपुर में सादर आमंत्रण।`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Swapnil-Tapswi-Shubh-Vivah-7-May-2027.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="invitation" className="relative overflow-hidden">
      <div className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 damask-backdrop overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto">
          <SectionHeading
            eyebrow={`${COUPLE.groom} एवं ${COUPLE.bride} का पावन विवाह निमंत्रण`}
            title="शाही विवाह पत्रिका"
            subtitle="हमारी पारंपरिक पारिवारिक पत्रिका खोलें, वर-वधू व परिवार से मिलें और मांगलिक कार्यक्रम पुस्तिका देखें।"
          />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 sm:mt-16"
          >
            <RoyalScrollCard />
          </motion.div>

          <MeetTheCoupleShowcase />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="mt-16 sm:mt-20 flex justify-center"
          >
            <WeddingFunctionsBookletCard />
          </motion.div>
        </div>
      </div>

      <SaveTheDateCrimsonSection onDownloadIcs={handleDownloadIcs} />
    </section>
  );
}
