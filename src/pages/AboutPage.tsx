import React, { useEffect, useRef, useState } from 'react';
import { DESIGN_PROCESS } from '../data/studioData';
import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = () => {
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

  useEffect(() => {
    const video = videoRef.current;
    const section = heroSectionRef.current;
    if (!video || !section) return;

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
  }, [isMobileViewport]);

  const heroVideoSrc = isMobileViewport
    ? '/videos/about-mobile.mp4'
    : '/videos/about-desktop.mp4';
  const heroPosterSrc = isMobileViewport
    ? '/images/about-poster-mobile.jpg'
    : '/images/about-poster-desktop.jpg';

  return (
    <div className="bg-[#F5F1EB] text-[#161412]">
      {/* 1. Full-Bleed Architectural MP4 Hero with Overlaid Typography */}
      <section
        ref={heroSectionRef}
        className="relative w-full h-[100svh] min-h-[540px] sm:min-h-[660px] overflow-hidden bg-[#171411]"
      >
        <video
          ref={videoRef}
          src={heroVideoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedData={() => {
            void videoRef.current?.play().catch(() => {});
          }}
          onPlaying={() => setHasVideoStarted(true)}
          onTimeUpdate={() => {
            if (!hasVideoStarted && videoRef.current && videoRef.current.currentTime > 0) {
              setHasVideoStarted(true);
            }
          }}
          className="absolute inset-0 z-0 w-full h-full object-cover object-center"
          style={{
            transform: 'translate3d(0, 0, 0) scale(1.02)',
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
          style={{ transform: 'translate3d(0, 0, 0) scale(1.02)' }}
        />

        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#12100E]/58 via-[#12100E]/20 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#12100E]/72 via-[#12100E]/22 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-20 h-full mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 flex flex-col justify-end pb-10 sm:pb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-7 h-px bg-[#FAF7F2]/65" />
              <p className="kelly-wordmark-left text-[11.5px] sm:text-[14px] lg:text-[15.5px] tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#FAF7F2]/90 max-w-[85%] sm:max-w-none">
                FOUNDER &amp; PRINCIPAL ARCHITECT
              </p>
            </div>
            <h1 className="font-display-serif font-normal text-[#FAF7F2] text-[38px] sm:text-[56px] lg:text-[72px] leading-[1.01] tracking-[0.005em]">
              Ar. Risha Mehta
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Kelly Wearstler Style 3-Column ABOUT + Portrait + Bio Section */}
      <section
        id="founder-about-section"
        className="py-16 sm:py-24 border-b border-[#161412]/12 bg-[#F5F1EB]"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Title Heading */}
            <div className="lg:col-span-2 pt-1">
              <h2 className="font-display-serif font-bold uppercase text-[17px] sm:text-[19px] tracking-[0.08em] text-[#161412]">
                ABOUT
              </h2>
            </div>

            {/* Center Column: Tall Portrait Frame with Founder Photograph */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/4] w-full sm:max-h-[82vh] bg-[#EAE3D7] overflow-hidden">
                <img
                  src="/images/risha-mehta-portrait.jpg"
                  alt="Ar. Risha Mehta, Founder and Principal Architect at RM Design Studio"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            {/* Right Column: Clean Editorial Biography Prose */}
            <div className="lg:col-span-4 lg:pt-1 space-y-6 font-editorial text-[16px] sm:text-[17.5px] leading-[1.6] text-[#161412]/88">
              <p>
                Ar. Risha Mehta is the founder and principal architect of RM Design Studio. Backed
                by a formal architectural degree and 6+ years of practice, she leads residential and
                commercial interior projects from spatial concept through completion.
              </p>
              <p>
                Her studio prioritizes clear space planning, functional detailing and durable
                material palettes—balancing natural stone, bespoke timber joinery and balanced
                architectural lighting across private residences and modern workplaces.
              </p>
              <p>
                Every commission moves smoothly from layout planning and detailed working drawings to
                turnkey execution on site, ensuring timelines, finishes and budgets stay aligned with
                each client&apos;s brief.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / METHODOLOGY — Warm Travertine Beige Section above Footer */}
      <section className="bg-[#EAE3D7]/65 text-[#161412] py-16 sm:py-32">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="kelly-wordmark-left text-[13px] sm:text-[14px] tracking-[0.22em] uppercase text-[#6E655B]">
                  01 / HOW WE WORK
                </span>
                <h2 className="font-display-serif text-[36px] sm:text-[48px] leading-[1.05] mt-3">
                  From Spatial Concept to{' '}
                  <span className="font-normal text-[#6E655B]">Execution</span>
                </h2>
              </div>

              <div className="aspect-[4/3] border border-[#161412]/14 overflow-hidden">
                <img
                  src="/images/about-workflow.jpg"
                  alt="RM Design Studio architectural interior craft"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 relative pl-10 sm:pl-14">
              {/* Continuous curved timeline SVG flowing from stage 1 to stage 4 */}
              <svg
                aria-hidden="true"
                viewBox="0 0 40 400"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-1 sm:left-2 top-6 bottom-6 w-7 h-[calc(100%-3rem)] text-[#8E7961]/55"
              >
                <path
                  d="M 20 8 C 34 55, 6 95, 20 138 C 34 180, 6 220, 20 264 C 34 308, 6 350, 20 392"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>

              <div className="space-y-10 sm:space-y-12">
                {DESIGN_PROCESS.map((stage) => (
                  <div key={stage.step} className="relative space-y-2">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[30px] sm:-left-[42px] top-2.5 w-2.5 h-2.5 rounded-full bg-[#161412] ring-4 ring-[#EAE3D7]"
                    />
                    <h3 className="font-display-serif text-[25px] sm:text-[27px] leading-snug text-[#161412]">
                      {stage.title}
                    </h3>
                    <p className="font-editorial text-[15px] sm:text-[15.5px] leading-[1.72] text-[#6E655B] max-w-xl">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
