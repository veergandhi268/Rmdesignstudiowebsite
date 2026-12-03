import React, { useRef, useState, useEffect } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  isMuted: boolean;
  isPlaying: boolean;
  onLightFrameChange: (isLight: boolean) => void;
  onExploreClick: () => void;
  onInquireClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isMuted,
  isPlaying,
  onLightFrameChange,
  onExploreClick,
  onInquireClick,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastFadeRef = useRef(false);
  const lastLightRef = useRef(false);
  const [isLogoRevealPhase, setIsLogoRevealPhase] = useState(false);
  const [hasVideoStarted, setHasVideoStarted] = useState(false);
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

  const videoSrc = isMobileViewport
    ? '/videos/risha-mehta-hero-mobile.mp4'
    : '/videos/risha-mehta-hero.mp4';
  const posterSrc = isMobileViewport
    ? '/images/hero-poster-mobile.jpg'
    : '/images/hero-poster-desktop.jpg';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted, isMobileViewport]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying, isMobileViewport]);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || !isPlaying) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [isPlaying, isMobileViewport]);

  const fadeStart = isMobileViewport ? 9.6 : 6.35;
  const lightStart = isMobileViewport ? 10.5 : 7.15;

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const cur = video.currentTime;
    if (cur > 0 && !hasVideoStarted) {
      setHasVideoStarted(true);
    }
    const nextFade = cur >= fadeStart;
    const nextLight = cur >= lightStart;

    if (nextFade !== lastFadeRef.current) {
      lastFadeRef.current = nextFade;
      setIsLogoRevealPhase(nextFade);
    }
    if (nextLight !== lastLightRef.current) {
      lastLightRef.current = nextLight;
      onLightFrameChange(nextLight);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-[100svh] min-h-[540px] sm:min-h-[660px] overflow-hidden bg-[#171411]"
    >
      {/* Seamless First-Frame Backdrop — prevents iOS WebKit blank dark flash while MP4 decodes */}
      {!hasVideoStarted && (
        <img
          src={posterSrc}
          alt=""
          fetchPriority="high"
          decoding="sync"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
          style={{ transform: 'translate3d(0, 0, 0) scale(1.01)' }}
        />
      )}

      {/* Full-Bleed Architectural Film — Vertical 9:16 on Mobile, Widescreen 16:9 on Desktop */}
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        onLoadedData={() => {
          if (isPlaying) {
            void videoRef.current?.play().catch(() => {});
          }
        }}
        onPlaying={() => setHasVideoStarted(true)}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-200 ${
          hasVideoStarted ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transform: 'translate3d(0, 0, 0) scale(1.01)', backfaceVisibility: 'hidden' }}
      />

      {/* Restrained editorial scrim for legibility during interior frames */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          isLogoRevealPhase ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#12100E]/68 via-[#12100E]/20 to-transparent" />
        <div className="absolute inset-0 bg-[#12100E]/10" />
      </div>

      {/* Editorial Typography & Hairline CTAs — fades cleanly before logo reveal */}
      <div
        className={`relative z-20 h-full mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 flex flex-col justify-end pb-10 sm:pb-16 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isLogoRevealPhase
            ? 'opacity-0 translate-y-2 pointer-events-none'
            : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl animate-fade-up">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-7 h-px bg-[#FAF7F2]/65" />
              <p className="font-sans-ui text-[9.5px] sm:text-[10.5px] tracking-[0.32em] uppercase text-[#FAF7F2]/85">
                INTERIOR DESIGN STUDIO · RESIDENTIAL &amp; COMMERCIAL
              </p>
            </div>

            <h1 className="font-display-serif font-normal text-[#FAF7F2] text-[34px] sm:text-[52px] lg:text-[68px] leading-[1.01] tracking-[-0.015em]">
              Where Space
              <br />
              <span className="italic font-light tracking-[0.01em] text-[#EAE3D7]">
                Becomes Living Art
              </span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-4 sm:gap-7 md:gap-4 animate-fade-up-delayed">
            <button
              type="button"
              onClick={onExploreClick}
              className="group inline-flex items-center gap-3 text-[#FAF7F2] text-[10.5px] sm:text-[11px] font-medium tracking-[0.26em] uppercase cursor-pointer"
            >
              <span className="editorial-link pb-0.5">EXPLORE PORTFOLIO</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] transition-transform duration-500 group-hover:translate-x-1.5" />
            </button>

            <button
              type="button"
              onClick={onInquireClick}
              className="group inline-flex items-center gap-2.5 text-[#FAF7F2]/80 hover:text-[#FAF7F2] text-[10px] tracking-[0.26em] uppercase transition-colors cursor-pointer"
            >
              <span className="editorial-link pb-0.5">CONTACT US</span>
              <ArrowDownRight className="w-3 h-3 stroke-[1.3] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
