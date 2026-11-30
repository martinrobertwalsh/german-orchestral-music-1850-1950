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
      <section id="site-hero" className="relative w-full aspect-[2170/350] min-h-[6.5rem] sm:min-h-0 bg-[#FAF8F5]">
        <img src={import.meta.env.BASE_URL+'header-flag.webp'} alt="Germany flag" width="450" height="300" className="absolute left-[0.7%] top-[4.3%] w-[22.22%] h-auto max-h-[91.8%] object-contain object-left-top pointer-events-none" style={{filter:'drop-shadow(4px 5px 4px rgba(35,25,15,.22))'}}/>
        <div className="pointer-events-none absolute inset-y-0 left-[24.3%] right-[0.7%] text-center" style={{fontFamily:'Georgia,serif'}}>
          <h1 className="absolute inset-x-0 top-[22.4%] h-[38.8%] flex items-center justify-center text-[clamp(1rem,4.72vw,7rem)] font-bold leading-none text-[#171310] whitespace-nowrap">
            Forgotten Composers
          </h1>
          <p className="absolute inset-x-0 top-[68.1%] h-[24.6%] flex items-center justify-center text-[clamp(0.65rem,2.64vw,3.5rem)] leading-none italic text-[#4C2919]">
            Orchestral Music in Germany 1850–1950
          </p>
        </div>
        {showArrivalPopup && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-[calc(100%+3.5rem)] z-[60] flex justify-center px-4 transition-all duration-[3000ms] ease-out ${
              isArrivalFading ? 'opacity-0 scale-98' : 'opacity-100 scale-100'
            }`}
            role="status"
            aria-live="polite"
          >
            <div
              onClick={onDismissArrival}
              className={`bg-[#FAF8F5]/95 border-2 border-amber-900/75 rounded-lg px-5 py-2.5 sm:px-8 sm:py-3.5 shadow-2xl text-center max-w-md cursor-pointer ${
                isArrivalFading ? '' : 'pointer-events-auto'
              }`}
            >
              <p className="font-serif text-sm sm:text-lg font-bold tracking-widest uppercase text-amber-900">
                NEW ADDITIONS TO THE ARCHIVE
              </p>
            </div>
          </div>
        )}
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
