import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import AdminPanel from './components/AdminPanel';
import MainWeddingWebsite from './components/MainWeddingWebsite';
import PersonalizedWelcome, { InvalidInviteScreen } from './components/PersonalizedWelcome';
import ShubhAarambhVideo from './components/ShubhAarambhVideo';
import { fetchGuestByToken } from './services/inviteService';
import { getRouteContext } from './utils/guestUtils';

const VIDEO_SEEN_KEY = 'shubh_aarambh_video_seen_v1';

export default function App() {
  const [route, setRoute] = useState(() => getRouteContext());
  const [inviteStatus, setInviteStatus] = useState(() =>
    route.token ? 'loading' : 'ready',
  );
  const [inviteError, setInviteError] = useState('');
  const [guestName, setGuestName] = useState(() => route.queryName || '');

  // Flow: 'video' (plays on first visit) -> 'welcome' (Personalized Welcome) -> 'website'
  const [stage, setStage] = useState(() => {
    try {
      return sessionStorage.getItem(VIDEO_SEEN_KEY) === '1' ? 'welcome' : 'video';
    } catch {
      return 'video';
    }
  });
  const [replayNonce, setReplayNonce] = useState(0);

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = getRouteContext();
      setRoute(nextRoute);
      if (nextRoute.token) {
        setInviteStatus('loading');
        setInviteError('');
      } else {
        setInviteStatus('ready');
        setInviteError('');
        setGuestName(nextRoute.queryName || '');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route.view !== 'invitation' || !route.token) return undefined;

    let cancelled = false;

    fetchGuestByToken(route.token).then((result) => {
      if (cancelled) return;
      if (result.ok && result.guest) {
        setGuestName(result.guest.name);
        setInviteStatus('ready');
      } else {
        setGuestName('');
        setInviteStatus('invalid');
        setInviteError(result.error || 'Invitation link is invalid or has expired.');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [route.view, route.token]);

  const handleVideoComplete = () => {
    try {
      sessionStorage.setItem(VIDEO_SEEN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    setStage('welcome');
  };

  const handleEnterWebsite = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setStage('website');
  };

  const handleReplayVideo = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setReplayNonce((n) => n + 1);
    setStage('video');
  };

  const handleContinueAsGuest = () => {
    window.history.replaceState({}, '', '/');
    setRoute({ view: 'invitation', token: null, queryName: '' });
    setGuestName('');
    setInviteStatus('ready');
    setInviteError('');
  };

  if (route.view === 'admin') {
    return (
      <MotionConfig reducedMotion="user">
        <AdminPanel />
      </MotionConfig>
    );
  }

  if (inviteStatus === 'loading') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F3E9] text-[#711F2C] px-4 text-center">
        <img
          src="/assets/ganesha-emblem.webp"
          alt="श्री गणेशाय नमः"
          className="w-14 h-auto mb-4"
        />
        <div className="inline-flex items-center gap-2.5 font-serif text-base text-[#711F2C]">
          <Loader2 className="w-5 h-5 animate-spin text-[#C5A46D]" />
          <span>आपका व्यक्तिगत विवाह निमंत्रण खुल रहा है...</span>
        </div>
      </div>
    );
  }

  if (inviteStatus === 'invalid') {
    return (
      <MotionConfig reducedMotion="user">
        <InvalidInviteScreen
          message={inviteError}
          onContinueAsGuest={handleContinueAsGuest}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {stage === 'video' ? (
          <ShubhAarambhVideo
            key={`video-${replayNonce}`}
            guestName={guestName}
            onComplete={handleVideoComplete}
          />
        ) : stage === 'welcome' ? (
          <PersonalizedWelcome
            key="welcome-screen"
            guestName={guestName}
            onEnter={handleEnterWebsite}
            onReplayVideo={handleReplayVideo}
          />
        ) : (
          <MainWeddingWebsite
            key="main-website"
            guestName={guestName}
            onReplayVideo={handleReplayVideo}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
