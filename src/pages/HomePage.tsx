import React from 'react';
import { HeroSection } from '../components/HeroSection';
import type { ProjectItem } from '../types';

interface HomePageProps {
  isMuted: boolean;
  isHeroPlaying: boolean;
  onLightFrameChange: (isLight: boolean) => void;
  onSelectCategory: (category: ProjectItem['category']) => void;
}

const HOME_DISCIPLINES: Array<{
  category: ProjectItem['category'];
  title: string;
  subtitle: string;
  image: string;
}> = [
  {
    category: 'RESIDENTIAL',
    title: 'RESIDENTIAL',
    subtitle: 'Private Residences & Bespoke Living',
    image: '/images/home-residential.jpg',
  },
  {
    category: 'COMMERCIAL',
    title: 'COMMERCIAL',
    subtitle: 'Executive Offices & Modern Workplaces',
    image: '/images/home-commercial.jpg',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  isMuted,
  isHeroPlaying,
  onLightFrameChange,
  onSelectCategory,
}) => {
  return (
    <>
      <HeroSection
        isMuted={isMuted}
        isPlaying={isHeroPlaying}
        onLightFrameChange={onLightFrameChange}
      />

      {/* Quiet Practice Invitation */}
      <section className="bg-[#F5F1EB] text-[#161412] py-16 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-4xl space-y-5">
            <span className="font-display-wide text-[13px] sm:text-[15px] tracking-[0.14em] uppercase text-[#6E655B] block">
              RM DESIGN STUDIO · BY AR. RISHA MEHTA
            </span>
            <p className="font-display-serif text-[30px] sm:text-[44px] leading-[1.1] tracking-[-0.015em]">
              Bespoke residential interiors and modern commercial spaces,{' '}
              <span className="italic font-normal text-[#6E655B]">
                designed from concept through turnkey execution.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Residential & Commercial — Full-Bleed 50/50 Editorial Split directly above Footer */}
      <section
        aria-label="Residential and Commercial Portfolio"
        className="w-full grid grid-cols-1 md:grid-cols-2"
      >
        {HOME_DISCIPLINES.map((item) => (
          <article
            key={item.category}
            onClick={() => onSelectCategory(item.category)}
            className="group relative overflow-hidden cursor-pointer aspect-[4/5] sm:aspect-[4/3] md:aspect-auto md:h-[78vh] lg:h-[84vh] bg-[#161412]"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />

            {/* Rich bottom scrim so crisp white typography pops cleanly on bright interiors */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0D0C0B]/88 via-[#0D0C0B]/48 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-8 sm:bottom-14 px-5 sm:px-6 flex flex-col items-center text-center">
              <div className="max-w-[85%] mx-auto">
                <h2 className="kelly-wordmark uppercase text-[#FAF7F2] text-[24px] sm:text-[32px] lg:text-[36px] leading-[1.06] tracking-[0.02em] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">
                  {item.title}
                </h2>
              </div>
              <p className="font-editorial italic text-[17px] sm:text-[21px] leading-snug text-[#FAF7F2] mt-2 drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]">
                {item.subtitle}
              </p>
              <span className="font-editorial italic text-[14px] sm:text-[15px] tracking-[0.02em] text-[#FAF7F2]/95 border-b border-[#FAF7F2]/80 pb-0.5 mt-4 group-hover:text-white group-hover:border-white transition-colors">
                Discover More
              </span>
            </div>
          </article>
        ))}
      </section>
    </>
  );
};
