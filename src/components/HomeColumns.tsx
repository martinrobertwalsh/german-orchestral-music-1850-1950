import React from 'react';
import { ARCHIVE_ARTICLES } from './ArchiveTab';
import { TO_FOLLOW_ARTICLES } from './ToFollowTab';

interface HomeColumnsProps {
  onOpenFeatured: () => void;
  onOpenArchive: () => void;
  onOpenToFollow: () => void;
}

export const HomeColumns: React.FC<HomeColumnsProps> = ({
  onOpenFeatured,
  onOpenArchive,
  onOpenToFollow,
}) => {
  return (
    <section
      aria-label="Home Overview"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8 items-stretch">
        {/* 1. Featured Post — whole column clickable */}
        <button
          type="button"
          onClick={onOpenFeatured}
          className="group min-w-0 flex flex-col text-left bg-white border border-stone-300 hover:border-amber-900/60 rounded-xl p-4 sm:p-5 shadow-[0_14px_32px_-4px_rgba(28,25,23,0.42),0_6px_14px_-2px_rgba(28,25,23,0.28)] transition-colors cursor-pointer h-full"
          title="Open Featured Post: Friedrich Ernst Koch"
        >
          <div className="flex items-baseline justify-between border-b border-stone-200 pb-2.5 mb-4 w-full">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors tracking-tight">
              Featured Post
            </h2>
            <span className="font-serif text-xs sm:text-sm font-semibold text-amber-900 group-hover:text-amber-950 no-underline transition-colors whitespace-nowrap shrink-0">
              Read article
            </span>
          </div>

          {/* Portrait + Summary */}
          <div className="flex items-start gap-4 w-full">
            <div className="w-24 sm:w-28 aspect-3/4 shrink-0 overflow-hidden rounded border border-stone-300 group-hover:border-amber-800 bg-stone-100 transition-colors">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/friedrich_ernst_koch_portrait.webp`}
                alt="Friedrich Ernst Koch (1862–1927)"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-2xl lg:text-[26px] xl:text-[28px] font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-tight">
                Friedrich Ernst Koch
              </h3>
              <p className="font-serif text-base sm:text-lg text-stone-500 mt-1.5">
                1862–1927
              </p>
              <p className="font-serif italic text-sm sm:text-base text-amber-900/90 mt-1.5 leading-snug">
                Symphony No. 2 in G major (1891)
              </p>
            </div>
          </div>

          {/* Opening Paragraph */}
          <div className="mt-4 pt-3.5 border-t border-stone-100 w-full font-serif text-base text-stone-700 leading-relaxed">
            <p>
              Friedrich Ernst Koch (1862–1927) was a German composer, cellist and teacher. Born in Berlin, he studied cello with Robert Hausmann and composition with Woldemar Bargiel at the Berlin Hochschule für Musik. He played cello in the Royal Court Orchestra from 1882 to 1891 and briefly worked as a conductor in Baden-Baden before returning to Berlin to teach.
            </p>
          </div>
        </button>

        {/* 2. Archive — whole column clickable */}
        <button
          type="button"
          onClick={onOpenArchive}
          className="group min-w-0 flex flex-col text-left bg-white border border-stone-300 hover:border-amber-900/60 rounded-xl p-4 sm:p-5 shadow-[0_14px_32px_-4px_rgba(28,25,23,0.42),0_6px_14px_-2px_rgba(28,25,23,0.28)] transition-colors cursor-pointer h-full"
          title="Open Archive section"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5 mb-4 w-full">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors tracking-tight">
              Archive{' '}
              <span className="font-normal text-stone-500 text-base sm:text-lg">
                &ndash; all complete works
              </span>
            </h2>
            <span className="font-serif text-xs sm:text-sm font-semibold text-amber-900 group-hover:text-amber-950 no-underline transition-colors whitespace-nowrap shrink-0">
              View all ({ARCHIVE_ARTICLES.length})
            </span>
          </div>

          <div className="space-y-3 w-full max-h-[25rem] overflow-y-scroll pr-2 home-list-scroll" onClick={(event)=>{if(event.clientX>=event.currentTarget.getBoundingClientRect().right-16)event.stopPropagation();}}>
            {ARCHIVE_ARTICLES.filter((a) => a.id !== 'fenney').map((article) => (
              <div
                key={article.id}
                className="w-full bg-[#FAF8F5]/70 border border-stone-200/80 group-hover:border-amber-900/30 rounded-lg p-3 transition-colors flex items-center gap-3.5"
              >
                <div className="w-16 aspect-3/4 shrink-0 overflow-hidden rounded border border-stone-300 group-hover:border-amber-800 bg-stone-100 shadow-[0_10px_20px_-2px_rgba(28,25,23,0.55),0_4px_10px_-1px_rgba(28,25,23,0.36)] transition-all">
                  {article.image ? (
                    <img
                      src={article.image}
                      alt={`${article.name} (${article.dates})`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-b from-stone-100 to-stone-200/80 flex flex-col items-center justify-center p-1 text-center">
                      <span className="font-serif text-base font-bold tracking-widest text-stone-700">
                        {article.name
                          .split(' ')
                          .map((part) => part.replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ]+/, '')[0] || '')
                          .join('')}
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-serif text-lg sm:text-xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug truncate">
                    {article.name}
                  </div>
                  <p className="font-serif text-sm text-stone-500 mt-0.5">
                    {article.dates}
                  </p>
                  <p className="font-serif italic text-xs sm:text-sm text-stone-700 mt-1 leading-snug line-clamp-2">
                    {article.notableWork}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </button>

        {/* 3. Samples – for future completion — whole column clickable */}
        <button
          type="button"
          onClick={onOpenToFollow}
          className="group min-w-0 flex flex-col text-left bg-white border border-stone-300 hover:border-amber-900/60 rounded-xl p-4 sm:p-5 shadow-[0_14px_32px_-4px_rgba(28,25,23,0.42),0_6px_14px_-2px_rgba(28,25,23,0.28)] transition-colors cursor-pointer h-full"
          title="Open Samples – for future completion section"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5 mb-4 w-full">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors tracking-tight">
              Samples{' '}
              <span className="font-normal text-stone-500 text-base sm:text-lg">
                &ndash; for future completion
              </span>
            </h2>
            <span className="font-serif text-xs sm:text-sm font-semibold text-amber-900 group-hover:text-amber-950 no-underline transition-colors whitespace-nowrap shrink-0">
              View all ({TO_FOLLOW_ARTICLES.length})
            </span>
          </div>

          <div className="space-y-3 w-full max-h-[25rem] overflow-y-scroll pr-2 home-list-scroll" onClick={(event)=>{if(event.clientX>=event.currentTarget.getBoundingClientRect().right-16)event.stopPropagation();}}>
            {TO_FOLLOW_ARTICLES.map((article) => (
              <div
                key={article.id}
                className="w-full bg-[#FAF8F5]/70 border border-stone-200/80 group-hover:border-amber-900/30 rounded-lg p-3 transition-colors flex items-center gap-3.5"
              >
                <div className="w-16 aspect-3/4 shrink-0 overflow-hidden rounded border border-stone-300 group-hover:border-amber-800 bg-stone-100 shadow-[0_10px_20px_-2px_rgba(28,25,23,0.55),0_4px_10px_-1px_rgba(28,25,23,0.36)] transition-all">
                  <img
                    src={article.image}
                    alt={`${article.name} (${article.dates})`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-serif text-lg sm:text-xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug truncate">
                    {article.name}
                  </div>
                  <p className="font-serif text-sm text-stone-500 mt-0.5">
                    {article.dates}
                  </p>
                  <p className="font-serif italic text-xs sm:text-sm text-stone-700 mt-1 leading-snug line-clamp-2">
                    {article.notableWork}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </button>
      </div>
    </section>
  );
};
