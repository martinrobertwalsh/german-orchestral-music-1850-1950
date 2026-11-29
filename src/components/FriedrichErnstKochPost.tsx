import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, ArrowLeft, ZoomIn, X, Volume2, Play } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { NotesInPassing, NoteTimestamp } from './NotesInPassing';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const KOCH_SYMPHONY_2_YT_VIDEO_ID = 'EbnqoD8hAYc';

interface KochWork {
  id: string;
  title: string;
  date: string;
  targetSectionId?: string;
}

const KOCH_ORCHESTRAL_WORKS: KochWork[] = [
  {
    id: 'symphony-1-d-minor',
    title: 'Symphony No. 1 in D minor, Von der Nordsee',
    date: '1891',
  },
  {
    id: 'sinfonische-fuge-c-minor',
    title: 'Sinfonische Fuge in C minor, for orchestra',
    date: '1891',
  },
  {
    id: 'symphony-2-g-major',
    title: 'Symphony No. 2 in G major',
    date: '1891',
    targetSectionId: 'koch-symphony-2',
  },
  {
    id: 'deutsche-rhapsodie',
    title: 'Deutsche Rhapsodie, concerto for violin and orchestra',
    date: '1907',
  },
  {
    id: 'romantische-suite-deutsche-wandervogel',
    title: 'Romantische Suite, Deutsche Wandervögel, for orchestra',
    date: '1920',
  },
];

