import React, { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import MainWeddingWebsite from './components/MainWeddingWebsite';
import ShubhAarambhVideo from './components/ShubhAarambhVideo';
import WeddingIntro from './components/WeddingIntro';

export default function App() {
  // Flow: 'video' (Shubh Aarambh) -> 'envelope' (Ganesh Seal Envelope) -> 'website' (Main Wedding Site)
  const [flowStage, setFlowStage] = useState('video');
  const [replayNonce, setReplayNonce] = useState(0);

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setReplayNonce((n) => n + 1);
    setFlowStage('envelope');
  };

  const handleReplayVideo = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setReplayNonce((n) => n + 1);
    setFlowStage('video');
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {flowStage === 'video' && (
          <ShubhAarambhVideo
            key={`video-${replayNonce}`}
            onComplete={() => setFlowStage('envelope')}
          />
        )}

        {flowStage === 'envelope' && (
          <WeddingIntro
            key={`envelope-${replayNonce}`}
            onComplete={() => {
              window.scrollTo({ top: 0, behavior: 'instant' });
              setFlowStage('website');
            }}
          />
        )}

        {flowStage === 'website' && (
          <MainWeddingWebsite
            key="main-website"
            onReplayIntro={handleReplayEnvelope}
            onReplayVideo={handleReplayVideo}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
