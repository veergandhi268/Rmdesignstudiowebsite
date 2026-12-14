import React from 'react';
import { LegalDocumentLayout, type LegalSection } from '../components/LegalDocumentLayout';
import type { PageRoute } from '../types';

interface PrivacyPolicyPageProps {
  onNavigate: (page: PageRoute) => void;
}

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    number: '01',
    title: 'Consent',
    paragraphs: [
      'By accessing or using the RM Design Studio website, you hereby consent to this Privacy Policy and agree to its terms.',
    ],
  },
  {
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'The personal information you are asked to provide, and the reasons you are asked to provide it, will be made clear to you at the point you submit your project enquiry or consultation request.',
      'If you contact RM Design Studio directly by enquiry form, email, telephone, or WhatsApp, we may receive personal details such as your full name, email address, phone number, city or project location, property details, and the contents of your message or attachments (such as floor plans, site photographs, or mood references).',
      'When initiating a formal design consultation, we may also record your correspondence preferences and billing or project contact details as required to prepare design proposals.',
    ],
  },
  {
    number: '03',
    title: 'How We Use Your Information',
    paragraphs: ['We use the information we collect in various ways, including to:'],
    bullets: [
      'Provide, operate, and maintain the RM Design Studio website',
      'Improve, personalise, and refine our digital portfolio presentation',
      'Understand and analyse how visitors explore our architectural and interior work',
      'Respond to residential and commercial interior architecture consultation enquiries',
      'Communicate with you directly regarding site visits, project proposals, schedules, and studio updates',
      'Send requested correspondence or emails relating to your project brief',
      'Detect and prevent spam, abuse, or fraudulent enquiries',
    ],
  },
  {
    number: '04',
    title: 'Log Files',
    paragraphs: [
      'RM Design Studio follows a standard procedure of using server and hosting log files. These files record technical request metadata when visitors access websites, which hosting providers maintain for security and traffic analytics.',
      'Information collected by log files may include internet protocol (IP) addresses, browser type, internet service provider (ISP), date and time stamps, referring/exit pages, and click metrics. These logs are not linked to personally identifiable client records and are used solely to analyse trends, maintain site reliability, and administer the platform.',
    ],
  },
  {
    number: '05',
    title: 'Cookies & Browser Storage',
    paragraphs: [
      'Like most modern websites, RM Design Studio and its hosting infrastructure may use essential cookies or temporary browser storage to remember basic viewing preferences, optimise responsive media delivery, and ensure smooth video playback and navigation across desktop and mobile devices.',
      'You may configure your browser settings at any time to refuse or clear cookies if you prefer.',
    ],
  },
  {
    number: '06',
    title: "Children's Information",
    paragraphs: [
      'Protecting privacy for minors online is important to us. We encourage parents and guardians to observe, participate in, and monitor their online activity.',
      'RM Design Studio does not knowingly collect any personally identifiable information from children under the age of 13. If you believe that a child has submitted personal details through our website, please contact us immediately so we can promptly remove such information from our records.',
    ],
  },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      subtitle="What we collect when you enquire with RM Design Studio, why we collect it, and how we use and safeguard it. This policy covers this website only."
      lastUpdated="2026"
      introParagraphs={[
        'At RM Design Studio (founded by Principal Architect Ar. Risha Mehta), protecting the privacy of our visitors and prospective clients is a core priority. This Privacy Policy outlines the types of information collected and recorded through the RM Design Studio website and how that information is used.',
        'If you have questions or require further details regarding this Privacy Policy, please reach out to us at rishamdesignstudio@gmail.com or call +91 98200 32572.',
        'This Privacy Policy applies solely to online activities on this website and is valid for visitors with respect to information they share or collect here. It does not apply to information collected offline during in-person consultations, site visits, or via channels outside this website.',
      ]}
      sections={PRIVACY_SECTIONS}
      closingQuestion="For any privacy concern or data removal request, please reach out to"
      siblingPage={{ route: 'terms', label: 'Terms & Conditions' }}
      onNavigate={onNavigate}
    />
  );
};
