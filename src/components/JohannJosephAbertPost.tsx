import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, ArrowLeft, ZoomIn, X, Volume2, Play } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { NotesInPassing } from './NotesInPassing';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const ABERT_YT_VIDEO_ID = 'ByLC_PJRtMc';

interface JohannJosephAbertPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const JohannJosephAbertPost: React.FC<JohannJosephAbertPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<{
    src: string;
    title: string;
    wide?: boolean;
  } | null>(null);
  const [activeJumpLabel, setActiveJumpLabel] = useState<string | null>(null);
  const jumpTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abertPortrait = `${import.meta.env.BASE_URL}assets/aistudio/photo_76337eab.webp`;
  const abertScorePlate = `${import.meta.env.BASE_URL}assets/aistudio/cover_7b33a815.webp`;
  const workPlayer = useYouTubeWorkPlayer(ABERT_YT_VIDEO_ID, undefined, {
    startOffsetSeconds: 4,
  });

  useEffect(() => {
    return () => {
      if (jumpTimeoutRef.current) {
        clearTimeout(jumpTimeoutRef.current);
      }
    };
  }, []);

  const movementJumps: Array<{ label: string; title: string; time: number }> = [
    { label: '1st mov', title: 'I. Adagio–Allegro (00:00)', time: 0 },
    { label: '2nd mov', title: 'II. Scherzo (12:24)', time: 748 },
    { label: '3rd mov', title: 'III. Adagio (19:40)', time: 1184 },
    { label: '4th mov', title: 'IV. Allegro maestoso (28:17)', time: 1701 },
  ];

  const handleJumpToMovement = (time: number, label: string) => {
    if (jumpTimeoutRef.current) {
      clearTimeout(jumpTimeoutRef.current);
      jumpTimeoutRef.current = null;
    }

    setActiveJumpLabel(label);
    if (time === 0) {
      workPlayer.playFromStart();
    } else {
      workPlayer.seekWithFade(time);
    }

    jumpTimeoutRef.current = setTimeout(() => {
      setActiveJumpLabel(null);
    }, 2400);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article
      id="johann-joseph-abert-post"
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
            Johann Joseph Abert (1832–1915)
          </h1>
        </header>

        {/* Portrait on Left & Audio Realisation Selector + Opening Paragraph on Right */}
        <section id="abert-bio">
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() =>
                  setActiveImageModal({
                    src: abertPortrait,
                    title: 'Johann Joseph Abert (1832–1915)',
                  })
                }
                title="Click to enlarge Johann Joseph Abert portrait"
              >
                <img
                  src={abertPortrait}
                  alt="Johann Joseph Abert (1832–1915)"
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
                Johann Joseph Abert
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisation Work-Page Selector */}
              <div
                id="abert-audio-selector"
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
                    onClick={() => scrollToSection('abert-audio-work')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Symphony No. 5 in C minor (1869)
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Johann Joseph Abert (1832–1915) was a Bohemian-born composer, double bassist and conductor whose career became closely associated with Stuttgart. Born at Kochowitz, near Gastorf, on 20 September 1832, he studied at the Prague Conservatory from 1846 to 1852. His early compositions attracted attention, and in 1853 he joined the Stuttgart court orchestra as a double bassist at the invitation of Peter Joseph von Lindpaintner.
              </p>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
            <p>
              Abert became court Kapellmeister in Stuttgart in 1867, directing opera and orchestral concerts until his retirement in 1888. His compositions included operas, symphonies, overtures, songs and choral works. His operatic writing increasingly reflected his interest in French grand opera, particularly Meyerbeer; his stage works included <em>Anna von Landskron</em>, <em>König Enzio</em> and <em>Ekkehard</em>.
            </p>

            <p>
              His <em>Symphony No. 5 in C minor</em> was composed in 1869 and first performed on 22 February 1870, with Abert conducting. Dedicated to King Ludwig II of Bavaria, it follows a four-movement design: an <em>Adagio–Allegro</em> opening, a scherzo, an <em>Adagio</em> and an <em>Allegro maestoso</em> finale. The score was published by Schott around 1870–71.
            </p>

            <p>
              Abert remained in Stuttgart after retiring and died there on 1 April 1915, aged eighty-two. His son, the musicologist Hermann Abert, subsequently published a study of his father&rsquo;s life and works.
            </p>
          </div>
        </section>

        {/* Audio Realisation Section */}
        <section id="abert-audio-work" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Symphony No. 5 in C minor (1869)
            </h2>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={workPlayer}
              iframeId="abert-work-youtube-player"
              title="Johann Joseph Abert - Symphony No. 5 in C minor"
              caption={
                <>
                  Johann Joseph Abert — <em>Symphony No. 5 in C minor</em> (1869)
                </>
              }
            />

            {/* Quick Movement Jump Buttons Bar under Audio */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-stone-600 font-semibold mr-1">
                Movements:
              </span>
              {movementJumps.map((jump, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleJumpToMovement(jump.time, jump.label)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 border border-stone-300 rounded font-serif text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-2xs ${
                    activeJumpLabel === jump.label
                      ? 'bg-amber-100 ring-2 ring-amber-800 text-stone-900'
                      : 'bg-white hover:bg-amber-50 text-stone-800'
                  }`}
                  title={jump.title}
                >
                  <Play className="w-3 h-3 text-amber-900" />
                  <span>{jump.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <ScoreSnippetTrigger
                src={abertScorePlate}
                alt="Johann Joseph Abert — Symphony No. 5 in C minor, original B. Schott's Söhne title page and opening score (Introduction: Adagio)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Symphony No. 5 in C minor</em> &mdash; Introduction: Adagio (B. Schott&rsquo;s Söhne, c. 1870–71)
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* Some notes in passing */}
        <NotesInPassing
          id="abert-notes-in-passing"
          listenTargets={[
            {
              targetId: 'abert-audio-work',
              onPlayFromStart: workPlayer.playFromStart,
              isPlaying: workPlayer.isPlaying,
            },
          ]}
        >
          <p>
            Composed in 1869 and dedicated to King Ludwig II of Bavaria, Abert&rsquo;s <em>Symphony No. 5 in C minor</em> was published by B. Schott&rsquo;s Söhne around 1870&ndash;71 in four movements: an <em>Adagio&ndash;Allegro</em> opening, a <em>Scherzo</em>, an <em>Adagio</em> and an <em>Allegro maestoso</em> finale.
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
            <span>Return to top of Johann Joseph Abert post</span>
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
