import React from 'react';
import { Pause, Play, Volume2, VolumeX, Menu, X } from 'lucide-react';
import type { PageRoute } from '../types';

interface HeaderNavProps {
  activePage: PageRoute;
  isScrolled: boolean;
  isLightFrame: boolean;
  isMuted: boolean;
  isHeroPlaying: boolean;
  isMenuOpen: boolean;
  isIntroActive?: boolean;
  onToggleMute: () => void;
  onToggleHeroPlay: () => void;
  onToggleMenu: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activePage,
  isScrolled,
  isLightFrame,
  isMuted,
  isHeroPlaying,
  isMenuOpen,
  isIntroActive = false,
  onToggleMute,
  onToggleHeroPlay,
  onToggleMenu,
  onNavigate,
}) => {
  const isSubPage = activePage !== 'home';
  const isLightPageTop = false;
  const useDarkInk = isLightPageTop || isScrolled || isLightFrame || isMenuOpen;
  const playIntro = isIntroActive && activePage === 'home' && !isScrolled && !isMenuOpen;

  const navTextClass = useDarkInk
    ? 'text-[#161412]'
    : 'text-[#FAF7F2] drop-shadow-[0_1px_12px_rgba(0,0,0,0.28)]';

  const subTextClass = useDarkInk ? 'text-[#161412]/80' : 'text-[#FAF7F2]/88';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[68px] sm:h-[72px] flex items-center will-change-transform ${
        playIntro
          ? 'kw-intro-bar'
          : 'transition-[background-color,color,border-color] duration-300 ease-out'
      } ${
        isScrolled || isMenuOpen
          ? 'bg-[#F5F1EB] border-b border-[#161412]/12'
          : isLightPageTop
            ? 'bg-[#F5F1EB]'
            : isLightFrame
              ? 'bg-transparent'
              : 'bg-gradient-to-b from-[#141210]/50 via-[#141210]/16 to-transparent'
      }`}
    >
      <div className="w-full mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
          {/* Left Navigation Group — Hamburger on Mobile/Tablet, Links on Desktop */}
          <nav
            aria-label="Primary Left Navigation"
            className={`flex items-center transition-colors duration-700 ${navTextClass} ${
              playIntro ? 'kw-intro-entry' : ''
            }`}
            style={playIntro ? { '--entry-delay': '0.12s' } as React.CSSProperties : undefined}
          >
            <button
              type="button"
              onClick={onToggleMenu}
              className="lg:hidden inline-flex items-center gap-2 font-editorial text-[14px] p-1 -ml-1 cursor-pointer"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.5]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.5]" />
              )}
              <span className="hidden sm:inline">{isMenuOpen ? 'Close' : 'Menu'}</span>
            </button>

            <div className="hidden lg:flex items-center gap-8 xl:gap-11">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                data-active={activePage === 'home'}
                className="inline-flex whitespace-nowrap editorial-link font-editorial text-[16.5px] xl:text-[18px] tracking-[0.022em] cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                data-active={activePage === 'about'}
                className="inline-flex whitespace-nowrap editorial-link font-editorial text-[16.5px] xl:text-[18px] tracking-[0.022em] cursor-pointer"
              >
                About Us
              </button>
            </div>
          </nav>

          {/* Centre Top Sovereign Wordmark — Large Stacked Style on Mobile Matching Reference */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className={`group flex flex-col items-center justify-center text-center transition-colors duration-700 select-none ${navTextClass} ${
              playIntro ? 'kw-intro-mark' : ''
            }`}
          >
            {isSubPage ? (
              <span
                className={`kelly-wordmark uppercase leading-none whitespace-nowrap transition-transform duration-300 ${
                  isScrolled
                    ? 'text-[13.5px] sm:text-[17px] md:text-[19px] tracking-[0.18em] sm:tracking-[0.24em]'
                    : 'text-[14px] sm:text-[18px] md:text-[20px] lg:text-[23px] tracking-[0.18em] sm:tracking-[0.24em]'
                }`}
              >
                RM DESIGN STUDIO
              </span>
            ) : (
              <>
                <span className="sm:hidden kelly-wordmark uppercase leading-[0.94] tracking-[0.2em] text-[17.5px]">
                  <span className="block">RISHA</span>
                  <span className="block">MEHTA</span>
                </span>
                <span
                  className={`hidden sm:inline-block kelly-wordmark uppercase leading-none whitespace-nowrap transition-transform duration-300 ${
                    isScrolled
                      ? 'text-[17.5px] md:text-[19.5px] tracking-[0.26em]'
                      : 'text-[18px] md:text-[20px] lg:text-[23px] tracking-[0.28em]'
                  }`}
                >
                  RISHA MEHTA
                </span>
              </>
            )}
            <span
              className={`kelly-wordmark uppercase leading-none whitespace-nowrap mt-1.5 transition-colors duration-300 ${subTextClass} ${
                isScrolled
                  ? 'text-[9.5px] sm:text-[10.5px] md:text-[11px] tracking-[0.22em] sm:tracking-[0.28em]'
                  : 'text-[10px] sm:text-[11px] md:text-[12px] tracking-[0.22em] sm:tracking-[0.28em]'
              }`}
            >
              {isSubPage ? 'RISHA MEHTA' : 'RM DESIGN STUDIO'}
            </span>
          </a>

          {/* Right Navigation Group — Links on Desktop + Hero Media Controls */}
          <nav
            aria-label="Primary Right Navigation"
            className={`flex items-center justify-end gap-5 lg:gap-8 transition-colors duration-700 ${navTextClass} ${
              playIntro ? 'kw-intro-entry' : ''
            }`}
            style={playIntro ? { '--entry-delay': '0.22s' } as React.CSSProperties : undefined}
          >
            <div className="hidden lg:flex items-center gap-8 xl:gap-11">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                data-active={activePage === 'portfolio' || activePage === 'project'}
                className="inline-flex whitespace-nowrap editorial-link font-editorial text-[16.5px] xl:text-[18px] tracking-[0.022em] cursor-pointer"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                data-active={activePage === 'contact'}
                className="inline-flex whitespace-nowrap editorial-link font-editorial text-[16.5px] xl:text-[18px] tracking-[0.022em] cursor-pointer"
              >
                Contact Us
              </button>
            </div>

            {(activePage === 'home' || activePage === 'contact') && (
              <div className="inline-flex items-center gap-1 sm:gap-2">
                <button
                  type="button"
                  onClick={onToggleHeroPlay}
                  className={`inline-flex items-center gap-1.5 p-1.5 sm:border transition-colors duration-300 cursor-pointer ${
                    useDarkInk
                      ? 'sm:border-[#161412]/25 hover:border-[#161412]'
                      : 'sm:border-[#FAF7F2]/35 hover:border-[#FAF7F2]'
                  }`}
                  aria-label={isHeroPlaying ? 'Pause hero film' : 'Play hero film'}
                  title={isHeroPlaying ? 'Pause' : 'Play'}
                >
                  {isHeroPlaying ? (
                    <Pause className="w-[18px] h-[18px] sm:w-3.5 sm:h-3.5 stroke-[1.5]" />
                  ) : (
                    <Play className="w-[18px] h-[18px] sm:w-3.5 sm:h-3.5 stroke-[1.5]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onToggleMute}
                  className={`inline-flex items-center gap-1.5 p-1.5 sm:border transition-colors duration-300 cursor-pointer ${
                    useDarkInk
                      ? 'sm:border-[#161412]/25 hover:border-[#161412]'
                      : 'sm:border-[#FAF7F2]/35 hover:border-[#FAF7F2]'
                  }`}
                  aria-label={isMuted ? 'Unmute studio film audio' : 'Mute studio film audio'}
                  title={isMuted ? 'Sound Off' : 'Sound On'}
                >
                  {isMuted ? (
                    <VolumeX className="w-[18px] h-[18px] sm:w-3.5 sm:h-3.5 stroke-[1.5]" />
                  ) : (
                    <Volume2 className="w-[18px] h-[18px] sm:w-3.5 sm:h-3.5 stroke-[1.5]" />
                  )}
                </button>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};
