import React, { useState } from 'react';
import { Facebook, Instagram, Minus, Plus } from 'lucide-react';
import { PROJECTS, STUDIO_CONTACT } from '../data/studioData';
import type { PageRoute, ProjectItem } from '../types';

interface FooterSectionProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
}

type FooterGroupKey = 'NAVIGATION' | 'PROJECTS' | 'CONTACT DETAILS';

export const FooterSection: React.FC<FooterSectionProps> = ({
  activePage,
  onNavigate,
  onSelectProject,
}) => {
  const isHome = activePage === 'home';
  const [openMobileGroup, setOpenMobileGroup] = useState<FooterGroupKey | null>(null);

  const toggleGroup = (group: FooterGroupKey) => {
    setOpenMobileGroup((prev) => (prev === group ? null : group));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0D0C0B] text-[#FAF7F2] pt-14 sm:pt-24 pb-8">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-12 sm:pb-24">
          <div className="lg:col-span-5 space-y-3.5 max-w-md">
            <p className="kelly-wordmark-left uppercase text-[10px] tracking-[0.04em] text-[#C5AF90]">
              INTERIOR DESIGN STUDIO
            </p>
            <p className="font-editorial text-[20px] sm:text-[25px] leading-[1.38] text-[#FAF7F2]/90">
              Thoughtful spatial planning, architectural interiors and enduring material craft.
            </p>
          </div>

          {/* Mobile Accordion Columns matching Kelly Wearstler (+ / -) */}
          <div className="sm:hidden border-t border-b border-[#FAF7F2]/16 divide-y divide-[#FAF7F2]/16">
            <div>
              <button
                type="button"
                onClick={() => toggleGroup('NAVIGATION')}
                className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                aria-expanded={openMobileGroup === 'NAVIGATION'}
              >
                <span className="kelly-wordmark-left uppercase text-[11px] tracking-[0.03em] text-[#FAF7F2]">
                  NAVIGATION
                </span>
                {openMobileGroup === 'NAVIGATION' ? (
                  <Minus className="w-3.5 h-3.5 text-[#FAF7F2]/75" />
                ) : (
                  <Plus className="w-3.5 h-3.5 text-[#FAF7F2]/75" />
                )}
              </button>
              {openMobileGroup === 'NAVIGATION' && (
                <ul className="pb-5 space-y-2.5 font-editorial text-[14.5px] text-[#FAF7F2]/80">
                  <li>
                    <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#FAF7F2]">
                      Home
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#FAF7F2]">
                      About Us
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#FAF7F2]">
                      Contact Us
                    </button>
                  </li>
                </ul>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleGroup('PROJECTS')}
                className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                aria-expanded={openMobileGroup === 'PROJECTS'}
              >
                <span className="kelly-wordmark-left uppercase text-[11px] tracking-[0.03em] text-[#FAF7F2]">
                  PROJECTS
                </span>
                {openMobileGroup === 'PROJECTS' ? (
                  <Minus className="w-3.5 h-3.5 text-[#FAF7F2]/75" />
                ) : (
                  <Plus className="w-3.5 h-3.5 text-[#FAF7F2]/75" />
                )}
              </button>
              {openMobileGroup === 'PROJECTS' && (
                <ul className="pb-5 space-y-2.5 font-editorial text-[14.5px] text-[#FAF7F2]/80">
                  {PROJECTS.map((proj) => (
                    <li key={proj.id}>
                      <button
                        type="button"
                        onClick={() => onSelectProject(proj)}
                        className="hover:text-[#FAF7F2] text-left"
                      >
                        {proj.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleGroup('CONTACT DETAILS')}
                className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                aria-expanded={openMobileGroup === 'CONTACT DETAILS'}
              >
                <span className="kelly-wordmark-left uppercase text-[11px] tracking-[0.03em] text-[#FAF7F2]">
                  CONTACT DETAILS
                </span>
                {openMobileGroup === 'CONTACT DETAILS' ? (
                  <Minus className="w-3.5 h-3.5 text-[#FAF7F2]/75" />
                ) : (
                  <Plus className="w-3.5 h-3.5 text-[#FAF7F2]/75" />
                )}
              </button>
              {openMobileGroup === 'CONTACT DETAILS' && (
                <ul className="pb-5 space-y-3 font-editorial text-[14px] leading-[1.55] text-[#FAF7F2]/80">
                  <li>
                    <a href={STUDIO_CONTACT.phoneHref} className="hover:text-[#FAF7F2]">
                      {STUDIO_CONTACT.phone}
                    </a>
                  </li>
                  <li>
                    <a href={STUDIO_CONTACT.emailHref} className="hover:text-[#FAF7F2] break-all">
                      {STUDIO_CONTACT.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={STUDIO_CONTACT.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[#FAF7F2]/75 hover:text-[#FAF7F2]"
                    >
                      {STUDIO_CONTACT.addressLines.map((line, i) => (
                        <React.Fragment key={line}>
                          {line}
                          {i < STUDIO_CONTACT.addressLines.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </a>
                  </li>
                  <li className="pt-1 flex flex-wrap items-center gap-5">
                    <a
                      href={STUDIO_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#FAF7F2]/85 hover:text-[#FAF7F2]"
                    >
                      <Instagram className="w-3.5 h-3.5 stroke-[1.4] text-[#C5AF90]" />
                      <span>{STUDIO_CONTACT.instagramHandle}</span>
                    </a>
                    <a
                      href={STUDIO_CONTACT.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#FAF7F2]/85 hover:text-[#FAF7F2]"
                    >
                      <Facebook className="w-3.5 h-3.5 stroke-[1.4] text-[#C5AF90]" />
                      <span>Facebook</span>
                    </a>
                  </li>
                </ul>
              )}
            </div>
          </div>

          {/* Tablet / Desktop 3-Column Layout */}
          <div className="hidden sm:grid lg:col-span-7 sm:grid-cols-3 gap-10 lg:pl-12">
            <div className="space-y-4">
              <p className="kelly-wordmark-left uppercase text-[10px] tracking-[0.04em] text-[#FAF7F2]">
                NAVIGATION
              </p>
              <ul className="space-y-2.5 font-editorial text-[14px] text-[#FAF7F2]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="editorial-link hover:text-[#FAF7F2] cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="editorial-link hover:text-[#FAF7F2] cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="editorial-link hover:text-[#FAF7F2] cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="kelly-wordmark-left uppercase text-[10px] tracking-[0.04em] text-[#FAF7F2]">
                PROJECTS
              </p>
              <ul className="space-y-2.5 font-editorial text-[14px] text-[#FAF7F2]/80">
                {PROJECTS.map((proj) => (
                  <li key={proj.id}>
                    <button
                      type="button"
                      onClick={() => onSelectProject(proj)}
                      className="editorial-link hover:text-[#FAF7F2] cursor-pointer text-left"
                    >
                      {proj.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="kelly-wordmark-left uppercase text-[10px] tracking-[0.04em] text-[#FAF7F2]">
                CONTACT DETAILS
              </p>
              <ul className="space-y-3 font-editorial text-[13.5px] leading-[1.55] text-[#FAF7F2]/80">
                <li>
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="editorial-link hover:text-[#FAF7F2]"
                  >
                    {STUDIO_CONTACT.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={STUDIO_CONTACT.emailHref}
                    className="editorial-link hover:text-[#FAF7F2] break-all"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </li>
                <li className="pt-1">
                  <a
                    href={STUDIO_CONTACT.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[#FAF7F2]/75 hover:text-[#FAF7F2] transition-colors"
                    title="Open studio office on Google Maps"
                  >
                    {STUDIO_CONTACT.addressLines.map((line, i) => (
                      <React.Fragment key={line}>
                        {line}
                        {i < STUDIO_CONTACT.addressLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </a>
                </li>
                <li className="pt-1.5 flex flex-wrap items-center gap-5">
                  <a
                    href={STUDIO_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 editorial-link hover:text-[#FAF7F2]"
                  >
                    <Instagram className="w-3.5 h-3.5 stroke-[1.4] text-[#C5AF90]" />
                    <span>{STUDIO_CONTACT.instagramHandle}</span>
                  </a>
                  <a
                    href={STUDIO_CONTACT.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 editorial-link hover:text-[#FAF7F2]"
                  >
                    <Facebook className="w-3.5 h-3.5 stroke-[1.4] text-[#C5AF90]" />
                    <span>Facebook</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Monumental Poster Wordmark (Restored per Page, Scaled Safely on Mobile) */}
      <div className="w-full px-3 sm:px-6 lg:px-10 pt-2 pb-6 sm:pb-8 text-center select-none overflow-hidden">
        <div className="flex justify-center">
          <span
            className={`kelly-wordmark uppercase leading-[0.88] text-[#FAF7F2] whitespace-nowrap tracking-[0.01em] ${
              isHome
                ? 'text-[clamp(1.25rem,5.9vw,1.8rem)] sm:text-[clamp(1.65rem,6.55vw,6.8rem)]'
                : 'text-[clamp(1.7rem,8.4vw,2.6rem)] sm:text-[clamp(2.2rem,9.1vw,9.2rem)]'
            }`}
          >
            {isHome ? 'RM DESIGN STUDIO' : 'RISHA MEHTA'}
          </span>
        </div>
        <div className="flex justify-center mt-2.5 sm:mt-4">
          <span className="kelly-wordmark uppercase leading-none text-[#FAF7F2]/90 whitespace-nowrap tracking-[0.18em] text-[clamp(0.68rem,2.6vw,0.85rem)] sm:text-[clamp(0.78rem,1.45vw,1.35rem)]">
            {isHome ? 'RISHA MEHTA' : 'RM DESIGN STUDIO'}
          </span>
        </div>
      </div>

      {/* Extreme Bottom Legal & Agency Attribution Row */}
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 pt-4 border-t border-[#FAF7F2]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#FAF7F2]/65 font-editorial">
        <button
          type="button"
          onClick={scrollToTop}
          className="editorial-link hover:text-[#FAF7F2] cursor-pointer"
        >
          Back to Top ↑
        </button>

        <span className="italic text-[12px] text-[#FAF7F2]/80">
          RM Design Studio {new Date().getFullYear()} © All Rights Reserved
        </span>

        <a
          href="https://www.snehaenterprises.in"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors"
        >
          <span className="italic text-[12px]">Designed by Sneha Enterprises</span>
          <img
            src="/images/sneha-enterprises-logo.png"
            alt="Sneha Enterprises"
            className="h-7 w-auto object-contain rounded-[2px] border border-[#FAF7F2]/15 transition-transform duration-300 group-hover:scale-105"
          />
        </a>
      </div>
    </footer>
  );
};