interface FriedrichErnstKochPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const FriedrichErnstKochPost: React.FC<FriedrichErnstKochPostProps> = ({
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
  const kochPortrait = `${import.meta.env.BASE_URL}assets/aistudio/friedrich_ernst_koch_portrait.webp`;
  const kochScorePlate = `${import.meta.env.BASE_URL}assets/aistudio/cover_9ad88cc4.webp`;
  const symphony2Player = useYouTubeWorkPlayer(KOCH_SYMPHONY_2_YT_VIDEO_ID, undefined, {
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
    { label: '1st mov', title: 'I. Lebhaft und frisch', time: 0 },
    { label: '2nd mov', title: 'II. Ruhig und gemessen', time: 749 },
    { label: '3rd mov', title: 'III. Rasch und derb', time: 1185 },
    { label: '4th mov', title: 'IV. Ziemlich bewegt', time: 1557 },
  ];

  const handleJumpToMovement = (time: number, label: string) => {
    if (jumpTimeoutRef.current) {
      clearTimeout(jumpTimeoutRef.current);
      jumpTimeoutRef.current = null;
    }

    setActiveJumpLabel(label);
    if (time === 0) {
      symphony2Player.playFromStart();
    } else {
      symphony2Player.seekWithFade(time);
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
      id="friedrich-ernst-koch-post"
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
            Friedrich Ernst Koch (1862–1927)
          </h1>
        </header>

        {/* Portrait on Left & Audio Realisation Selector + Opening Paragraph on Right */}
        <section id="koch-bio">
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() =>
                  setActiveImageModal({
                    src: kochPortrait,
                    title: 'Friedrich Ernst Koch (1862–1927)',
                  })
                }
                title="Click to enlarge Friedrich Ernst Koch portrait"
              >
                <img
                  src={kochPortrait}
                  alt="Friedrich Ernst Koch (1862–1927)"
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
                Friedrich Ernst Koch
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisation Work-Page Selector */}
              <div
                id="koch-audio-selector"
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
                    onClick={() => scrollToSection('koch-symphony-2')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Symphony No. 2 in G major (1891)
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Friedrich Ernst Koch (1862–1927) was a German composer, cellist and teacher. Born in Berlin, he studied cello with Robert Hausmann and composition with Woldemar Bargiel at the Berlin Hochschule für Musik. He played cello in the Royal Court Orchestra from 1882 to 1891 and briefly worked as a conductor in Baden-Baden before returning to Berlin to teach.
              </p>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
            <p>
              In 1891, Koch presented a concert of his own music with the Berlin Philharmonic at the Sing-Akademie and won the Mendelssohn Prize for his String Trio, Op. 9. Both of his symphonies appeared in print that year, the First in D minor, <em>Von der Nordsee</em>, Op. 4, and the Second in G major, Op. 10. He also wrote three operas, chamber music, songs and large-scale choral works, including the oratorio <em>Von den Tageszeiten</em>.
            </p>

            <p>
              Koch joined the Hochschule&rsquo;s theory and composition department in 1917 and succeeded Engelbert Humperdinck as its head in 1920. His pupils included Boris Blacher and Paul Kletzki. He died in Berlin on 30 January 1927.
            </p>
          </div>
        </section>

        {/* Orchestral Work List Section */}
        <section id="koch-works-list" className="mt-10 pt-6 border-t-2 border-stone-300/70">
          <div className="mb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
              Orchestral work list
            </h2>
            <p className="font-serif italic text-stone-700 text-lg sm:text-xl sm:text-right">
              Showing only surviving scores MS or published
            </p>
          </div>

          {/* Works Table */}
          <div className="bg-white border-2 border-stone-300 rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#2A2621] text-stone-200 font-serif text-sm tracking-wider uppercase border-b border-stone-300">
                    <th className="py-2.5 px-4 sm:px-6 font-semibold">Work</th>
                    <th className="py-2.5 px-4 sm:px-6 font-semibold text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-sm font-sans">
                  {KOCH_ORCHESTRAL_WORKS.map((work) => (
                    <tr key={work.id} className="hover:bg-amber-50/60 transition-colors">
                      <td className="py-2.5 px-4 sm:px-6">
                        {work.targetSectionId ? (
                          <button
                            type="button"
                            onClick={() => scrollToSection(work.targetSectionId!)}
                            className="inline-flex items-center gap-2 text-left font-serif text-lg sm:text-xl text-black hover:text-amber-950 font-bold transition-all cursor-pointer group"
                            title={`Click to view ${work.title} audio realisation`}
                          >
                            <span>{work.title}</span>
                            <Volume2 className="w-4 h-4 text-amber-900 shrink-0 group-hover:scale-110 transition-transform" />
                          </button>
                        ) : (
                          <span className="font-serif text-base sm:text-lg text-stone-900 font-semibold">
                            {work.title}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 sm:px-6 font-serif text-base sm:text-lg text-stone-700 text-right tabular-nums whitespace-nowrap align-top">
                        {work.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 3: Work Page — Symphony No. 2 in G major (1891) */}
        <section id="koch-symphony-2" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Symphony No. 2 in G major (1891)
            </h2>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={symphony2Player}
              iframeId="koch-symphony-2-youtube-player"
              title="Friedrich Ernst Koch - Symphony No. 2 in G major"
              titleCard={{
                portraitSrc: kochPortrait,
                portraitAlt: 'Friedrich Ernst Koch (1862–1927)',
                kicker: 'FORGOTTEN COMPOSERS',
                composerName: 'Friedrich Ernst Koch',
                dates: '1862–1927',
                workTitle: 'Symphony No. 2',
                workSubtitle: 'in G major, Op. 10',
                footerText: 'Orchestral Music 1850–1950',
              }}
              caption={
                <>
                  Friedrich Ernst Koch — <em>Symphony No. 2 in G major</em> (1891)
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

            {/* Movement Tempo Markings with Bracketed English Translations */}
            <ol className="max-w-2xl mx-auto mt-4 space-y-1.5 text-left font-serif text-sm sm:text-base text-stone-900 leading-snug px-2">
              <li>
                <span className="font-semibold text-amber-900 mr-1.5">1.</span>
                <span>Lebhaft und frisch</span>{' '}
                <span className="text-xs sm:text-sm italic text-stone-600">(Lively and fresh)</span>
              </li>
              <li>
                <span className="font-semibold text-amber-900 mr-1.5">2.</span>
                <span>
                  Ruhig und gemessen &ndash; Sehr lebhaft &ndash; Nach und nach zurückhaltend &ndash; Immer langsamer &ndash; Tempo I
                </span>{' '}
                <span className="text-xs sm:text-sm italic text-stone-600">
                  (Calm and measured; very lively; gradually holding back; increasingly slower; original tempo)
                </span>
              </li>
              <li>
                <span className="font-semibold text-amber-900 mr-1.5">3.</span>
                <span>Rasch und derb &ndash; Etwas ruhiger</span>{' '}
                <span className="text-xs sm:text-sm italic text-stone-600">
                  (Brisk and robust; somewhat calmer)
                </span>
              </li>
              <li>
                <span className="font-semibold text-amber-900 mr-1.5">4.</span>
                <span>Ziemlich bewegt</span>{' '}
                <span className="text-xs sm:text-sm italic text-stone-600">(Fairly animated)</span>
              </li>
            </ol>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <ScoreSnippetTrigger
                src={kochScorePlate}
                alt="Friedrich Ernst Koch — Symphony No. 2 in G major, Op. 10, original Ed. Bote & G. Bock title page and opening score (Lebhaft und frisch)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Symphony No. 2 in G major</em>, Op. 10 &mdash; I. Lebhaft und frisch (Ed. Bote &amp; G. Bock, 1891)
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* Some notes in passing */}
        <NotesInPassing
          id="koch-notes-in-passing"
          listenTargets={[
            {
              targetId: 'koch-symphony-2',
              onPlayFromStart: symphony2Player.playFromStart,
              isPlaying: symphony2Player.isPlaying,
            },
          ]}
        >
          <p>
            A passionate late Romantic opening grips the listener immediately.
          </p>
          <p>
            The music subsides to a delicate clarinet solo taken over by an oboe
            <NoteTimestamp label="02:12" onClick={() => symphony2Player.seekWithFade(136)} />
          </p>
          <p>
            A pounding kettledrum drives the music onwards
            <NoteTimestamp label="05:22" onClick={() => symphony2Player.seekWithFade(326)} />
          </p>
          <p>
            The development builds to a shattering climax with trills in the woodwind and brass
            <NoteTimestamp label="07:40" onClick={() => symphony2Player.seekWithFade(464)} />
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
            <span>Return to top of Friedrich Ernst Koch post</span>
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
