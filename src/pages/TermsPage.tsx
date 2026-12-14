import React from 'react';
import { LegalDocumentLayout, type LegalSection } from '../components/LegalDocumentLayout';
import type { PageRoute } from '../types';

interface TermsPageProps {
  onNavigate: (page: PageRoute) => void;
}

const TERMS_SECTIONS: LegalSection[] = [
  {
    number: '01',
    title: 'Cookies',
    paragraphs: [
      "We employ the use of standard browser cookies and technical storage. By accessing RM Design Studio, you agree to the use of cookies in accordance with RM Design Studio's Privacy Policy.",
      'Most modern interactive websites use cookies or local browser state to enable essential functionality, smooth page transitions, and responsive media playback across devices.',
    ],
  },
  {
    number: '02',
    title: 'Intellectual Property',
    paragraphs: [
      'Unless otherwise stated, RM Design Studio (Ar. Risha Mehta) and/or its licensors own all intellectual property rights for all architectural photography, 3D design renders, project walkthrough films, spatial drawings, copy, and visual identity displayed on RM Design Studio. All intellectual property rights are reserved.',
      'You may view and access materials from RM Design Studio strictly for your own personal, non-commercial evaluation of our interior design work, subject to these Terms & Conditions. You must not:',
    ],
    bullets: [
      'Republish architectural images, renders, videos, or text from RM Design Studio',
      'Sell, rent, or sub-license any material from RM Design Studio',
      'Reproduce, duplicate, watermark-strip, or copy project designs or visuals from RM Design Studio',
      'Redistribute portfolio content or design documentation from RM Design Studio without prior written consent',
    ],
  },
  {
    number: '03',
    title: 'Hyperlinking to Our Content',
    paragraphs: [
      'The following organisations may link to our website without prior written approval:',
    ],
    bullets: [
      'Government agencies',
      'Search engines',
      'News organisations and architecture & design publications',
      'Online directory distributors in the same manner as they hyperlink to websites of other listed design practices',
      'System-wide accredited businesses, excluding non-profit fundraising solicitations that misrepresent studio endorsement',
    ],
    closingNote:
      'These organisations may link to our home page, portfolio, or studio articles provided the link is not deceptive, does not falsely imply sponsorship or endorsement, and fits naturally within the context of the linking site.',
  },
  {
    number: '04',
    title: 'Content Liability',
    paragraphs: [
      'We shall not be held responsible for any content that appears on external third-party websites linking to or referencing RM Design Studio. You agree to protect and defend us against claims arising out of content published on your own website.',
      'No link to RM Design Studio should appear on any website that may be interpreted as libellous, obscene, unlawful, or that infringes or advocates the infringement of any third-party intellectual property or privacy rights.',
    ],
  },
  {
    number: '05',
    title: 'Disclaimer',
    paragraphs: [
      'To the maximum extent permitted by applicable Indian law, we exclude all representations, warranties, and conditions relating to this website and its use. Nothing in this disclaimer will:',
    ],
    bullets: [
      'Limit or exclude our or your liability for death or personal injury',
      'Limit or exclude our or your liability for fraud or fraudulent misrepresentation',
      'Limit any of our or your liabilities in any way that is not permitted under applicable law',
      'Exclude any of our or your liabilities that may not be excluded under applicable law',
    ],
    closingNote:
      'While we strive to keep studio information accurate, complete, and up to date, website portfolio content is provided on an "as available" basis without warranty as to uninterrupted availability or site readiness.',
  },
  {
    number: '06',
    title: 'Renders, Materials & Project Availability',
    paragraphs: [
      'All 3D design renders, material swatches, stone samples, timber finishes, lighting visuals, square-footage figures, and completion timelines presented on this website are illustrative of past commissions or conceptual design directions. They do not constitute a binding offer or fixed turnkey quote.',
      'Actual execution scope, natural stone veining, veneer batches, civil feasibility, timelines, and project fees depend on site inspection and live vendor availability, and are confirmed in a formal design agreement prior to commencement of work or payment.',
    ],
  },
];

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <LegalDocumentLayout
      title="Terms & Conditions"
      subtitle="The rules governing the use of the RM Design Studio website and design consultation enquiries. Governed by the prevailing laws of India."
      lastUpdated="2026"
      introParagraphs={[
        "Welcome to RM Design Studio. These Terms & Conditions outline the rules and regulations for using RM Design Studio's website, operated from Borivali (West), Mumbai under Principal Architect Ar. Risha Mehta.",
        'By accessing this website, we assume you accept these Terms & Conditions. Do not continue to use RM Design Studio if you do not agree to all of the terms stated on this page.',
        'The following terminology applies to these Terms & Conditions, Privacy Policy, and all studio agreements: "Client", "You" and "Your" refers to you, the person visiting this website and compliant with the Studio\'s terms. "The Studio", "RM Design Studio", "Ourselves", "We", "Our" and "Us" refers to RM Design Studio. "Party" or "Parties" refers to both the Client and ourselves. All terms refer to the offer, acceptance, and consideration necessary to undertake our interior design consultation and execution services in accordance with the prevailing laws of India.',
      ]}
      sections={TERMS_SECTIONS}
      closingQuestion="Questions about these terms? Email"
      siblingPage={{ route: 'privacy', label: 'Privacy Policy' }}
      onNavigate={onNavigate}
    />
  );
};
