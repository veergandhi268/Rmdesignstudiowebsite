import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import type { PageRoute, ProjectItem } from '../types';

interface PortfolioPageProps {
  initialCategory?: 'ALL' | ProjectItem['category'];
  scrollToArchiveOnMount?: boolean;
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: Array<'ALL' | ProjectItem['category']> = [
  'ALL',
  'RESIDENTIAL',
  'COMMERCIAL',
];

const CATEGORY_SECTIONS: Array<{
  key: ProjectItem['category'];
  title: string;
  statement: string;
}> = [
  {
    key: 'RESIDENTIAL',
    title: 'RESIDENTIAL',
    statement:
      'Warm plaster sits beside veined stone, fluted millwork against tailored textiles. The dialogue between honest textures keeps every residence calm, personal and enduring.',
  },
  {
    key: 'COMMERCIAL',
    title: 'COMMERCIAL',
    statement:
      'Each workplace is drawn from its own brief: the rhythm of the studio, its light and its craft, so the architecture holds daily focus without feeling corporate.',
  },
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  initialCategory = 'ALL',
  scrollToArchiveOnMount = false,
  onNavigate,
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<'ALL' | ProjectItem['category']>(
    initialCategory
  );

  useEffect(() => {
    setActiveCategory(initialCategory);
    if (scrollToArchiveOnMount) {
      const rafId = requestAnimationFrame(() => {
        const el = document.getElementById('projects-archive');
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
        }
      });
      return () => cancelAnimationFrame(rafId);
    }
  }, [initialCategory, scrollToArchiveOnMount]);

  const visibleSections =
    activeCategory === 'ALL'
      ? CATEGORY_SECTIONS
      : CATEGORY_SECTIONS.filter((section) => section.key === activeCategory);

