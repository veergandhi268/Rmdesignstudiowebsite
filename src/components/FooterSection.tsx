import React from 'react';
import { STUDIO_CONTACT } from '../data/studioData';
import type { PageRoute, ProjectItem } from '../types';

interface FooterSectionProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  activePage,
  onNavigate,
}) => {
  const isHome = activePage === 'home';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0D0C0B] text-[#FAF7F2] pt-14 sm:pt-24 pb-24 sm:pb-20">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-12 sm:pb-24">
          <div className="lg:col-span-5 space-y-4 max-w-md">
            <p className="kelly-wordmark-left uppercase text-[13px] sm:text-[14px] tracking-[0.22em] text-[#C5AF90]">
              INTERIOR DESIGN STUDIO
            </p>
            <p className="font-editorial text-[21px] sm:text-[25px] leading-[1.42] text-[#FAF7F2]/92">
              Thoughtful spatial planning, architectural interiors and enduring material craft.
            </p>
          </div>

          {/* Direct 2-Column Layout across Mobile & Desktop (No Mobile Dropdowns) */}
          <div className="grid lg:col-span-7 grid-cols-1 sm:grid-cols-2 gap-10 lg:pl-16">
            <div className="space-y-4">
              <p className="kelly-wordmark-left uppercase text-[13px] sm:text-[14px] tracking-[0.22em] text-[#FAF7F2]">
                NAVIGATION
              </p>
              <ul className="space-y-3 font-editorial text-[15.5px] leading-[1.55] text-[#FAF7F2]/85">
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
                    onClick={() => onNavigate('portfolio')}
                    className="editorial-link hover:text-[#FAF7F2] cursor-pointer"
                  >
                    Projects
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
              <p className="kelly-wordmark-left uppercase text-[13px] sm:text-[14px] tracking-[0.22em] text-[#FAF7F2]">
                CONTACT DETAILS
              </p>
              <ul className="space-y-3 font-editorial text-[15.5px] leading-[1.6] text-[#FAF7F2]/85">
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
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 pt-5 border-t border-[#FAF7F2]/12 flex flex-col lg:flex-row items-center justify-between gap-4 text-[13px] sm:text-[13.5px] text-[#FAF7F2]/75 font-secondary">
        <button
          type="button"
          onClick={scrollToTop}
          className="editorial-link hover:text-[#FAF7F2] cursor-pointer"
        >
          Back to Top ↑
        </button>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] sm:text-[13.5px]">
          <span className="text-[#FAF7F2]/85">
            RM Design Studio {new Date().getFullYear()} © All Rights Reserved
          </span>
          <a
            href="/terms"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('terms');
            }}
            data-active={activePage === 'terms'}
            className="editorial-link hover:text-[#FAF7F2] transition-colors cursor-pointer"
          >
            Terms &amp; Conditions
          </a>
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('privacy');
            }}
            data-active={activePage === 'privacy'}
            className="editorial-link hover:text-[#FAF7F2] transition-colors cursor-pointer"
          >
            Privacy Policy
          </a>
        </div>

        <a
          href="https://www.snehaenterprises.in"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 text-[#FAF7F2]/85 hover:text-[#FAF7F2] transition-colors"
        >
          <span className="text-[13px] sm:text-[13.5px]">Designed by Sneha Enterprises</span>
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
