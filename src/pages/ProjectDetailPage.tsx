import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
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

type ChapterFilter = 'ALL' | 'SITE_PHOTOS' | 'RENDERS' | 'VIDEOS' | 'PROCESS';

const CURATED_SITE_PHOTOS: Partial<Record<ProjectItem['manifestKey'], string[]>> = {
  'three-solutions': [
    '/projects/three-solutions/sitePhotos/13.jpg',
    '/projects/three-solutions/sitePhotos/22.jpg',
    '/projects/three-solutions/sitePhotos/12.jpg',
    '/projects/three-solutions/sitePhotos/19.jpg',
  ],
  'deval-ben-office': [
    '/projects/deval-ben-office/sitePhotos/kcp-4797.jpg',
    '/projects/deval-ben-office/sitePhotos/kcp-4815.jpg',
    '/projects/deval-ben-office/sitePhotos/kcp-4830.jpg',
    '/projects/deval-ben-office/sitePhotos/kcp-4842.jpg',
  ],
};

const CURATED_SITE_PROCESS: Partial<Record<ProjectItem['manifestKey'], string[]>> = {
  'divya-jyoti': [
    '/projects/divya-jyoti/siteProcess/img20251218130336.jpg',
    '/projects/divya-jyoti/siteProcess/img20251218130348.jpg',
    '/projects/divya-jyoti/siteProcess/img20251218130537.jpg',
    '/projects/divya-jyoti/siteProcess/img20260321115904.jpg',
  ],
  'three-solutions': [
    '/projects/three-solutions/siteProcess/img20260927132024.jpg',
    '/projects/three-solutions/siteProcess/img20261016193720.jpg',
    '/projects/three-solutions/siteProcess/img20261016193727.jpg',
    '/projects/three-solutions/siteProcess/img20261018111423.jpg',
  ],
};

