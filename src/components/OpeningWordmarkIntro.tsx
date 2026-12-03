import React, { useEffect } from 'react';

interface OpeningWordmarkIntroProps {
  onComplete: () => void;
}

export const OpeningWordmarkIntro: React.FC<OpeningWordmarkIntroProps> = ({
  onComplete,
}) => {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Matches --intro-hold-delay (0.9s) + --intro-slide-duration (1.25s) + small buffer
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2250);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-full left-0 right-0 z-[55] w-full select-none"
    >
      {/* Top Edge-to-Edge Giant Opening Wordmark — slides up cleanly out of the top as HeaderNav rises into place */}
      <div className="kw-intro-logo w-full mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-14 pt-4 sm:pt-5 pb-2 text-[#FAF7F2] drop-shadow-[0_2px_20px_rgba(18,16,14,0.3)]">
        {/* Desktop (>=1024px): Single wide edge-to-edge row matching Kelly Wearstler intro-glyphs-h */}
        <div className="hidden lg:flex justify-center overflow-hidden">
          <span className="kw-intro-logo-line kelly-wordmark uppercase leading-[0.88] whitespace-nowrap tracking-[0.025em] text-[min(7.8vw,7.4rem)]">
            RISHA MEHTA
          </span>
        </div>

        {/* Mobile/Tablet (<1024px): Bold stacked 2 rows matching Kelly Wearstler intro-glyphs-v */}
        <div className="flex lg:hidden flex-col items-center overflow-hidden leading-[0.9] gap-1">
          <span className="kw-intro-logo-line kelly-wordmark uppercase leading-[0.88] whitespace-nowrap tracking-[0.03em] text-[clamp(2.6rem,14.8vw,5rem)]">
            RISHA
          </span>
          <span
            className="kw-intro-logo-line kelly-wordmark uppercase leading-[0.88] whitespace-nowrap tracking-[0.03em] text-[clamp(2.6rem,14.8vw,5rem)]"
            style={{ animationDelay: '70ms' }}
          >
            MEHTA
          </span>
        </div>
      </div>
    </div>
  );
};
