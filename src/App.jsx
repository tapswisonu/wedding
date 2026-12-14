import React, { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import MainWeddingWebsite from './components/MainWeddingWebsite';
import ShubhAarambhVideo from './components/ShubhAarambhVideo';

const VIDEO_SEEN_KEY = 'shubh_aarambh_video_seen_v1';

export default function App() {
  // Flow: 'video' (plays only on first visit) -> 'website' (Main Wedding Website)
  const [showVideo, setShowVideo] = useState(() => {
    try {
      return sessionStorage.getItem(VIDEO_SEEN_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [replayNonce, setReplayNonce] = useState(0);

  const handleVideoComplete = () => {
    try {
      sessionStorage.setItem(VIDEO_SEEN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    setShowVideo(false);
  };

  const handleReplayVideo = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setReplayNonce((n) => n + 1);
    setShowVideo(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {showVideo ? (
          <ShubhAarambhVideo
            key={`video-${replayNonce}`}
            onComplete={handleVideoComplete}
          />
        ) : (
          <MainWeddingWebsite
            key="main-website"
            onReplayVideo={handleReplayVideo}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
