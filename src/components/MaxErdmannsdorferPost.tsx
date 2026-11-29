import React, { useState } from 'react';
import { ArrowUp, ArrowLeft, ZoomIn, X, Volume2 } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { NotesInPassing } from './NotesInPassing';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const ERDMANNSDORFER_YT_VIDEO_ID = 'pnJ_9JfzyxQ';

interface MaxErdmannsdorferPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const MaxErdmannsdorferPost: React.FC<MaxErdmannsdorferPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<{
    src: string;
    title: string;
    wide?: boolean;
  } | null>(null);
  const erdmannsdorferPortrait = `${import.meta.env.BASE_URL}assets/aistudio/photo_7d1e637d.webp`;
  const erdmannsdorferScorePlate = `${import.meta.env.BASE_URL}assets/aistudio/cover_a17ffa26.webp`;
  const workPlayer = useYouTubeWorkPlayer(ERDMANNSDORFER_YT_VIDEO_ID);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article
      id="max-erdmannsdorfer-post"
      className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8 selection:bg-amber-200 selection:text-stone-900"
    >
      <div className="max-w-4xl mx-auto">
        {isFeatured && (
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-stone-600 uppercase">
              FEATURED POST
            </span>
          </div>
        )}

        {/* Post Title */}
        <header className="text-center mb-8 pb-6 border-b border-stone-200">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900 mb-2">
            Max Erdmannsdörfer (1848–1905)
          </h1>
        </header>

        {/* Portrait on Left & Audio Realisation Selector + Opening Paragraph on Right */}
        <section id="erdmannsdorfer-bio">
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() =>
                  setActiveImageModal({
                    src: erdmannsdorferPortrait,
                    title: 'Max Erdmannsdörfer (1848–1905)',
                  })
                }
                title="Click to enlarge Max Erdmannsdörfer portrait"
              >
                <img
                  src={erdmannsdorferPortrait}
                  alt="Max Erdmannsdörfer (1848–1905)"
                  className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-102 transition-transform duration-200"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-stone-900/90 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-sans">
                    <ZoomIn className="w-3.5 h-3.5" /> Enlarge
                  </span>
                </div>
              </div>
              <figcaption className="mt-2.5 font-serif font-bold text-stone-900 text-sm sm:text-base tracking-wide">
                Max Erdmannsdörfer
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisation Work-Page Selector */}
              <div
                id="erdmannsdorfer-audio-selector"
                className="w-full sm:w-3/4 lg:w-2/3 scroll-mt-24"
              >
                <div className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xs text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-amber-900 uppercase">
                      Audio Realisation
                    </span>
                    <QuaversIcon ascending className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('erdmannsdorfer-audio-work')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Prinzessin Ilse — Overture
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Max Erdmannsdörfer (1848–1905) was a German conductor, pianist and composer whose career connected the musical worlds of Germany and Russia. Born in Nuremberg on 14 June 1848, he received his earliest training from his father before studying at the Leipzig Conservatory and completing his conducting studies with Julius Rietz in Dresden. In 1871 he succeeded Max Bruch as court conductor at Sondershausen, where he became an enthusiastic advocate of Liszt and Wagner.
              </p>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
            <p>
              In 1874 he married the pianist and composer Pauline Fichtner, a pupil of Liszt. Eight years later he became conductor of the Russian Musical Society concerts in Moscow, also teaching at the conservatory. His association with Tchaikovsky brought several important first performances, including the <em>Concert Fantasia</em> and <em>Manfred Symphony</em>. Although Tchaikovsky sometimes criticised his interpretations, he respected Erdmannsdörfer&rsquo;s considerable skill and experience.
            </p>

            <p>
              Erdmannsdörfer&rsquo;s own music included orchestral overtures, chamber works, piano pieces and substantial compositions for voices and orchestra. <em>Prinzessin Ilse</em>, described as a forest legend from the Harz Mountains, was written for soloists, chorus and orchestra; its overture also appears separately in his worklist. Other compositions include the overture <em>Gustav Wasa</em>, the prelude to <em>Narziss</em> and the fairy-tale work <em>Schneewittchen</em>. His music reflects his allegiance to the New German School associated with Liszt and Wagner.
            </p>

            <p>
              After returning to Germany, he held conducting appointments in Bremen and Munich. He died in Munich on 14 February 1905, aged fifty-six.
            </p>
          </div>
        </section>

        {/* Audio Realisation Section */}
        <section id="erdmannsdorfer-audio-work" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Prinzessin Ilse — Overture
            </h2>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={workPlayer}
              iframeId="erdmannsdorfer-work-youtube-player"
              title="Max Erdmannsdörfer - Prinzessin Ilse Overture"
              caption={
                <>
                  Max Erdmannsdörfer — <em>Prinzessin Ilse</em> (Overture)
                </>
              }
            />

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <ScoreSnippetTrigger
                src={erdmannsdorferScorePlate}
                alt="Max Erdmannsdörfer — Ouverture zu Prinzessin Ilse, original Robert Seitz illustrated title page and opening full score (Andante ma non troppo)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Ouverture zu &ldquo;Prinzessin Ilse&rdquo;</em> &mdash; Andante ma non troppo (Robert Seitz, Leipzig &amp; Weimar)
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* Some notes in passing */}
        <NotesInPassing
          id="erdmannsdorfer-notes-in-passing"
          listenTargets={[
            {
              targetId: 'erdmannsdorfer-audio-work',
              onPlayFromStart: workPlayer.playFromStart,
              isPlaying: workPlayer.isPlaying,
            },
          ]}
        >
          <p>
            Drawn from Erdmannsdörfer&rsquo;s Harz Mountains forest legend for soloists, chorus and orchestra, the overture to <em>Prinzessin Ilse</em> also stands independently in his orchestral worklist and reflects his allegiance to the New German School of Liszt and Wagner.
          </p>
          <p className="italic text-stone-600 text-base sm:text-lg">
            Further listening notes and time-stamped observations to follow.
          </p>
        </NotesInPassing>

        {/* Bottom Navigation Buttons */}
        <div className="mt-14 pt-8 border-t border-stone-300 flex flex-wrap items-center justify-center gap-3 text-center">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 350, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded-lg font-serif text-sm font-semibold shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-amber-900" />
            <span>Return to top of Max Erdmannsdörfer post</span>
          </button>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-100 rounded-lg font-serif text-sm font-semibold shadow-2xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-amber-300" />
              <span>{isFeatured ? 'Back to Home' : 'Back to Archive Cards'}</span>
            </button>
          )}
        </div>

        {/* Image Enlarge Modal */}
        {activeImageModal && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setActiveImageModal(null)}
          >
            <div
              className={`bg-white border-2 border-[#765B37] rounded-lg w-full p-4 shadow-2xl relative ${
                activeImageModal.wide ? 'max-w-5xl' : 'max-w-xl'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-stone-200">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  {activeImageModal.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveImageModal(null)}
                  className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="overflow-hidden rounded border border-stone-200 bg-white">
                <img
                  src={activeImageModal.src}
                  alt={activeImageModal.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[80vh] object-contain mx-auto"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
