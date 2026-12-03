import React, { useEffect, useState } from 'react';
import type { PageRoute } from '../types';

interface VideoPrewarmerProps {
  activePage: PageRoute;
}

const DESKTOP_VIDEOS: Record<'home' | 'about' | 'contact', string> = {
  home: '/videos/risha-mehta-hero.mp4',
  about: '/videos/about-desktop.mp4',
  contact: '/videos/contact-studio.mp4',
};

const MOBILE_VIDEOS: Record<'home' | 'about' | 'contact', string> = {
  home: '/videos/risha-mehta-hero-mobile.mp4',
  about: '/videos/about-mobile.mp4',
  contact: '/videos/contact-studio-mobile.mp4',
};

/**
 * Silently buffers sibling route hero MP4s matching the current device aspect ratio
 * shortly after mount so page switches start playback immediately without delay.
 */
export const VideoPrewarmer: React.FC<VideoPrewarmerProps> = ({ activePage }) => {
  const [ready, setReady] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setReady(true);
    }, 250);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return null;

  const map = isMobileViewport ? MOBILE_VIDEOS : DESKTOP_VIDEOS;
  const targets = (Object.entries(map) as Array<['home' | 'about' | 'contact', string]>)
    .filter(([route]) => route !== activePage)
    .map(([, src]) => src);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed w-px h-px opacity-0 overflow-hidden -left-10 -top-10"
    >
      {targets.map((src) => (
        <video key={src} src={src} muted playsInline preload="auto" />
      ))}
      {activePage !== 'portfolio' && (
        <img src="/images/projects-hero-salon.jpg" alt="" decoding="async" />
      )}
    </div>
  );
};
