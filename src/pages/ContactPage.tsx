import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import type { PageRoute } from '../types';

interface ContactPageProps {
  isMuted: boolean;
  isHeroPlaying: boolean;
  onNavigate: (page: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  isMuted,
  isHeroPlaying,
  onNavigate,
}) => {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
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

  const heroVideoSrc = isMobileViewport
    ? '/videos/contact-studio-mobile.mp4'
    : '/videos/contact-studio.mp4';
  const heroPosterSrc = isMobileViewport
    ? '/images/contact-poster-mobile.jpg'
    : '/images/contact-poster-desktop.jpg';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted, isMobileViewport]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isHeroPlaying) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isHeroPlaying, isMobileViewport]);

  useEffect(() => {
    const video = videoRef.current;
    const section = heroSectionRef.current;
    if (!video || !section || !isHeroPlaying) return;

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
  }, [isHeroPlaying, isMobileViewport]);

  const handleVideoLoadedData = () => {
    const video = videoRef.current;
    if (!video || !isHeroPlaying) return;
    void video.play().catch(() => {});
  };

  return (
    <div className="bg-[#F5F1EB] text-[#161412]">
      {/* 1. Full-Bleed Hero Architectural Video (Home Hero Parity) */}
      <section
        ref={heroSectionRef}
        className="relative w-full h-[100svh] min-h-[540px] sm:min-h-[660px] overflow-hidden bg-[#171411]"
      >
        <video
          ref={videoRef}
          src={heroVideoSrc}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onLoadedData={handleVideoLoadedData}
          onPlaying={() => setHasVideoStarted(true)}
          onTimeUpdate={() => {
            if (!hasVideoStarted && videoRef.current && videoRef.current.currentTime > 0) {
              setHasVideoStarted(true);
            }
          }}
          className="absolute inset-0 z-0 w-full h-full object-cover object-center"
          style={{
            transform: `translate3d(0, 0, 0) scale(${isMobileViewport ? 1.01 : 1.06})`,
            backfaceVisibility: 'hidden',
          }}
        />
        <img
          src={heroPosterSrc}
          alt=""
          fetchPriority="high"
          decoding="sync"
          className={`pointer-events-none absolute inset-0 z-[1] w-full h-full object-cover object-center transition-opacity duration-200 ${
            hasVideoStarted ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            transform: `translate3d(0, 0, 0) scale(${isMobileViewport ? 1.01 : 1.06})`,
          }}
        />

        {/* Restrained Top & Bottom Gradient Scrim for White Header & Hero Lockup */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#12100E]/58 via-[#12100E]/20 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#12100E]/72 via-[#12100E]/22 to-transparent"
          aria-hidden="true"
        />

        {/* Editorial Hero Overlay — clean 2-font lockup without hero phone or form button */}
        <div className="relative z-20 h-full mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 flex flex-col justify-end pb-10 sm:pb-16">
          <div className="max-w-2xl animate-fade-up">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-7 h-px bg-[#FAF7F2]/65" />
              <p className="font-sans-ui text-[11.5px] sm:text-[13.5px] lg:text-[14.5px] tracking-[0.2em] uppercase text-[#FAF7F2]/90">
                PRIVATE CONSULTATIONS
              </p>
            </div>

            <h1 className="font-display-serif font-normal text-[#FAF7F2] text-[34px] sm:text-[52px] lg:text-[68px] leading-[1.01] tracking-[-0.015em]">
              Design Starts
              <br />
              With a Conversation
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Studio Coordinates — Uniform Typography & Proportions */}
      <section className="py-16 sm:py-28 border-b border-[#161412]/14">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Studio Statement */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="kelly-wordmark-left uppercase text-[12.5px] sm:text-[13px] tracking-[0.04em] text-[#161412]">
                  RM DESIGN STUDIO
                </span>
              </div>
              <p className="font-editorial text-[22px] sm:text-[26px] leading-[1.45] text-[#161412]/90">
                RM Design Studio undertakes tailored residential and commercial interior design
                projects from spatial concept through turnkey execution.
              </p>
            </div>

            {/* Right Column: Clean 2x2 Contact Grid with Strict 2-Font Uniform Sizing */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-[#161412]/14">
              <div className="py-7 sm:pr-8 border-b border-[#161412]/14 space-y-3">
                <div>
                  <span className="kelly-wordmark-left uppercase text-[12.5px] sm:text-[13px] tracking-[0.04em] text-[#161412]">
                    DIRECT TELEPHONE
                  </span>
                </div>
                <div>
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="group inline-flex items-center gap-3 font-editorial text-[18px] sm:text-[19px] leading-[1.5] text-[#161412]"
                  >
                    <Phone className="w-4 h-4 stroke-[1.3] text-[#8E7961] shrink-0" />
                    <span className="editorial-link pb-0.5">{STUDIO_CONTACT.phone}</span>
                  </a>
                </div>
              </div>

              <div className="py-7 sm:pl-8 sm:border-l border-b border-[#161412]/14 space-y-3">
                <div>
                  <span className="kelly-wordmark-left uppercase text-[12.5px] sm:text-[13px] tracking-[0.04em] text-[#161412]">
                    STUDIO EMAIL
                  </span>
                </div>
                <div>
                  <a
                    href={STUDIO_CONTACT.emailHref}
                    className="group inline-flex items-center gap-3 font-editorial text-[18px] sm:text-[19px] leading-[1.5] text-[#161412] break-all"
                  >
                    <Mail className="w-4 h-4 stroke-[1.3] text-[#8E7961] shrink-0" />
                    <span className="editorial-link pb-0.5">{STUDIO_CONTACT.email}</span>
                  </a>
                </div>
              </div>

              <div className="py-7 sm:pr-8 border-b border-[#161412]/14 space-y-3">
                <div>
                  <span className="kelly-wordmark-left uppercase text-[12.5px] sm:text-[13px] tracking-[0.04em] text-[#161412]">
                    STUDIO OFFICE
                  </span>
                </div>
                <address className="not-italic font-editorial text-[18px] sm:text-[19px] leading-[1.52] text-[#161412]">
                  {STUDIO_CONTACT.addressLines.map((line, i) => (
                    <React.Fragment key={line}>
                      {line}
                      {i < STUDIO_CONTACT.addressLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </address>
                <div className="pt-1">
                  <a
                    href={STUDIO_CONTACT.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-editorial text-[15px] text-[#161412] border-b border-[#161412]/65 hover:border-[#161412] pb-0.5 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 stroke-[1.3] text-[#8E7961]" />
                    <span>Open in Google Maps</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] transition-transform duration-500 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              <div className="py-7 sm:pl-8 sm:border-l border-b border-[#161412]/14 space-y-3">
                <div>
                  <span className="kelly-wordmark-left uppercase text-[12.5px] sm:text-[13px] tracking-[0.04em] text-[#161412]">
                    CONSULTATION HOURS
                  </span>
                </div>
                <p className="font-editorial text-[18px] sm:text-[19px] leading-[1.52] text-[#161412]">
                  Monday – Saturday
                  <br />
                  10:30 AM – 6:30 PM IST
                </p>
                <p className="font-editorial text-[15px] text-[#6E655B]">
                  Private studio appointments upon request
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-[#161412]/14 flex flex-wrap items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="group inline-flex items-center gap-3 font-editorial text-[15px] text-[#161412] cursor-pointer"
            >
              <span className="editorial-link pb-0.5">Explore Projects</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="group inline-flex items-center gap-3 font-editorial text-[15px] text-[#6E655B] hover:text-[#161412] cursor-pointer"
            >
              <span className="editorial-link pb-0.5">About Us</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
