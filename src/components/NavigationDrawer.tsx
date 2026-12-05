import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { PageRoute } from '../types';

interface NavigationDrawerProps {
  isOpen: boolean;
  activePage: PageRoute;
  onClose: () => void;
  onNavigate: (page: PageRoute) => void;
}

interface NavDirectoryItem {
  label: string;
  subtitle: string;
  target: PageRoute;
  image: string;
}

const DIRECTORY_ITEMS: NavDirectoryItem[] = [
  {
    label: 'Home',
    subtitle: 'Featured Projects & Studio Film',
    target: 'home',
    image: '/projects/divya-jyoti/renders/living-room-1.jpg',
  },
  {
    label: 'About Us',
    subtitle: 'Ar. Risha Mehta — Philosophy & Practice',
    target: 'about',
    image: '/projects/deval-ben-office/sitePhotos/kcp-4797.jpg',
  },
  {
    label: 'Projects',
    subtitle: 'Residential & Commercial Projects',
    target: 'portfolio',
    image: '/projects/three-solutions/sitePhotos/22.jpg',
  },
  {
    label: 'Contact Us',
    subtitle: 'Private Consultations & Studio Office',
    target: 'contact',
    image: '/projects/deval-ben-office/sitePhotos/kcp-4808.jpg',
  },
];

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  activePage,
  onClose,
  onNavigate,
}) => {
  const [hoverIndex, setHoverIndex] = useState(0);

  if (!isOpen) return null;

  const activeItem = DIRECTORY_ITEMS[hoverIndex];

  return (
    <div
      className="fixed inset-0 z-40 bg-[#F5F1EB] text-[#161412] flex flex-col justify-between pt-24 pb-10 px-5 sm:px-8 lg:px-14 overflow-y-auto animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-label="Studio Navigation Index"
    >
      <div className="mx-auto w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        <div className="lg:col-span-7 flex flex-col divide-y divide-[#161412]/12 border-t border-b border-[#161412]/12">
          {DIRECTORY_ITEMS.map((item, idx) => {
            const isCurrent = activePage === item.target;
            return (
              <button
                key={item.target}
                type="button"
                onMouseEnter={() => setHoverIndex(idx)}
                onClick={() => {
                  onClose();
                  onNavigate(item.target);
                }}
                className="group py-6 sm:py-7 flex items-center justify-between text-left cursor-pointer transition-opacity"
              >
                <div>
                  <div
                    className={`font-editorial text-[26px] sm:text-[32px] leading-tight tracking-[0.01em] group-hover:opacity-70 transition-opacity duration-300 ${
                      isCurrent ? 'opacity-65 underline underline-offset-4' : ''
                    }`}
                  >
                    {item.label}
                  </div>
                  <p className="font-editorial text-[14.5px] sm:text-[15.5px] text-[#6E655B] mt-1.5">
                    {item.subtitle}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 stroke-[1.2] text-[#6E655B] group-hover:text-[#161412] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0" />
              </button>
            );
          })}
        </div>

        <div className="hidden lg:flex lg:col-span-5 flex-col gap-3 pl-6">
          <div className="aspect-[4/5] w-full max-w-[440px] ml-auto bg-[#EAE3D7] overflow-hidden">
            <img
              src={activeItem.image}
              alt={activeItem.label}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-[440px] ml-auto w-full flex items-center justify-between font-editorial text-[14px] text-[#6E655B]">
            <span>Selected Work</span>
            <span>{activeItem.label}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1600px] pt-8 flex flex-wrap items-center justify-between gap-4 font-editorial text-[14px] text-[#6E655B]">
        <span>RM Design Studio — Ar. Risha Mehta</span>
        <span>Interior Architecture</span>
      </div>
    </div>
  );
};
