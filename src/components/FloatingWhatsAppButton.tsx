import React from 'react';
import { STUDIO_CONTACT } from '../data/studioData';

interface FloatingWhatsAppButtonProps {
  visible?: boolean;
}

/**
 * Fixed bottom-right WhatsApp chat launcher styled in WhatsApp's signature green
 * and connected directly to the studio contact number.
 */
export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  visible = true,
}) => {
  if (!visible) return null;

  return (
    <a
      href={STUDIO_CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RM Design Studio on WhatsApp"
      title={`Chat on WhatsApp (${STUDIO_CONTACT.phone})`}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(22,20,18,0.28)] transition-all duration-200 hover:bg-[#1EBE5D] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-7 w-7"
      >
        <path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.6A8.4 8.4 0 1 1 20.5 11.6Z" />
        <path d="M9.2 9.1c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.6 1.4c.1.2 0 .4-.1.5l-.4.4a.3.3 0 0 0 0 .4 5 5 0 0 0 2.4 2.1c.2.1.4.1.5 0l.5-.6c.2-.2.3-.2.5-.1l1.4.7c.2.1.3.2.3.4a1.7 1.7 0 0 1-1.2 1.4 3 3 0 0 1-2.2-.4 8.6 8.6 0 0 1-3.9-4 3 3 0 0 1-.1-2.1Z" />
      </svg>
    </a>
  );
};
