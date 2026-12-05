import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from 'lucide-react';
import { getProjectAssets, PROJECTS } from '../data/studioData';
import type { PageRoute, ProjectItem, ProjectMediaItem } from '../types';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
}

type ChapterFilter = 'ALL' | 'VIDEOS' | 'SITE_PHOTOS';

interface PackedRow {
  pattern: string;
  entries: Array<{ item: ProjectMediaItem; index: number }>;
}

/**
 * Packs executed interior photographs strictly in manifest order (Entrance -> Living Room -> Rooms)
 * into full-width 12-column editorial rows with zero orphan half-empty rows.
 */
function packContinuationRows(items: ProjectMediaItem[]): PackedRow[] {
  const n = items.length;
  if (n === 0) return [];

  const codes = items.map((item) => (item.orientation === 'portrait' ? 'P' : 'L')).join('');
  const templates: Array<{ pattern: string; cost: number }> = [
    { pattern: 'PPPP', cost: 0 },
    { pattern: 'LL', cost: 0 },
    { pattern: 'LPP', cost: 1 },
    { pattern: 'PPL', cost: 1 },
    { pattern: 'PLP', cost: 2 },
    { pattern: 'LLL', cost: 2 },
    { pattern: 'PPP', cost: 2 },
    { pattern: 'LP', cost: 3 },
    { pattern: 'PL', cost: 3 },
    { pattern: 'PP', cost: 4 },
    { pattern: 'L', cost: n <= 4 ? 3 : 50 },
  ];

  const dp: Array<{ cost: number; chunks: string[] } | null> = Array(n + 1).fill(null);
  dp[n] = { cost: 0, chunks: [] };

  for (let i = n - 1; i >= 0; i--) {
    let best: { cost: number; chunks: string[] } | null = null;
    for (const tpl of templates) {
      const k = tpl.pattern.length;
      if (i + k <= n && codes.slice(i, i + k) === tpl.pattern) {
        const tail = dp[i + k];
        if (tail) {
          const total = tpl.cost + tail.cost;
          if (!best || total < best.cost) {
            best = { cost: total, chunks: [tpl.pattern, ...tail.chunks] };
          }
        }
      }
    }
    if (!best) {
      const tail = dp[i + 1]!;
      best = { cost: 1000 + tail.cost, chunks: [codes[i], ...tail.chunks] };
    }
    dp[i] = best;
  }

  const rows: PackedRow[] = [];
  let cursor = 0;
  for (const chunk of dp[0]?.chunks ?? []) {
    const entries = items
      .slice(cursor, cursor + chunk.length)
      .map((item, offset) => ({ item, index: cursor + offset }));
    rows.push({ pattern: chunk, entries });
    cursor += chunk.length;
  }
  return rows;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onNavigate,
  onSelectProject,
}) => {
  const assets = getProjectAssets(project.manifestKey);
  const [activeTab, setActiveTab] = useState<ChapterFilter>('ALL');
  const [lightboxItems, setLightboxItems] = useState<ProjectMediaItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideoSrc, setActiveVideoSrc] = useState<string | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);

  useLayoutEffect(() => {
    setActiveTab('ALL');
    setLightboxIndex(null);
    setActiveVideoSrc(null);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const rafId = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
    return () => cancelAnimationFrame(rafId);
  }, [project.id]);

  useEffect(() => {
    const videoEl = activeVideoRef.current;
    if (!videoEl || !activeVideoSrc) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && !entry.isIntersecting && !videoEl.paused) {
          videoEl.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(videoEl);
    return () => {
      observer.disconnect();
      if (!videoEl.paused) videoEl.pause();
    };
  }, [activeVideoSrc, project.id, activeTab]);

  useEffect(() => {
    if (lightboxIndex === null || lightboxItems.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + lightboxItems.length) % lightboxItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, lightboxItems]);

  const openLightbox = (collection: ProjectMediaItem[], index: number) => {
    setLightboxItems(collection);
    setLightboxIndex(index);
  };

  const projectIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex >= 0 && projectIndex < PROJECTS.length - 1
      ? PROJECTS[projectIndex + 1]
      : null;

  const tabs: Array<{ id: ChapterFilter; label: string }> = [
    { id: 'ALL', label: 'All Media' },
    ...(assets.videos.length > 0
      ? [{ id: 'VIDEOS' as const, label: 'Walkthrough' }]
      : []),
    ...(assets.sitePhotos.length > 0
      ? [{ id: 'SITE_PHOTOS' as const, label: 'Executed Interiors' }]
      : []),
  ];

  const testimonialVideos = assets.videos.filter(
    (v) => v.label === 'Client Testimonial'
  );
  const walkthroughVideos = assets.videos.filter(
    (v) => v.label !== 'Client Testimonial'
  );
  const siteOrdered = assets.sitePhotos;
  const continuationRows = packContinuationRows(siteOrdered);

  const activeLightboxItem =
    lightboxIndex !== null ? lightboxItems[lightboxIndex] : null;

  const fullBleedBannerSrc =
    project.heroImage !== project.coverImage
      ? project.heroImage
      : project.gallery[1]?.image ?? project.heroImage;

  return (
    <div className="bg-[#F5F1EB] text-[#161412]">
      {/* 1. Edge-to-Edge Full-Bleed Architectural Hero Photograph (Kelly Project Monograph Style) */}
      <section className="relative w-full aspect-[4/5] sm:aspect-auto sm:h-[82vh] lg:h-[94vh] min-h-[400px] overflow-hidden bg-[#161412]">
        <img
          src={project.coverImage}
          alt={project.title}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
        {/* Soft upper scrim so white transparent navigation remains legible */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#141210]/55 via-[#141210]/18 to-transparent"
          aria-hidden="true"
        />
      </section>

      {/* 2. Kelly-Style Monograph Info Strip & Right-Offset Editorial Narrative */}
      <section className="py-12 sm:py-16 border-b border-[#161412]/12">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 space-y-12 sm:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Bold Extended Project Title */}
            <div className="lg:col-span-4">
              <h1 className="kelly-wordmark-left uppercase text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.12] tracking-[0.02em] text-[#161412] max-w-[85%]">
                {project.title}
              </h1>
            </div>

            {/* Right Column: Horizontal Metadata Columns */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
                <div>
                  <span className="kelly-wordmark-left uppercase text-[12px] tracking-[0.04em] text-[#161412] block">
                    LOCATION
                  </span>
                  <p className="font-editorial text-[15px] sm:text-[16px] text-[#161412]/80 mt-1">
                    {project.location}
                  </p>
                </div>

                <div>
                  <span className="kelly-wordmark-left uppercase text-[12px] tracking-[0.04em] text-[#161412] block">
                    AREA
                  </span>
                  <p className="font-editorial text-[15px] sm:text-[16px] text-[#161412]/80 mt-1">
                    {project.area}
                  </p>
                </div>

                <div>
                  <span className="kelly-wordmark-left uppercase text-[12px] tracking-[0.04em] text-[#161412] block">
                    TIMELINE
                  </span>
                  <p className="font-editorial text-[15px] sm:text-[16px] text-[#161412]/80 mt-1">
                    {project.timeline}
                  </p>
                </div>

                <div>
                  <span className="kelly-wordmark-left uppercase text-[12px] tracking-[0.04em] text-[#161412] block">
                    YEAR
                  </span>
                  <p className="font-editorial text-[15px] sm:text-[16px] text-[#161412]/80 mt-1">
                    {project.year}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="kelly-wordmark-left uppercase text-[14px] sm:text-[15px] tracking-[0.04em] text-[#161412]">
                ABOUT THE PROJECT
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="max-w-[740px]">
                <p className="font-editorial text-[19px] sm:text-[23px] leading-[1.48] text-[#161412]">
                  {project.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Centered Editorial Detail Plate + Poetic Architectural Interlude */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <div className="overflow-hidden bg-[#EAE3D7] aspect-[4/3] sm:aspect-auto">
            <img
              src={project.secondaryImage}
              alt={`${project.title} — detail perspective`}
              className="w-full h-full sm:h-auto sm:max-h-[82vh] object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 4. Second Full-Bleed Edge-to-Edge Showcase Photograph */}
      <section className="w-full aspect-[3/2] sm:aspect-auto sm:h-[68vh] lg:h-[78vh] overflow-hidden bg-[#161412]">
        <img
          src={fullBleedBannerSrc}
          alt={`${project.title} — spatial perspective`}
          className="w-full h-full object-cover object-center"
        />
      </section>

      {/* Chapter Filter Navigation Bar */}
      <section className="md:sticky md:top-[72px] z-30 bg-[#F5F1EB] border-y border-[#161412]/12 py-4">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 sm:gap-9">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                data-active={activeTab === tab.id}
                className={`editorial-link font-editorial text-[14px] cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? 'text-[#161412]'
                    : 'text-[#6E655B] hover:text-[#161412]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Unabridged Project Exhibition */}
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* 1. Client Testimonial (Above Walkthrough & Site Films when present) */}
        {testimonialVideos.length > 0 &&
          (activeTab === 'ALL' || activeTab === 'VIDEOS') && (
            <section className="space-y-12">
              <div className="pb-6 border-b border-[#161412]/12">
                <span className="kelly-wordmark-left uppercase text-[12px] sm:text-[12.5px] tracking-[0.04em] text-[#6E655B]">
                  CLIENT PERSPECTIVE
                </span>
                <h2 className="font-display-serif text-[32px] sm:text-[42px] leading-tight mt-2">
                  Client Testimonial
                </h2>
              </div>

              {testimonialVideos.map((vid) => (
                <div
                  key={vid.src}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
                >
                  <div className="md:col-span-5 flex justify-center md:justify-start">
                    <div className="relative w-full max-w-[320px] aspect-[9/16] bg-[#151311] overflow-hidden">
                      {activeVideoSrc === vid.src ? (
                        <video
                          ref={activeVideoRef}
                          src={vid.src}
                          poster={vid.poster}
                          controls
                          autoPlay
                          playsInline
                          preload="auto"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveVideoSrc(vid.src)}
                          aria-label={`Play ${vid.label}`}
                          className="group relative w-full h-full cursor-pointer text-left"
                        >
                          {vid.poster && (
                            <img
                              src={vid.poster}
                              alt={vid.label}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                          )}
                          <div className="absolute inset-0 bg-[#12100E]/25 group-hover:bg-[#12100E]/35 transition-colors flex items-center justify-center">
                            <span className="w-14 h-14 rounded-full bg-[#FAF7F2]/92 text-[#161412] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </span>
                          </div>
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="md:col-span-7 space-y-4">
                    <span className="kelly-wordmark-left uppercase text-[12px] sm:text-[12.5px] tracking-[0.04em] text-[#8E7961]">
                      IN THE CLIENT&apos;S WORDS
                    </span>
                    <h3 className="font-display-serif text-[28px] sm:text-[34px] leading-tight">
                      {vid.label}
                    </h3>
                    <p className="font-editorial text-[16px] leading-[1.68] text-[#161412]/80 max-w-xl">
                      Hear directly from the leadership team at {project.title} on collaborating
                      with Ar. Risha Mehta from concept visualization through completed workplace
                      handover.
                    </p>
                  </div>
                </div>
              ))}
            </section>
          )}

        {/* 2. Walkthrough & Site Films (Just Above Executed Interiors) */}
        {walkthroughVideos.length > 0 &&
          (activeTab === 'ALL' || activeTab === 'VIDEOS') && (
            <section className="space-y-12">
              <div className="pb-6 border-b border-[#161412]/12">
                <span className="kelly-wordmark-left uppercase text-[12px] sm:text-[12.5px] tracking-[0.04em] text-[#6E655B]">
                  MOVING ARCHITECTURE
                </span>
                <h2 className="font-display-serif text-[32px] sm:text-[42px] leading-tight mt-2">
                  Walkthrough
                </h2>
              </div>

              {(() => {
                const isSingle = walkthroughVideos.length === 1;
                const hasLeadFeatured =
                  walkthroughVideos.length > 3 && walkthroughVideos.length % 3 === 1;
                const featuredVid = hasLeadFeatured ? walkthroughVideos[0] : null;
                const gridVideos = hasLeadFeatured
                  ? walkthroughVideos.slice(1)
                  : walkthroughVideos;

                const renderVideoCard = (vid: typeof walkthroughVideos[number], aspectCls: string) => (
                  <div className={`relative bg-[#151311] overflow-hidden w-full ${aspectCls}`}>
                    {activeVideoSrc === vid.src ? (
                      <video
                        ref={activeVideoRef}
                        src={vid.src}
                        poster={vid.poster}
                        controls
                        autoPlay
                        playsInline
                        preload="auto"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveVideoSrc(vid.src)}
                        aria-label={`Play ${vid.label}`}
                        className="group relative w-full h-full cursor-pointer"
                      >
                        {vid.poster && (
                          <img
                            src={vid.poster}
                            alt={vid.label}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        )}
                        <div className="absolute inset-0 bg-[#12100E]/25 group-hover:bg-[#12100E]/35 transition-colors flex items-center justify-center">
                          <span className="w-12 h-12 rounded-full bg-[#FAF7F2]/92 text-[#161412] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          </span>
                        </div>
                      </button>
                    )}
                  </div>
                );

                if (isSingle) {
                  const singleVid = walkthroughVideos[0];
                  return renderVideoCard(
                    singleVid,
                    singleVid.orientation === 'portrait'
                      ? 'aspect-[9/16] max-w-[380px] mx-auto'
                      : 'aspect-video w-full'
                  );
                }

                return (
                  <div className="space-y-10">
                    {featuredVid && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-[#161412]/12">
                        <div className="md:col-span-5 flex justify-center md:justify-start">
                          {renderVideoCard(
                            featuredVid,
                            featuredVid.orientation === 'portrait'
                              ? 'max-w-[320px] aspect-[9/16]'
                              : 'aspect-video'
                          )}
                        </div>
                        <div className="md:col-span-7 space-y-3">
                          <span className="kelly-wordmark-left uppercase text-[12px] sm:text-[12.5px] tracking-[0.04em] text-[#8E7961]">
                            FEATURED WALKTHROUGH
                          </span>
                          <h3 className="font-display-serif text-[26px] sm:text-[32px] leading-tight">
                            {featuredVid.label}
                          </h3>
                          <p className="font-editorial text-[16px] leading-[1.68] text-[#161412]/80 max-w-xl">
                            Complete architectural tour of {project.title} showcasing completed room
                            transitions, bespoke woodwork and ambient lighting.
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                      {gridVideos.map((vid) => (
                        <div key={vid.src} className="space-y-3">
                          {renderVideoCard(vid, 'aspect-[4/3]')}
                          <h3 className="font-display-serif text-[20px] sm:text-[22px]">{vid.label}</h3>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </section>
          )}

        {/* 3. Completed Site Photography — Continuous Balanced Editorial Grid */}
        {assets.sitePhotos.length > 0 &&
          (activeTab === 'ALL' || activeTab === 'SITE_PHOTOS') && (
            <section className="space-y-12">
              <div className="pb-6 border-b border-[#161412]/12">
                <span className="kelly-wordmark-left uppercase text-[12px] sm:text-[12.5px] tracking-[0.04em] text-[#6E655B]">
                  COMPLETED PHOTOGRAPHY
                </span>
                <h2 className="font-display-serif text-[32px] sm:text-[42px] leading-tight mt-2">
                  Executed Interiors
                </h2>
              </div>

              <div className="space-y-5 sm:space-y-6">
                {continuationRows.map((row, rowIdx) => {
                  const p = row.pattern;
                  const isMixed =
                    p === 'LPP' || p === 'PPL' || p === 'PLP' || p === 'LP' || p === 'PL';
                  return (
                    <div
                      key={`${rowIdx}-${p}`}
                      className={`grid gap-5 sm:gap-6 ${
                        p === 'PPP'
                          ? 'grid-cols-1 sm:grid-cols-3 md:grid-cols-12'
                          : 'grid-cols-2 md:grid-cols-12'
                      }`}
                    >
                      {row.entries.map(({ item, index }) => {
                        const isLand = item.orientation === 'landscape';
                        let spanClass = 'col-span-2 md:col-span-6 aspect-[3/2]';
                        if (p === 'L') {
                          spanClass =
                            'col-span-2 md:col-span-12 aspect-[16/9] sm:aspect-[2/1]';
                        } else if (p === 'LL') {
                          spanClass = 'col-span-2 md:col-span-6 aspect-[3/2]';
                        } else if (p === 'LLL') {
                          spanClass = 'col-span-2 md:col-span-4 aspect-[3/2]';
                        } else if (p === 'PPPP') {
                          spanClass = 'col-span-1 md:col-span-3 aspect-[2/3]';
                        } else if (p === 'PPP') {
                          spanClass = 'col-span-1 md:col-span-4 aspect-[2/3]';
                        } else if (p === 'PP') {
                          spanClass = 'col-span-1 md:col-span-6 aspect-[4/5]';
                        } else if (isMixed) {
                          if (p === 'LP' || p === 'PL') {
                            spanClass = isLand
                              ? 'col-span-2 md:col-span-8 aspect-[3/2] md:aspect-auto md:h-[420px] lg:h-[480px]'
                              : 'col-span-2 md:col-span-4 aspect-[2/3] md:aspect-auto md:h-[420px] lg:h-[480px]';
                          } else {
                            spanClass = isLand
                              ? 'col-span-2 md:col-span-6 aspect-[3/2] md:aspect-auto md:h-[400px] lg:h-[460px]'
                              : 'col-span-1 md:col-span-3 aspect-[2/3] md:aspect-auto md:h-[400px] lg:h-[460px]';
                          }
                        }

                        return (
                          <figure
                            key={item.src}
                            onClick={() => openLightbox(siteOrdered, index)}
                            className={`group cursor-pointer overflow-hidden bg-[#EAE3D7] ${spanClass}`}
                          >
                            <img
                              src={item.src}
                              alt={item.label || `${project.title} interior`}
                              loading="lazy"
                              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
                            />
                          </figure>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
      </div>

      {/* Kelly-Style Prev / Next Project Footer Strip (Ordered, no wrap-around) */}
      <section className="bg-[#EAE3D7] text-[#161412] border-t border-[#161412]/12 py-16 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 grid grid-cols-1 md:grid-cols-3 items-center gap-10">
          <div>
            {prevProject && (
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="group text-left cursor-pointer space-y-1.5"
              >
                <span className="inline-flex items-center gap-2 font-editorial text-[13px] text-[#6E655B]">
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                  Previous Project
                </span>
                <p className="font-display-serif text-[28px] sm:text-[34px] transition-all">
                  {prevProject.title}
                </p>
              </button>
            )}
          </div>

          <div className="md:text-center">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="editorial-link font-editorial text-[14px] cursor-pointer"
            >
              All Projects
            </button>
          </div>

          <div className="md:text-right">
            {nextProject && (
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="group md:text-right cursor-pointer space-y-1.5"
              >
                <span className="inline-flex items-center gap-2 font-editorial text-[13px] text-[#6E655B]">
                  Next Project
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <p className="font-display-serif text-[28px] sm:text-[34px] transition-all">
                  {nextProject.title}
                </p>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Fullscreen Plate Lightbox */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#12100E]/94 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <div
            className="flex items-center justify-between text-[#FAF7F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-0.5">
              <p className="kelly-wordmark-left uppercase text-[12px] tracking-[0.04em] text-[#C5AF90]">
                {project.title}
              </p>
              <p className="font-editorial text-[16px] sm:text-[18px]">
                {project.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="p-2 border border-[#FAF7F2]/25 hover:border-[#FAF7F2] cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxItem.src}
              alt={project.title}
              className="max-w-full max-h-[78vh] object-contain"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length
                )
              }
              className="absolute left-2 sm:left-4 p-2 sm:p-3 bg-[#12100E]/70 hover:bg-[#12100E] border border-[#FAF7F2]/25 text-[#FAF7F2] cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % lightboxItems.length)
              }
              className="absolute right-2 sm:right-4 p-2 sm:p-3 bg-[#12100E]/70 hover:bg-[#12100E] border border-[#FAF7F2]/25 text-[#FAF7F2] cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
