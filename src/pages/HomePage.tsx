import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { PROJECTS } from '../data/studioData';
import type { PageRoute, ProjectItem } from '../types';

interface HomePageProps {
  isMuted: boolean;
  isHeroPlaying: boolean;
  onLightFrameChange: (isLight: boolean) => void;
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  isMuted,
  isHeroPlaying,
  onLightFrameChange,
  onNavigate,
  onSelectProject,
}) => {
  // Home showcases only highlighted projects; full archive sits inside Portfolio
  const highlightedProjects = PROJECTS.slice(0, 2);

  return (
    <>
      <HeroSection
        isMuted={isMuted}
        isPlaying={isHeroPlaying}
        onLightFrameChange={onLightFrameChange}
        onExploreClick={() => onNavigate('portfolio')}
        onInquireClick={() => onNavigate('contact')}
      />

      {/* Quiet Practice Invitation */}
      <section className="bg-[#F5F1EB] text-[#161412] py-16 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-display-wide text-[10px] tracking-[0.3em] uppercase text-[#6E655B] block">
                RM DESIGN STUDIO · BY RISHA MEHTA
              </span>
              <p className="font-display-serif text-[30px] sm:text-[44px] leading-[1.08] tracking-[-0.015em]">
                Tailored residential &amp; commercial interiors anchored in{' '}
                <span className="italic font-light text-[#6E655B]">
                  lime plaster, natural stone &amp; light.
                </span>
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-8 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex items-center gap-3 text-[10.5px] font-medium tracking-[0.26em] uppercase cursor-pointer"
              >
                <span className="editorial-link pb-0.5">ABOUT US</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] transition-transform duration-500 group-hover:translate-x-1.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="group inline-flex items-center gap-3 text-[10.5px] font-medium tracking-[0.26em] uppercase cursor-pointer"
              >
                <span className="editorial-link pb-0.5">FULL PORTFOLIO</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] transition-transform duration-500 group-hover:translate-x-1.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Interiors — Full-Bleed 50/50 Editorial Split directly above Footer */}
      <section
        aria-label="Featured Interiors"
        className="w-full grid grid-cols-1 md:grid-cols-2"
      >
        {highlightedProjects.map((project) => (
          <article
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group relative overflow-hidden cursor-pointer aspect-[4/5] sm:aspect-[4/3] md:aspect-auto md:h-[78vh] lg:h-[84vh] bg-[#161412]"
          >
            <img
              src={project.coverImage}
              alt={project.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />

            {/* Soft dark bottom scrim so crisp white editorial titles remain legible */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0D0C0B]/75 via-[#0D0C0B]/28 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-8 sm:bottom-14 px-5 sm:px-6 flex flex-col items-center text-center">
              <div className="max-w-[82%] mx-auto">
                <h2 className="kelly-wordmark uppercase text-[#FAF7F2] text-[15px] sm:text-[22px] lg:text-[26px] leading-[1.08] tracking-[0.015em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                  {project.title}
                </h2>
              </div>
              <p className="font-editorial italic text-[17px] sm:text-[20px] leading-snug text-[#FAF7F2]/95 mt-1.5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)]">
                {project.subtitle}
              </p>
              <span className="font-editorial italic text-[13px] tracking-[0.02em] text-[#FAF7F2]/90 border-b border-[#FAF7F2]/75 pb-0.5 mt-4 group-hover:text-white group-hover:border-white transition-colors">
                Discover More
              </span>
            </div>
          </article>
        ))}
      </section>
    </>
  );
};
