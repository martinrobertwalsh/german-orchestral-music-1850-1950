import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, ArrowLeft, ZoomIn, X, Volume2, Play } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { NotesInPassing } from './NotesInPassing';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const RUDORFF_YT_VIDEO_ID = 'HMQ_Wnh8IGc';

interface ErnstRudorffPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const ErnstRudorffPost: React.FC<ErnstRudorffPostProps> = ({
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
  const rudorffPortrait = `${import.meta.env.BASE_URL}assets/aistudio/photo3_616da151.webp`;
  const rudorffScorePlate = `${import.meta.env.BASE_URL}assets/aistudio/cover_8d03cc13.webp`;
  const workPlayer = useYouTubeWorkPlayer(RUDORFF_YT_VIDEO_ID);

  useEffect(() => {
    return () => {
      if (jumpTimeoutRef.current) {
        clearTimeout(jumpTimeoutRef.current);
      }
    };
  }, []);

  const movementJumps: Array<{ label: string; title: string; time: number }> = [
    { label: '1st mov', title: '1st movement (00:00)', time: 0 },
    { label: '2nd mov', title: '2nd movement (13:51)', time: 831 },
    { label: '3rd mov', title: '3rd movement (24:21)', time: 1461 },
    { label: '4th mov', title: '4th movement (31:51)', time: 1911 },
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
      id="ernst-rudorff-post"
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
            Ernst Rudorff (1840–1916)
          </h1>
        </header>

        {/* Portrait on Left & Audio Realisation Selector + Opening Paragraph on Right */}
        <section id="rudorff-bio">
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() =>
                  setActiveImageModal({
                    src: rudorffPortrait,
                    title: 'Ernst Rudorff (1840–1916)',
                  })
                }
                title="Click to enlarge Ernst Rudorff portrait"
              >
                <img
                  src={rudorffPortrait}
                  alt="Ernst Rudorff (1840–1916)"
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
                Ernst Rudorff
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisation Work-Page Selector */}
              <div
                id="rudorff-audio-selector"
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
                    onClick={() => scrollToSection('rudorff-audio-work')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Symphony No. 1 in B-flat major (1879)
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Ernst Rudorff (1840–1916) was a German composer, pianist, conductor and teacher, whose musical career was accompanied by a pioneering commitment to nature conservation. Born in Berlin on 18 January 1840, he grew up in a cultivated household with close connections to the Mendelssohn family. He studied with Woldemar Bargiel, received lessons from Clara Schumann and continued his training at the Leipzig Conservatory, where his teachers included Ignaz Moscheles, Moritz Hauptmann and Carl Reinecke.
              </p>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
            <p>
              After teaching in Cologne, Rudorff joined the newly founded Royal Hochschule für Musik in Berlin in 1869. He became head of its piano and organ department in 1882 and remained until his retirement in 1910. His work as a teacher and conductor placed him at the centre of Berlin&rsquo;s musical establishment.
            </p>

            <p>
              His music drew particularly on the Romantic traditions of Schumann and Weber, combining lyrical writing with strong rhythmic contrasts. His orchestral output includes three symphonies, two serenades, concert overtures, variations and a three-movement <em>Ballade</em>. The <em>Symphony No. 1 in B-flat major</em>, Op. 31, was completed in September 1879 and first performed in Berlin on 15 December 1881 under Joseph Joachim. Published in 1883 and dedicated to Niels Gade, it concludes with an extended theme and variations.
            </p>

            <p>
              Beyond music, Rudorff became an influential advocate for protecting landscapes and the natural environment. His conservation work earned him an honorary doctorate from the University of Tübingen in 1910. He died at Lichterfelde, near Berlin, on 31 December 1916, aged seventy-six.
            </p>
          </div>
        </section>

        {/* Audio Realisation Section */}
        <section id="rudorff-audio-work" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Symphony No. 1 in B-flat major (1879)
            </h2>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={workPlayer}
              iframeId="rudorff-work-youtube-player"
              title="Ernst Rudorff - Symphony No. 1 in B-flat major"
              caption={
                <>
                  Ernst Rudorff — <em>Symphony No. 1 in B-flat major</em> (1879)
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
                src={rudorffScorePlate}
                alt="Ernst Rudorff — Symphony No. 1 in B-flat major, Op. 31, original Ed. Bote & G. Bock title page and opening score (Allegro vivace)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Symphony No. 1 in B-flat major</em>, Op. 31 &mdash; I. Allegro vivace (Ed. Bote &amp; G. Bock, 1883)
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* Some notes in passing */}
        <NotesInPassing
          id="rudorff-notes-in-passing"
          listenTargets={[
            {
              targetId: 'rudorff-audio-work',
              onPlayFromStart: workPlayer.playFromStart,
              isPlaying: workPlayer.isPlaying,
            },
          ]}
        >
          <p>
            Completed in September 1879, first performed in Berlin under Joseph Joachim on 15 December 1881 and published in 1883 with a dedication to Niels Gade, Rudorff&rsquo;s <em>Symphony No. 1 in B-flat major</em>, Op. 31 concludes with an extended theme and variations.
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
            <span>Return to top of Ernst Rudorff post</span>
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
