import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DESIGN_PROCESS, STUDIO_PILLARS } from '../data/studioData';
import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const heroTrackRef = useRef<HTMLDivElement | null>(null);
  const videoBoxRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const topTextRef = useRef<HTMLDivElement | null>(null);
  const bottomTextRef = useRef<HTMLDivElement | null>(null);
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
    const startW = isMobileViewport ? 176 : 336;
    const startH = isMobileViewport ? 240 : 206;

    let rafId = 0;
    let isRunning = false;
    let currentProgress = 0;
    let targetProgress = 0;
    let trackTop = 0;
    let scrollable = 1;
    let cachedBoxW = 0;
    let cachedBoxH = 0;

    const measureMetrics = () => {
      const el = heroTrackRef.current;
      if (el) {
        trackTop = el.getBoundingClientRect().top + window.scrollY;
        scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      }
      const box = videoBoxRef.current;
      if (box) {
        cachedBoxW = box.clientWidth;
        cachedBoxH = box.clientHeight;
      }
    };

    const readTargetProgress = () => {
      const passed = Math.min(Math.max(window.scrollY - trackTop, 0), scrollable);
      return passed / scrollable;
    };

    const applyFrame = (progress: number) => {
      const rawExpand = Math.min(1, progress / 0.78);
      const expand = 1 - Math.pow(1 - rawExpand, 3);
      const textFade = Math.max(0, 1 - progress * 2.4);

      const box = videoBoxRef.current;
      if (box && cachedBoxW > 0 && cachedBoxH > 0) {
        const insetX = Math.max(0, (cachedBoxW - startW) / 2) * (1 - expand);
        const insetY = Math.max(0, (cachedBoxH - startH) / 2) * (1 - expand);
        box.style.clipPath = `inset(${insetY.toFixed(2)}px ${insetX.toFixed(2)}px)`;
      }

      if (videoRef.current) {
        const scale = 1.05 - 0.05 * expand;
        videoRef.current.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
      }

      const shiftY = (expand * 46).toFixed(2);
      const opacityStr = textFade.toFixed(4);

      if (topTextRef.current) {
        topTextRef.current.style.opacity = opacityStr;
        topTextRef.current.style.transform = `translate3d(0, -${shiftY}px, 0)`;
      }

      if (bottomTextRef.current) {
        bottomTextRef.current.style.opacity = opacityStr;
        bottomTextRef.current.style.transform = `translate3d(0, ${shiftY}px, 0)`;
      }
    };

    const tick = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        applyFrame(currentProgress);
        isRunning = false;
        return;
      }
      currentProgress += diff * 0.16;
      applyFrame(currentProgress);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetProgress = readTargetProgress();
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      measureMetrics();
      onScroll();
    };

    // Snap immediately on mount / viewport change without initial lerp jump
    measureMetrics();
    targetProgress = readTargetProgress();
    currentProgress = targetProgress;
    applyFrame(currentProgress);

    const video = videoRef.current;
    const track = heroTrackRef.current;
    let observer: IntersectionObserver | null = null;
    if (video && track) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) {
            void video.play().catch(() => {});
          } else if (!video.paused) {
            video.pause();
          }
        },
        { threshold: 0.02 }
      );
      observer.observe(track);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [isMobileViewport]);

  const heroVideoSrc = isMobileViewport
    ? '/videos/about-mobile.mp4'
    : '/videos/about-desktop.mp4';
  const heroPosterSrc = isMobileViewport
    ? '/images/about-poster-mobile.jpg'
    : '/images/about-poster-desktop.jpg';

  const startH = isMobileViewport ? 240 : 206;
  const offsetHalfPx = Math.round(startH / 2 + (isMobileViewport ? 12 : 16));
  const initialClipPath = isMobileViewport
    ? 'inset(calc((72svh - 240px) / 2) calc((100% - 176px) / 2))'
    : 'inset(calc((78svh - 206px) / 2) calc((100% - 336px) / 2))';

  return (
    <div className="bg-[#F5F1EB] text-[#161412]">
      {/* 1. Kelly Wearstler Style Scroll-Expand Hero: RISHA / [MP4 Box] / MEHTA */}
      <section ref={heroTrackRef} className="relative h-[185svh] bg-[#F5F1EB]">
        <div
          className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center pt-[56px] sm:pt-[64px] lg:pt-[72px]"
          style={{ transform: 'translate3d(0, 0, 0)' }}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Top Bold Extended Name: RISHA — fades smoothly upwards on scroll */}
            <div
              ref={topTextRef}
              className="pointer-events-none absolute left-0 right-0 z-20 flex justify-center select-none will-change-transform"
              style={{
                bottom: `calc(50% + ${offsetHalfPx}px)`,
              }}
            >
              <h1 className="kelly-wordmark uppercase text-[#161412] leading-[0.86] whitespace-nowrap tracking-[0.04em] text-[clamp(3.8rem,min(17.5vw,23svh),17.5rem)]">
                RISHA
              </h1>
            </div>

            {/* Center Video Box — GPU clip-path expansion with zero layout thrash */}
            <div
              ref={videoBoxRef}
              className="relative z-10 w-full h-[72svh] md:h-[78svh] overflow-hidden bg-[#151311]"
              style={{
                clipPath: initialClipPath,
                willChange: 'clip-path',
              }}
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
                className="relative z-0 w-full h-full object-cover object-center will-change-transform"
                style={{
                  transform: 'translate3d(0, 0, 0) scale(1.05)',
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
              />
            </div>

            {/* Bottom Bold Extended Name: MEHTA — fades smoothly downwards on scroll */}
            <div
              ref={bottomTextRef}
              className="pointer-events-none absolute left-0 right-0 z-20 flex justify-center select-none will-change-transform"
              style={{
                top: `calc(50% + ${offsetHalfPx}px)`,
              }}
            >
              <span
                aria-hidden="true"
                className="kelly-wordmark uppercase text-[#161412] leading-[0.86] whitespace-nowrap tracking-[0.04em] text-[clamp(3.8rem,min(17.5vw,23svh),17.5rem)]"
              >
                MEHTA
              </span>
            </div>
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
            {/* Left Column: Bold Extended ABOUT Heading */}
            <div className="lg:col-span-2 pt-1">
              <h2 className="kelly-wordmark-left uppercase text-[15px] sm:text-[17px] tracking-[0.03em] text-[#161412]">
                ABOUT
              </h2>
            </div>

            {/* Center Column: Tall Portrait Frame with Founder Photograph */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/4] w-full sm:max-h-[82vh] bg-[#EAE3D7] overflow-hidden">
                <img
                  src="/images/risha-mehta-portrait.jpg"
                  alt="Risha Mehta, Founder and Principal Interior Designer at RM Design Studio"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>

            {/* Right Column: Clean Editorial Biography Prose */}
            <div className="lg:col-span-4 lg:pt-1 space-y-6 font-editorial text-[16px] sm:text-[17.5px] leading-[1.6] text-[#161412]/88">
              <p>
                Risha Mehta is the founder and principal interior designer of RM Design Studio,
                shaping a calm language of modern luxury through spatial proportion, honest craft
                and tactile materiality across residential and commercial interiors.
              </p>
              <p>
                Her studio creates work that moves naturally between private homes and bespoke
                workplaces: sculpted lime plaster walls alongside veined Calacatta marble, fluted
                warm oak joinery and soft indirect architectural lighting tuned to everyday life.
              </p>
              <p>
                Curiosity drives the practice from early 3D visualization through hands-on turnkey
                execution—tailoring every joinery detail, stone slab and surface to the people
                inhabiting the room so no space ever repeats a formula.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Pillars — Obsidian Black Section */}
      <section className="py-14 sm:py-28 bg-[#151311] text-[#FAF7F2]">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
          <div className="mb-12 sm:mb-14">
            <span className="font-display-wide text-[10px] tracking-[0.3em] uppercase text-[#C5AF90]">
              01 / DESIGN PHILOSOPHY
            </span>
            <h2 className="font-display-serif text-[34px] sm:text-[46px] leading-[1.06] mt-3">
              Three Pillars of the Practice
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {STUDIO_PILLARS.map((pillar) => (
              <div key={pillar.code} className="pt-6 border-t border-[#FAF7F2]/16 space-y-4">
                <span className="font-editorial italic text-[28px] text-[#C5AF90] block">
                  {pillar.code}.
                </span>
                <h3 className="font-sans-ui text-[11.5px] font-medium tracking-[0.24em] uppercase text-[#FAF7F2]">
                  {pillar.title}
                </h3>
                <p className="text-[14px] leading-[1.8] text-[#FAF7F2]/75">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / METHODOLOGY — Warm Travertine Beige Section matching Pillars Palette above Footer */}
      <section className="bg-[#EAE3D7]/65 text-[#161412] py-16 sm:py-32">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="font-display-wide text-[10px] tracking-[0.3em] uppercase text-[#6E655B]">
                  02 / HOW WE WORK
                </span>
                <h2 className="font-display-serif text-[36px] sm:text-[48px] leading-[1.05] mt-3">
                  From Spatial Concept to{' '}
                  <span className="italic font-light text-[#6E655B]">Final Light</span>
                </h2>
              </div>

              <div className="aspect-[4/3] border border-[#161412]/14 overflow-hidden">
                <img
                  src="/projects/divya-jyoti/renders/parent-s-bedroom.jpg"
                  alt="Sculptural Plaster Headboard Detail"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#161412]/14 border-t border-b border-[#161412]/14">
              {DESIGN_PROCESS.map((stage) => (
                <div
                  key={stage.step}
                  className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4"
                >
                  <span className="sm:col-span-2 font-sans-ui text-[10.5px] tracking-[0.28em] text-[#8E7961]">
                    {stage.step}
                  </span>
                  <div className="sm:col-span-10 space-y-2.5">
                    <h3 className="font-display-serif text-[26px] leading-snug text-[#161412]">
                      {stage.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.75] text-[#6E655B] max-w-xl">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-[#161412]/14 flex flex-wrap items-center justify-between gap-6">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="group inline-flex items-center gap-3 text-[11px] tracking-[0.26em] uppercase text-[#161412] cursor-pointer"
            >
              <span className="editorial-link pb-0.5">EXPLORE FULL PORTFOLIO</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex items-center gap-3 text-[11px] tracking-[0.26em] uppercase text-[#6E655B] hover:text-[#161412] cursor-pointer"
            >
              <span className="editorial-link pb-0.5">CONTACT THE STUDIO</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