  const selectAndScroll = (category: 'ALL' | ProjectItem['category']) => {
    setActiveCategory(category);
    const el = document.getElementById('projects-archive');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#F5F1EB] text-[#161412]">
      {/* Kelly-Inspired Full-Bleed Beige Architectural Salon Hero coinciding cleanly behind Header */}
      <section className="relative w-full h-[80svh] sm:h-[88svh] lg:h-[94vh] min-h-[540px] sm:min-h-[640px] overflow-hidden bg-[#161412] flex items-center justify-center">
        <img
          src="/images/projects-hero-salon.jpg"
          alt="RM Design Studio travertine oak and beige boucle salon alcove"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Upper Scrim for Transparent White Header Contrast + Soft Center Vignette */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#12100E]/62 via-[#12100E]/22 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,16,14,0.42)_0%,rgba(18,16,14,0.16)_50%,rgba(18,16,14,0.06)_100%)]"
          aria-hidden="true"
        />

        {/* Centered Vertical Serif Overlay Stack */}
        <nav
          aria-label="Projects Hero Shortcuts"
          className="relative z-20 pt-12 sm:pt-10 px-6 flex flex-col items-center text-center gap-1.5 sm:gap-2.5 drop-shadow-[0_2px_18px_rgba(0,0,0,0.52)]"
        >
          <button
            type="button"
            onClick={() => selectAndScroll('ALL')}
            className="font-editorial text-[24px] sm:text-[34px] lg:text-[40px] leading-[1.28] text-[#FAF7F2] hover:italic hover:text-[#EAE3D7] transition-all cursor-pointer"
          >
            All Projects
          </button>
          <button
            type="button"
            onClick={() => selectAndScroll('RESIDENTIAL')}
            className="font-editorial text-[24px] sm:text-[34px] lg:text-[40px] leading-[1.28] text-[#FAF7F2] hover:italic hover:text-[#EAE3D7] transition-all cursor-pointer"
          >
            Residential
          </button>
          <button
            type="button"
            onClick={() => selectAndScroll('COMMERCIAL')}
            className="font-editorial text-[24px] sm:text-[34px] lg:text-[40px] leading-[1.28] text-[#FAF7F2] hover:italic hover:text-[#EAE3D7] transition-all cursor-pointer"
          >
            Commercial
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="font-editorial text-[24px] sm:text-[34px] lg:text-[40px] leading-[1.28] text-[#FAF7F2] hover:italic hover:text-[#EAE3D7] transition-all cursor-pointer"
          >
            Studio Philosophy
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-editorial text-[24px] sm:text-[34px] lg:text-[40px] leading-[1.28] text-[#FAF7F2] hover:italic hover:text-[#EAE3D7] transition-all cursor-pointer"
          >
            Book a Consultation
          </button>
        </nav>
      </section>

      {/* Filter Strip matching the Editorial Projects Index */}
      <div
        id="projects-archive"
        className="border-b border-[#161412]/12 py-4 sm:py-5"
      >
        <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10 flex items-center justify-center sm:justify-between gap-4">
          <span className="hidden sm:inline font-editorial italic text-[14.5px] text-[#6E655B]">
            Interior Design Archive
          </span>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-9">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                data-active={activeCategory === category}
                className={`editorial-link font-editorial text-[13px] font-normal tracking-[0.18em] uppercase cursor-pointer transition-colors ${
                  activeCategory === category
                    ? 'text-[#161412]'
                    : 'text-[#6E655B] hover:text-[#161412]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Residential (Warm Limestone) & Commercial (Obsidian Black) Sections */}
      {visibleSections.map((section) => {
        const sectionProjects = PROJECTS.filter(
          (project) => project.category === section.key
        );
        const isCommercial = section.key === 'COMMERCIAL';

        return (
          <section
            key={section.key}
            aria-label={section.title}
            className={
              isCommercial
                ? 'bg-[#151311] text-[#FAF7F2]'
                : 'bg-[#F5F1EB] text-[#161412]'
            }
          >
            {/* Centered Category Banner */}
            <div
              className={`py-16 sm:py-24 px-5 sm:px-8 border-b text-center ${
                isCommercial ? 'border-[#FAF7F2]/14' : 'border-[#161412]/12'
              }`}
            >
              <h2
                className={`kelly-wordmark uppercase text-[24px] sm:text-[30px] lg:text-[34px] leading-none tracking-[0.02em] ${
                  isCommercial ? 'text-[#FAF7F2]' : 'text-[#161412]'
                }`}
              >
                {section.title}
              </h2>
              <p
                className={`font-editorial text-[15px] sm:text-[18px] leading-[1.48] max-w-[540px] mx-auto mt-3.5 ${
                  isCommercial ? 'text-[#FAF7F2]/80' : 'text-[#161412]/85'
                }`}
              >
                {section.statement}
              </p>
            </div>

            {/* Even Full-Row Project Strips (Left Title/Link + Side-by-Side Diptych) */}
            <div>
              {sectionProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className={`group cursor-pointer border-b py-6 sm:py-8 transition-colors ${
                    isCommercial
                      ? 'border-[#FAF7F2]/14 hover:bg-[#FAF7F2]/[0.04]'
                      : 'border-[#161412]/12 hover:bg-[#EAE3D7]/35'
                  }`}
                >
                  <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-[22%_25%_1fr] gap-3 sm:gap-4 items-start">
                    {/* Left Column: Bold Extended Title + Underlined Italic CTA */}
                    <div className="pt-0.5 lg:pt-1 pr-4 flex flex-col items-start">
                      <h3
                        className={`kelly-wordmark-left uppercase text-[15px] sm:text-[17px] lg:text-[18px] leading-[1.16] tracking-[0.02em] max-w-[88%] ${
                          isCommercial ? 'text-[#FAF7F2]' : 'text-[#161412]'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <span
                        className={`font-editorial italic text-[14.5px] tracking-[0.02em] border-b pb-0.5 mt-2.5 inline-block transition-colors ${
                          isCommercial
                            ? 'text-[#FAF7F2]/85 border-[#FAF7F2]/65 group-hover:text-white group-hover:border-white'
                            : 'text-[#161412]/85 border-[#161412]/65 group-hover:text-[#161412] group-hover:border-[#161412]'
                        }`}
                      >
                        Explore the Project
                      </span>
                    </div>

                    {/* Side-by-Side Diptych Frames across ALL viewports */}
                    <div className="grid grid-cols-[40%_1fr] gap-2 sm:gap-3 lg:contents">
                      {/* Middle Frame: Secondary Detail / Interior Plate */}
                      <div
                        className={`overflow-hidden h-[205px] sm:h-[340px] lg:h-[430px] xl:h-[490px] ${
                          isCommercial ? 'bg-[#221F1C]' : 'bg-[#EAE3D7]'
                        }`}
                      >
                        <img
                          src={project.secondaryImage}
                          alt={`${project.title} detail`}
                          className="w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Right Frame: Wide Interior Photograph */}
                      <div
                        className={`overflow-hidden h-[205px] sm:h-[340px] lg:h-[430px] xl:h-[490px] ${
                          isCommercial ? 'bg-[#221F1C]' : 'bg-[#EAE3D7]'
                        }`}
                      >
                        <img
                          src={
                            project.id === 'deval-ben-office'
                              ? project.heroImage
                              : project.coverImage
                          }
                          alt={project.title}
                          className="w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}

      {/* Back to Top Utility Row */}
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10 py-6 flex justify-end">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 bg-[#0D0C0B] text-[#FAF7F2] px-5 py-2.5 font-editorial italic text-[13.5px] tracking-[0.03em] hover:bg-[#2A2622] transition-colors cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 stroke-[1.4]" />
        </button>
      </div>

      {/* Studio Consultation Invitation */}
      <section className="bg-[#EAE3D7] text-[#161412] py-16 sm:py-20 border-t border-[#161412]/12">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="kelly-wordmark-left text-[12px] sm:text-[12.5px] tracking-[0.06em] uppercase text-[#6E655B]">
              INQUIRIES &amp; CONSULTATIONS
            </p>
            <p className="font-display-serif text-[28px] sm:text-[34px] mt-1.5">
              Have an interior project in mind?
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="group inline-flex items-center gap-3 font-editorial text-[13px] font-normal tracking-[0.18em] uppercase cursor-pointer"
          >
            <span className="editorial-link pb-0.5">CONTACT US</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.3] transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  );
};
