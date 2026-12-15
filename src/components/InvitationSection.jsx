import React from 'react';
import { COUPLE } from '../data/weddingData';
import {
  MeetTheCoupleShowcase,
  SaveTheDateCrimsonSection,
} from './InteractiveInvitationSuite';
import RoyalScrollCard from './RoyalScrollCard';

export default function InvitationSection({ guestName = '' }) {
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
      `DESCRIPTION:${COUPLE.tagline} — यादव परिवार की ओर से ग्राम हिसामपुर, चन्दवक-डोभी, जौनपुर में सादर आमंत्रण।`,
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
      {/* Airy Blush-Ivory Damask Band: Clean Royal Scroll Patrika + 2-Column Meet The Couple */}
      <div className="relative pt-14 sm:pt-20 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 damask-backdrop overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto">
          <RoyalScrollCard guestName={guestName} />
          <MeetTheCoupleShowcase />
        </div>
      </div>

      {/* Crimson Handmade Paper Save-The-Date PULL Section */}
      <SaveTheDateCrimsonSection onDownloadIcs={handleDownloadIcs} />
    </section>
  );
}
