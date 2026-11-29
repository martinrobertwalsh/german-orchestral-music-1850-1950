import React from 'react';
import { ARCHIVE_ARTICLES } from './ArchiveTab';
import { TO_FOLLOW_ARTICLES } from './ToFollowTab';
import { TopNav } from './TopNav';

interface HeroSectionProps {
  activeTab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact';
  onTabChange: (tab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact') => void;
  onOpenWelcome: () => void;
  showArrivalPopup?: boolean;
  isArrivalFading?: boolean;
  onDismissArrival?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTab,
  onTabChange,
  onOpenWelcome,
  showArrivalPopup = false,
  isArrivalFading = false,
  onDismissArrival,
}) => {
  const toFollowTotal = TO_FOLLOW_ARTICLES.length;
  const archiveTotal = ARCHIVE_ARTICLES.length;

  return (
    <>
      {/* Gewandhaus Historic Hero Photo */}
      <section className="relative w-full aspect-[1011/300] min-h-[260px] max-h-[440px] flex items-center justify-center overflow-hidden bg-[#141210]">
        {/* Background Gewandhaus Photo */}
        <div className="absolute inset-0">
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/gewandhaus_exterior_sharp.webp`}
            alt="Gewandhaus Konzertsaal, Leipzig — Historic exterior façade bearing the motto Res Severa Verum Gaudium"
            className="w-full h-full object-cover object-[center_35%] filter contrast-105"
            referrerPolicy="no-referrer"
          />
          {/* Subtle scrim to keep the façade clear while preserving title legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/30 via-stone-950/25 to-stone-950/40" />
        </div>

        {/* Top-Left German Flag */}
        <div
          className="absolute top-2.5 left-4 sm:top-4 sm:left-6 z-20 select-none"
          title="Germany"
        >
          <svg
            viewBox="0 0 5 3"
            className="w-11 sm:w-14 md:w-16 h-auto rounded-[2px] ring-1 ring-white/30 shadow-md block"
            role="img"
            aria-label="Flag of Germany"
          >
            <rect width="5" height="1" y="0" fill="#000000" />
            <rect width="5" height="1" y="1" fill="#DD0000" />
            <rect width="5" height="1" y="2" fill="#FFCE00" />
          </svg>
        </div>

        {/* Top-Right Gewandhaus Lettering */}
        <div className="absolute top-2.5 right-4 sm:top-4 sm:right-6 z-20 text-right select-none">
          <span className="font-serif text-xs sm:text-sm md:text-base font-bold tracking-widest text-amber-200 uppercase block drop-shadow-md">
            Gewandhaus
          </span>
          <span className="font-mono text-[10px] sm:text-xs text-stone-300 tracking-wider block drop-shadow-sm mt-0.5">
            Leipzig · 1884–1944
          </span>
        </div>

        {/* Centred Title & Subtitle directly over Gewandhaus */}
        <div className="relative z-10 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] drop-shadow-2xl mb-2 sm:mb-3">
            Forgotten Composers
          </h1>

          <h2 className="font-serif text-lg sm:text-2xl md:text-3xl lg:text-3xl text-amber-300 font-normal italic tracking-wide drop-shadow-lg">
            Orchestral Music in <strong className="font-bold">Germany</strong> 1850–1950
          </h2>

          {/* Arrival Notification Popup just under the subtitle */}
          {showArrivalPopup && (
            <div className="relative w-full">
              <div
                className={`absolute inset-x-0 top-3 sm:top-4 z-30 flex justify-center px-4 transition-all duration-[3000ms] ease-out ${
                  isArrivalFading ? 'opacity-0 scale-98 pointer-events-none' : 'opacity-100 scale-100'
                }`}
                role="status"
                aria-live="polite"
              >
                <div
                  onClick={onDismissArrival}
                  className="bg-[#FAF8F5]/95 border-2 border-amber-900/75 rounded-lg px-5 py-2.5 sm:px-8 sm:py-3.5 shadow-2xl text-center max-w-md cursor-pointer"
                >
                  <p className="font-serif text-sm sm:text-lg font-bold tracking-widest uppercase text-amber-900">
                    NEW ADDITIONS TO THE ARCHIVE
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Sticky Top Navigation Bar: HOME + MENU dropdown */}
      <TopNav
        activeTab={activeTab}
        onTabChange={onTabChange}
        onOpenWelcome={onOpenWelcome}
        archiveTotal={archiveTotal}
        toFollowTotal={toFollowTotal}
      />
    </>
  );
};
