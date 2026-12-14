import React from 'react';
import { STUDIO_CONTACT } from '../data/studioData';
import type { PageRoute } from '../types';

export interface LegalSection {
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  closingNote?: string;
}

interface LegalDocumentLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  introParagraphs: string[];
  sections: LegalSection[];
  closingQuestion: string;
  siblingPage: {
    route: PageRoute;
    label: string;
  };
  onNavigate: (page: PageRoute) => void;
}

/**
 * Shared editorial layout for RM Design Studio's legal documentation pages.
 */
export const LegalDocumentLayout: React.FC<LegalDocumentLayoutProps> = ({
  title,
  subtitle,
  lastUpdated,
  introParagraphs,
  sections,
  closingQuestion,
  siblingPage,
  onNavigate,
}) => {
  return (
    <div className="bg-[#F5F1EB] text-[#161412] pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1040px]">
          <div className="pb-10 sm:pb-14 border-b border-[#161412]/14">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="inline-block w-7 h-px bg-[#161412]/45" />
                <span className="kelly-wordmark-left uppercase text-[12.5px] sm:text-[13.5px] tracking-[0.22em] text-[#6E655B]">
                  LEGAL
                </span>
              </div>
              <span className="font-secondary text-[12.5px] sm:text-[13px] tracking-[0.04em] text-[#6E655B]">
                Effective · {lastUpdated}
              </span>
            </div>

            <h1 className="font-display-serif font-normal text-[38px] sm:text-[54px] lg:text-[64px] leading-[1.04] tracking-[0.005em] text-[#161412]">
              {title}
            </h1>

            <p className="font-editorial text-[19px] sm:text-[23px] leading-[1.48] text-[#161412]/88 mt-5 max-w-3xl">
              {subtitle}
            </p>
          </div>

          <div className="py-10 sm:py-14 border-b border-[#161412]/14 space-y-5 max-w-3xl">
            {introParagraphs.map((para) => (
              <p
                key={para}
                className="font-editorial text-[16.5px] sm:text-[18px] leading-[1.72] text-[#161412]/85"
              >
                {para}
              </p>
            ))}
          </div>

          <div className="divide-y divide-[#161412]/14">
            {sections.map((section) => (
              <section
                key={section.number}
                className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="kelly-wordmark-left block text-[12px] sm:text-[12.5px] tracking-[0.22em] text-[#8E7961]">
                    {section.number}
                  </span>
                  <h2 className="font-display-serif font-normal text-[25px] sm:text-[30px] leading-[1.18] text-[#161412]">
                    {section.title}
                  </h2>
                </div>

                <div className="lg:col-span-8 space-y-5 max-w-2xl">
                  {section.paragraphs?.map((para) => (
                    <p
                      key={para}
                      className="font-editorial text-[16px] sm:text-[17.5px] leading-[1.74] text-[#161412]/85"
                    >
                      {para}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-3 pl-5 list-disc marker:text-[#8E7961]">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="font-editorial text-[16px] sm:text-[17px] leading-[1.68] text-[#161412]/85 pl-1"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.closingNote && (
                    <p className="font-editorial text-[16px] sm:text-[17.5px] leading-[1.74] text-[#161412]/85">
                      {section.closingNote}
                    </p>
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-4 pt-10 sm:pt-14 border-t border-[#161412]/14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="kelly-wordmark-left block uppercase text-[12.5px] tracking-[0.22em] text-[#6E655B]">
                STUDIO DETAILS
              </span>
              <h2 className="font-display-serif text-[26px] sm:text-[30px] leading-[1.18] text-[#161412]">
                RM Design Studio
              </h2>
              <p className="font-editorial text-[15.5px] text-[#6E655B]">
                Ar. Risha Mehta — Principal Architect
              </p>
            </div>

            <div className="lg:col-span-8 space-y-5 max-w-2xl">
              <p className="font-editorial text-[16.5px] sm:text-[18px] leading-[1.7] text-[#161412]/88">
                {closingQuestion}{' '}
                <a
                  href={STUDIO_CONTACT.emailHref}
                  className="editorial-link text-[#161412]"
                >
                  {STUDIO_CONTACT.email}
                </a>{' '}
                or call{' '}
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="editorial-link text-[#161412]"
                >
                  {STUDIO_CONTACT.phone}
                </a>
                .
              </p>

              <p className="font-editorial text-[15.5px] leading-[1.68] text-[#6E655B]">
                Studio Office: {STUDIO_CONTACT.addressLines.join(' ')}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6 text-[15px] font-editorial">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="editorial-link text-[#161412] cursor-pointer"
                >
                  Contact Us →
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(siblingPage.route)}
                  className="editorial-link text-[#6E655B] hover:text-[#161412] cursor-pointer"
                >
                  Read {siblingPage.label} →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