/** Selects explicit hand-picked plates first, falling back cleanly up to maxCount. */
function pickCuratedMedia(
  items: ProjectMediaItem[],
  preferredSrcs: string[] = [],
  maxCount = 4
): ProjectMediaItem[] {
  if (items.length <= maxCount && preferredSrcs.length === 0) return items;

  const picked: ProjectMediaItem[] = [];
  for (const src of preferredSrcs) {
    const match = items.find((item) => item.src === src);
    if (match && !picked.some((p) => p.src === match.src)) {
      picked.push(match);
      if (picked.length === maxCount) return picked;
    }
  }

  const landscape = items.filter((item) => item.orientation === 'landscape');
  const pool = landscape.length >= maxCount ? landscape : items;
  const remainingNeeded = maxCount - picked.length;
  const available = pool.filter(
    (item) => !picked.some((p) => p.src === item.src)
  );
  if (available.length <= remainingNeeded) {
    return [...picked, ...available];
  }

  for (let i = 0; i < remainingNeeded; i++) {
    const idx = Math.round(
      (i * (available.length - 1)) / Math.max(remainingNeeded - 1, 1)
    );
    const candidate = available[idx];
    if (candidate && !picked.some((p) => p.src === candidate.src)) {
      picked.push(candidate);
    }
  }
  return picked;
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
    ...(assets.sitePhotos.length > 0
      ? [{ id: 'SITE_PHOTOS' as const, label: 'Executed Interiors' }]
      : []),
    ...(assets.renders.length > 0
      ? [{ id: 'RENDERS' as const, label: 'Final Design Renders' }]
      : []),
    ...(assets.videos.length > 0
      ? [{ id: 'VIDEOS' as const, label: 'Walkthrough Films' }]
      : []),
    ...(assets.siteProcess.length > 0
      ? [{ id: 'PROCESS' as const, label: 'Site Construction' }]
      : []),
  ];

  const preferredSitePhotos = CURATED_SITE_PHOTOS[project.manifestKey] ?? [];
  const curatedSitePhotos = pickCuratedMedia(
    assets.sitePhotos,
    preferredSitePhotos,
    4
  );
  const siteLandscape = curatedSitePhotos.filter(
    (item) => item.orientation === 'landscape'
  );
  const sitePortrait = curatedSitePhotos.filter(
    (item) => item.orientation === 'portrait'
  );
  const siteOrdered = [...siteLandscape, ...sitePortrait];

  const rendersLandscape = assets.renders.filter(
    (item) => item.orientation === 'landscape'
  );
  const rendersPortrait = assets.renders.filter(
    (item) => item.orientation === 'portrait'
  );
  const rendersOrdered = [...rendersLandscape, ...rendersPortrait];

  const preferredProcess = CURATED_SITE_PROCESS[project.manifestKey] ?? [];
  const curatedSiteProcess = pickCuratedMedia(
    assets.siteProcess,
    preferredProcess,
    4
  );
  const processLandscape = curatedSiteProcess.filter(
    (item) => item.orientation === 'landscape'
  );
  const processPortrait = curatedSiteProcess.filter(
    (item) => item.orientation === 'portrait'
  );
  const processOrdered = [...processLandscape, ...processPortrait];

  const activeLightboxItem =
    lightboxIndex !== null ? lightboxItems[lightboxIndex] : null;

  const fullBleedBannerSrc =
    project.heroImage !== project.coverImage
      ? project.heroImage
      : project.gallery[1]?.image ?? project.heroImage;

  const typeLabel =
    project.category.charAt(0) + project.category.slice(1).toLowerCase();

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
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Bold Extended Project Title */}
            <div className="lg:col-span-4">
              <h1 className="kelly-wordmark-left uppercase text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.12] tracking-[0.02em] text-[#161412] max-w-[85%]">
                {project.title}
              </h1>
            </div>

            {/* Right Column: Horizontal Metadata Columns + Editorial Opening Summary */}
            <div className="lg:col-span-8 space-y-14 sm:space-y-18">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
                <div>
                  <span className="kelly-wordmark-left uppercase text-[9.5px] sm:text-[10.5px] tracking-[0.04em] text-[#161412] block">
                    LOCATION
                  </span>
                  <p className="font-editorial text-[14px] sm:text-[15px] text-[#161412]/80 mt-1">
                    {project.location}
                  </p>
                </div>

                <div>
                  <span className="kelly-wordmark-left uppercase text-[9.5px] sm:text-[10.5px] tracking-[0.04em] text-[#161412] block">
                    TYPE
                  </span>
                  <p className="font-editorial text-[14px] sm:text-[15px] text-[#161412]/80 mt-1">
                    {typeLabel}
                  </p>
                </div>

                <div>
                  <span className="kelly-wordmark-left uppercase text-[9.5px] sm:text-[10.5px] tracking-[0.04em] text-[#161412] block">
                    YEAR
                  </span>
                  <p className="font-editorial text-[14px] sm:text-[15px] text-[#161412]/80 mt-1">
                    {project.year}
                  </p>
                </div>

                <div>
                  <span className="kelly-wordmark-left uppercase text-[9.5px] sm:text-[10.5px] tracking-[0.04em] text-[#161412] block">
                    PALETTE
                  </span>
                  <p className="font-editorial text-[13.5px] sm:text-[14.5px] text-[#161412]/80 mt-1 line-clamp-2">
                    {project.materialFocus}
                  </p>
                </div>
              </div>

              <div className="max-w-[740px] space-y-6">
                <p className="font-editorial text-[19px] sm:text-[23px] leading-[1.48] text-[#161412]">
                  {project.summary}
                </p>

                {assets.documents.length > 0 && (
                  <div className="pt-2">
                    {assets.documents.map((doc) => (
                      <a
                        key={doc.src}
                        href={doc.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-6 py-3 border border-[#161412]/25 hover:border-[#161412] hover:bg-[#161412] hover:text-[#FAF7F2] transition-colors font-editorial italic text-[13px]"
                      >
                        <FileText className="w-3.5 h-3.5 stroke-[1.3]" />
                        <span>Open {doc.label} (PDF)</span>
                      </a>
                    ))}
                  </div>
                )}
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

        <div className="mx-auto max-w-[540px] px-5 sm:px-8 pt-16 sm:pt-24 text-center">
          <p className="font-editorial text-[15.5px] sm:text-[17px] leading-[1.55] text-[#161412]/88">
            {project.architecturalNote}
          </p>
          <p className="font-editorial italic text-[13px] text-[#6E655B] mt-3.5">
            {project.scope}
          </p>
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

          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 font-editorial italic text-[12.5px] text-[#6E655B] hover:text-[#161412] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.3]" />
            <span>Back to Projects</span>
          </button>
        </div>
      </section>

      {/* Complete Unabridged Project Exhibition */}
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* 1. Completed Site Photography — Even Landscape & Portrait Bands */}
        {assets.sitePhotos.length > 0 &&
          (activeTab === 'ALL' || activeTab === 'SITE_PHOTOS') && (
            <section className="space-y-12">
              <div className="pb-6 border-b border-[#161412]/12">
                <span className="kelly-wordmark-left uppercase text-[10.5px] tracking-[0.03em] text-[#6E655B]">
                  COMPLETED PHOTOGRAPHY
                </span>
                <h2 className="font-display-serif text-[32px] sm:text-[42px] leading-tight mt-2">
                  Executed Interiors
                </h2>
              </div>

              {siteLandscape.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {siteLandscape.map((item, idx) => (
                    <figure
                      key={item.src}
                      onClick={() => openLightbox(siteOrdered, idx)}
                      className="group cursor-pointer overflow-hidden bg-[#EAE3D7]"
                    >
                      <img
                        src={item.src}
                        alt={`${project.title} interior`}
                        loading="lazy"
                        className="w-full aspect-[3/2] object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
                      />
                    </figure>
                  ))}
                </div>
              )}

              {sitePortrait.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
                  {sitePortrait.map((item, idx) => (
                    <figure
                      key={item.src}
                      onClick={() =>
                        openLightbox(siteOrdered, siteLandscape.length + idx)
                      }
                      className="group cursor-pointer overflow-hidden bg-[#EAE3D7]"
                    >
                      <img
                        src={item.src}
                        alt={`${project.title} interior`}
                        loading="lazy"
                        className="w-full aspect-[2/3] object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
                      />
                    </figure>
                  ))}
                </div>
              )}
            </section>
          )}

        {/* 2. Final Design Renders — Even Landscape & Portrait Bands */}
        {assets.renders.length > 0 &&
          (activeTab === 'ALL' || activeTab === 'RENDERS') && (
            <section className="space-y-12">
              <div className="pb-6 border-b border-[#161412]/12">
                <span className="kelly-wordmark-left uppercase text-[10.5px] tracking-[0.03em] text-[#6E655B]">
                  ARCHITECTURAL VISUALIZATION
                </span>
                <h2 className="font-display-serif text-[32px] sm:text-[42px] leading-tight mt-2">
                  Final Design Renders
                </h2>
              </div>

              {rendersLandscape.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
                  {rendersLandscape.map((item, idx) => {
                    const matchedGallery = project.gallery.find(
                      (g) => g.image === item.src
                    );
                    const displayTitle = matchedGallery?.room ?? item.label;
                    return (
                      <figure
                        key={item.src}
                        onClick={() => openLightbox(rendersOrdered, idx)}
                        className="group cursor-pointer space-y-3.5"
                      >
                        <div className="overflow-hidden bg-[#EAE3D7]">
                          <img
                            src={item.src}
                            alt={`${project.title} — ${displayTitle}`}
                            loading="lazy"
                            className="w-full aspect-[4/3] object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                          />
                        </div>
                        <figcaption className="space-y-1">
                          <span className="font-display-serif text-[22px] sm:text-[26px] block">
                            {displayTitle}
                          </span>
                          {matchedGallery?.caption && (
                            <p className="font-editorial text-[14px] leading-[1.6] text-[#6E655B] max-w-2xl">
                              {matchedGallery.caption}
                            </p>
                          )}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              )}

              {rendersPortrait.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                  {rendersPortrait.map((item, idx) => {
                    const matchedGallery = project.gallery.find(
                      (g) => g.image === item.src
                    );
                    const displayTitle = matchedGallery?.room ?? item.label;
                    return (
                      <figure
                        key={item.src}
                        onClick={() =>
                          openLightbox(
                            rendersOrdered,
                            rendersLandscape.length + idx
                          )
                        }
                        className="group cursor-pointer space-y-3"
                      >
                        <div className="overflow-hidden bg-[#EAE3D7]">
                          <img
                            src={item.src}
                            alt={`${project.title} — ${displayTitle}`}
                            loading="lazy"
                            className="w-full aspect-[3/4] object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                          />
                        </div>
                        <figcaption className="font-display-serif text-[21px] sm:text-[24px]">
                          {displayTitle}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              )}
            </section>
          )}

        {/* 3. Site Walkthrough Films */}
        {assets.videos.length > 0 &&
          (activeTab === 'ALL' || activeTab === 'VIDEOS') && (
            <section className="space-y-12">
              <div className="pb-6 border-b border-[#161412]/12">
                <span className="kelly-wordmark-left uppercase text-[10.5px] tracking-[0.03em] text-[#6E655B]">
                  MOVING ARCHITECTURE
                </span>
                <h2 className="font-display-serif text-[32px] sm:text-[42px] leading-tight mt-2">
                  Walkthrough &amp; Site Films
                </h2>
              </div>

              {/* Featured Client Testimonial at the top of Walkthrough & Site Films */}
              {assets.videos
                .filter((v) => v.label === 'Client Testimonial')
                .map((vid) => (
                  <div
                    key={vid.src}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-10 border-b border-[#161412]/12"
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
                      <span className="kelly-wordmark-left uppercase text-[10px] tracking-[0.04em] text-[#8E7961]">
                        CLIENT TESTIMONIAL
                      </span>
                      <h3 className="font-display-serif text-[28px] sm:text-[34px] leading-tight">
                        {vid.label}
                      </h3>
                      <p className="font-editorial text-[16px] leading-[1.68] text-[#161412]/80 max-w-xl">
                        Hear directly from the leadership team at {project.title} on collaborating
                        with Risha Mehta from concept visualization through completed workplace
                        handover.
                      </p>
                    </div>
                  </div>
                ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {assets.videos
                  .filter((v) => v.label !== 'Client Testimonial')
                  .map((vid) => {
                    const isLandscape = vid.orientation === 'landscape';
                    return (
                      <div key={vid.src} className="space-y-3">
                        <div
                          className={`relative bg-[#151311] overflow-hidden ${
                            isLandscape ? 'aspect-video' : 'aspect-[9/16] max-h-[520px] w-full'
                          }`}
                        >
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
                        <h3 className="font-display-serif text-[20px] sm:text-[22px]">{vid.label}</h3>
                      </div>
                    );
                  })}
              </div>
            </section>
          )}

        {/* 4. Site Execution & Construction Process — Even Landscape & Portrait Bands */}
        {assets.siteProcess.length > 0 &&
          (activeTab === 'ALL' || activeTab === 'PROCESS') && (
            <section className="space-y-12">
              <div className="pb-6 border-b border-[#161412]/12">
                <span className="kelly-wordmark-left uppercase text-[10.5px] tracking-[0.03em] text-[#6E655B]">
                  EXECUTION ARCHIVE
                </span>
                <h2 className="font-display-serif text-[32px] sm:text-[42px] leading-tight mt-2">
                  Site Construction &amp; Civil Progress
                </h2>
              </div>

              {processLandscape.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {processLandscape.map((item, idx) => (
                    <figure
                      key={item.src}
                      onClick={() => openLightbox(processOrdered, idx)}
                      className="group cursor-pointer overflow-hidden bg-[#EAE3D7]"
                    >
                      <img
                        src={item.src}
                        alt={`${project.title} site progress`}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </figure>
                  ))}
                </div>
              )}

              {processPortrait.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-7">
                  {processPortrait.map((item, idx) => (
                    <figure
                      key={item.src}
                      onClick={() =>
                        openLightbox(
                          processOrdered,
                          processLandscape.length + idx
                        )
                      }
                      className="group cursor-pointer overflow-hidden bg-[#EAE3D7]"
                    >
                      <img
                        src={item.src}
                        alt={`${project.title} site progress`}
                        loading="lazy"
                        className="w-full aspect-[3/4] object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </figure>
                  ))}
                </div>
              )}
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
                <span className="inline-flex items-center gap-2 font-editorial italic text-[13px] text-[#6E655B]">
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                  Previous Project
                </span>
                <p className="font-display-serif text-[28px] sm:text-[34px] group-hover:italic transition-all">
                  {prevProject.title}
                </p>
              </button>
            )}
          </div>

          <div className="md:text-center">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="editorial-link font-editorial italic text-[14px] cursor-pointer"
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
                <span className="inline-flex items-center gap-2 font-editorial italic text-[13px] text-[#6E655B]">
                  Next Project
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <p className="font-display-serif text-[28px] sm:text-[34px] group-hover:italic transition-all">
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
              <p className="kelly-wordmark-left uppercase text-[10px] tracking-[0.04em] text-[#C5AF90]">
                {project.title}
              </p>
              <p className="font-editorial italic text-[16px] sm:text-[18px]">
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
