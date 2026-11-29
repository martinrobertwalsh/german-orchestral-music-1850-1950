import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, ArrowLeft, ZoomIn, X, Volume2, Play } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { NotesInPassing } from './NotesInPassing';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const SCHOLZ_SYM1_YT_VIDEO_ID = '97t2wj4F4XY';
const SCHOLZ_SYM2_YT_VIDEO_ID = 'sRyuqfRSdCY';

interface BernhardScholzPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const BernhardScholzPost: React.FC<BernhardScholzPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<{
    src: string;
    title: string;
    wide?: boolean;
  } | null>(null);
  const [activeSym1JumpLabel, setActiveSym1JumpLabel] = useState<string | null>(null);
  const [activeSym2JumpLabel, setActiveSym2JumpLabel] = useState<string | null>(null);
  const sym1JumpTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sym2JumpTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scholzPortrait = `${import.meta.env.BASE_URL}assets/aistudio/photo_5de50ddb.webp`;
  const scholzSym1ScorePlate = `${import.meta.env.BASE_URL}assets/aistudio/cover_dc3e2437.webp`;
  const scholzSym2ScorePlate = `${import.meta.env.BASE_URL}assets/aistudio/cover_971c8969.webp`;
  const sym1Player = useYouTubeWorkPlayer(SCHOLZ_SYM1_YT_VIDEO_ID);
  const sym2Player = useYouTubeWorkPlayer(SCHOLZ_SYM2_YT_VIDEO_ID, undefined, {
    startOffsetSeconds: 5,
  });

  useEffect(() => {
    return () => {
      if (sym1JumpTimeoutRef.current) {
        clearTimeout(sym1JumpTimeoutRef.current);
      }
      if (sym2JumpTimeoutRef.current) {
        clearTimeout(sym2JumpTimeoutRef.current);
      }
    };
  }, []);

  const sym1MovementJumps: Array<{ label: string; title: string; time: number }> = [
    { label: '1st mov', title: '1st movement (00:00)', time: 0 },
    { label: '2nd mov', title: '2nd movement (12:36)', time: 756 },
    { label: '3rd mov', title: '3rd movement (19:33)', time: 1173 },
    { label: '4th mov', title: '4th movement (27:59)', time: 1679 },
  ];

  const handleSym1JumpToMovement = (time: number, label: string) => {
    if (sym1JumpTimeoutRef.current) {
      clearTimeout(sym1JumpTimeoutRef.current);
      sym1JumpTimeoutRef.current = null;
    }

    setActiveSym1JumpLabel(label);
    if (time === 0) {
      sym1Player.playFromStart();
    } else {
      sym1Player.seekWithFade(time);
    }

    sym1JumpTimeoutRef.current = setTimeout(() => {
      setActiveSym1JumpLabel(null);
    }, 2400);
  };

  const sym2MovementJumps: Array<{ label: string; title: string; time: number }> = [
    { label: '1st mov', title: '1st movement (00:00)', time: 0 },
    { label: '2nd mov', title: '2nd movement (10:18)', time: 623 },
    { label: '3rd mov', title: '3rd movement (15:12)', time: 917 },
    { label: '4th mov', title: '4th movement (22:02)', time: 1327 },
  ];

  const handleSym2JumpToMovement = (time: number, label: string) => {
    if (sym2JumpTimeoutRef.current) {
      clearTimeout(sym2JumpTimeoutRef.current);
      sym2JumpTimeoutRef.current = null;
    }

    setActiveSym2JumpLabel(label);
    if (time === 0) {
      sym2Player.playFromStart();
    } else {
      sym2Player.seekWithFade(time);
    }

    sym2JumpTimeoutRef.current = setTimeout(() => {
      setActiveSym2JumpLabel(null);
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
      id="bernhard-scholz-post"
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
            Bernhard Scholz (1835–1916)
          </h1>
        </header>

        {/* Portrait on Left & Audio Realisations Selector + Opening Paragraph on Right */}
        <section id="scholz-bio">
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() =>
                  setActiveImageModal({
                    src: scholzPortrait,
                    title: 'Bernhard Scholz (1835–1916)',
                  })
                }
                title="Click to enlarge Bernhard Scholz portrait"
              >
                <img
                  src={scholzPortrait}
                  alt="Bernhard Scholz (1835–1916)"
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
                Bernhard Scholz
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisations Work-Page Selector */}
              <div
                id="scholz-audio-selector"
                className="w-full sm:w-3/4 lg:w-2/3 scroll-mt-24"
              >
                <div className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xs text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-amber-900 uppercase">
                      Audio Realisations
                    </span>
                    <QuaversIcon ascending className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => scrollToSection('scholz-audio-sym1')}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                    >
                      <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                        Symphony No. 1 in B-flat major, Op. 60
                      </div>
                      <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('scholz-audio-sym2')}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                    >
                      <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                        Symphony No. 2 in A minor, Op. 80
                      </div>
                      <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                    </button>
                  </div>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Bernhard Scholz (1835–1916) was a German composer, conductor and teacher closely associated with the circle of Brahms, Clara Schumann and Joseph Joachim. Born in Mainz on 30 March 1835, he initially trained for his father&rsquo;s printing business before choosing music. His teachers included the pianist Ernst Pauer and the composition teacher Siegfried Wilhelm Dehn. Conducting appointments took him to Zürich, Nuremberg, Hanover and Florence before he became director of the Breslau Orchestral Society&rsquo;s concerts in 1871.
              </p>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
            <p>
              In 1883 Scholz succeeded Joachim Raff as director of Dr Hoch&rsquo;s Conservatory in Frankfurt, remaining until his retirement in 1908. He strengthened its teaching staff and became an influential figure in the city&rsquo;s musical life. A committed supporter of Brahms, he had been one of the four signatories to the 1860 declaration opposing the artistic direction of the New German School associated with Liszt.
            </p>

            <p>
              His substantial output includes operas, choral works, chamber music, songs and orchestral compositions. Among the latter are <em>Symphony No. 1 in B-flat major</em>, Op. 60, <em>Symphony No. 2 in A minor</em>, Op. 80, and the <em>Piano Concerto in B major</em>, Op. 57. His music reflects his allegiance to the Classical and Romantic traditions, with particular attention to formal construction and craftsmanship.
            </p>

            <p>
              After retiring, Scholz lived in Florence before settling in Munich. He died there on 26 December 1916, aged eighty-one.
            </p>
          </div>
        </section>

        {/* Audio Realisation Section 1: Symphony No. 1 */}
        <section id="scholz-audio-sym1" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Symphony No. 1 in B-flat major, Op. 60
            </h2>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={sym1Player}
              iframeId="scholz-sym1-youtube-player"
              title="Bernhard Scholz - Symphony No. 1 in B-flat major"
              caption={
                <>
                  Bernhard Scholz — <em>Symphony No. 1 in B-flat major</em>, Op. 60
                </>
              }
            />

            {/* Quick Movement Jump Buttons Bar under Symphony No. 1 */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-stone-600 font-semibold mr-1">
                Movements:
              </span>
              {sym1MovementJumps.map((jump, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSym1JumpToMovement(jump.time, jump.label)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 border border-stone-300 rounded font-serif text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-2xs ${
                    activeSym1JumpLabel === jump.label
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
                src={scholzSym1ScorePlate}
                alt="Bernhard Scholz — Symphony No. 1 in B-flat major, Op. 60, original Julius Hainauer title page and opening score (I. Allegro)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Symphony No. 1 in B-flat major</em>, Op. 60 &mdash; I. Allegro (Julius Hainauer, Breslau)
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* Audio Realisation Section 2: Symphony No. 2 */}
        <section id="scholz-audio-sym2" className="mt-12 pt-6 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Symphony No. 2 in A minor, Op. 80
            </h2>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={sym2Player}
              iframeId="scholz-sym2-youtube-player"
              title="Bernhard Scholz - Symphony No. 2 in A minor"
              caption={
                <>
                  Bernhard Scholz — <em>Symphony No. 2 in A minor</em>, Op. 80
                </>
              }
            />

            {/* Quick Movement Jump Buttons Bar under Symphony No. 2 */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-stone-600 font-semibold mr-1">
                Movements:
              </span>
              {sym2MovementJumps.map((jump, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSym2JumpToMovement(jump.time, jump.label)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 border border-stone-300 rounded font-serif text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-2xs ${
                    activeSym2JumpLabel === jump.label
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
                src={scholzSym2ScorePlate}
                alt="Bernhard Scholz — Symphony No. 2 in A minor, Op. 80, original Julius Hainauer title page and opening score (I. Allegro deciso)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Symphony No. 2 in A minor</em>, Op. 80 &mdash; I. Allegro deciso (Julius Hainauer, Breslau)
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* Some notes in passing */}
        <NotesInPassing
          id="scholz-notes-in-passing"
          listenTargets={[
            {
              targetId: 'scholz-audio-sym1',
              onPlayFromStart: sym1Player.playFromStart,
              isPlaying: sym1Player.isPlaying,
              label: 'LISTEN TO SYMPHONY NO. 1',
            },
            {
              targetId: 'scholz-audio-sym2',
              onPlayFromStart: sym2Player.playFromStart,
              isPlaying: sym2Player.isPlaying,
              label: 'LISTEN TO SYMPHONY NO. 2',
            },
          ]}
        >
          <p>
            Both the <em>Symphony No. 1 in B-flat major</em>, Op. 60 and the <em>Symphony No. 2 in A minor</em>, Op. 80 reflect Scholz&rsquo;s enduring allegiance to the Classical and Romantic symphonic traditions associated with Brahms, Clara Schumann and Joseph Joachim.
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
            <span>Return to top of Bernhard Scholz post</span>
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
