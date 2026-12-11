import { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import { Toaster } from 'sonner';

import { IntroVideo } from './components/IntroVideo';
import { SakuraInvitation, SAKURA_IMAGE_URLS } from './components/SakuraInvitation';
import { Admin } from './components/Admin';
import { preloadImages } from './utils/preloadImages';
import { WEDDING, COUPLE_NAMES } from './config/wedding';
import { readInviteeFromLocation } from './utils/guest';

const isAdminRoute = () => window.location.pathname.replace(/\/+$/, '') === '/admin';

export default function App() {
  const [showInvitation, setShowInvitation] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const params = new URLSearchParams(window.location.search);
  const eventParam = params.get('event') || 'both';

  // Guest name from /{name} links (or older ?title=&name= links)
  const fullInviteeName = readInviteeFromLocation();

  let eventLabel = 'Our Wedding Celebration';

  const weddingDate = new Date(WEDDING.dateISO);

  useEffect(() => {
    document.title = `${COUPLE_NAMES}'s Wedding Invitation`;
  }, []);

  useEffect(() => {
    if (isAdminRoute()) return;

    let cancelled = false;

    preloadImages([...SAKURA_IMAGE_URLS, WEDDING.introImage]).then(() => {
      if (!cancelled) setAssetsReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(WEDDING.music);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
      audioRef.current.preload = 'none';
    }
    return audioRef.current;
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleMusicStart = useCallback(() => {
    setIsMusicPlaying(true);
    const audio = ensureAudio();
    audio.play().catch(console.error);
  }, [ensureAudio]);

  const toggleMusic = useCallback(() => {
    const audio = ensureAudio();
    if (isMusicPlaying) {
      audio.pause();
    } else {
      audio.play().catch(console.error);
    }
    setIsMusicPlaying((playing) => !playing);
  }, [ensureAudio, isMusicPlaying]);

  const handleEnvelopeComplete = useCallback(() => {
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      setShowInvitation(true);
    });
  }, []);

  if (isAdminRoute()) {
    return (
      <>
        <Toaster position="top-center" />
        <Admin />
      </>
    );
  }

  return (
    <>
      <Toaster position="top-center" />

      <SakuraInvitation
        active={showInvitation}
        eventParam={eventParam}
        fullInviteeName={fullInviteeName}
        eventLabel={eventLabel}
        weddingDate={weddingDate}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={toggleMusic}
      />

      <AnimatePresence mode="wait">
        {!showInvitation && (
          <IntroVideo
            key="intro"
            onComplete={handleEnvelopeComplete}
            onMusicStart={handleMusicStart}
            readyToTransition={assetsReady}
          />
        )}
      </AnimatePresence>
    </>
  );
}
