import React from 'react';
import { motion } from 'framer-motion';
import FallingRedPetals from './FallingRedPetals';
import HeroSection from './HeroSection';
import SacredBlessingsSection from './SacredBlessingsSection';
import WeddingEvents from './WeddingEvents';
import WeddingCountdown from './WeddingCountdown';
import InvitationSection from './InvitationSection';
import RSVP from './RSVP';
import LocationSection from './LocationSection';
import Footer from './Footer';

export default function MainWeddingWebsite({ onReplayVideo }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen flex flex-col bg-[#F8F3E9] text-[#55402E] overflow-x-hidden"
    >
      {/* Continuous Fixed Falling Red Rose Petals across all sections */}
      <FallingRedPetals />

      <main className="relative z-10 flex-1">
        <HeroSection />
        <InvitationSection />
        <SacredBlessingsSection />
        <WeddingEvents />
        <WeddingCountdown />
        <RSVP />
        <LocationSection />
      </main>
      <div className="relative z-10">
        <Footer onReplayVideo={onReplayVideo} />
      </div>
    </motion.div>
  );
}
