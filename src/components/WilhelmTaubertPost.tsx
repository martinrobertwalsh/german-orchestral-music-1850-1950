import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, ArrowLeft, ZoomIn, X, Volume2, Play } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { NotesInPassing } from './NotesInPassing';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const TAUBERT_YT_VIDEO_ID = 'ZMQ-xlXk4MA';

interface WilhelmTaubertPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const WilhelmTaubertPost: React.FC<WilhelmTaubertPostProps> = ({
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
  const taubertPortrait = `${import.meta.env.BASE_URL}assets/aistudio/PHOTO2_f027aac7.webp`;
  const taubertScorePlate = `${import.meta.env.BASE_URL}assets/aistudio/cover_5f552e7b.webp`;
  const workPlayer = useYouTubeWorkPlayer(TAUBERT_YT_VIDEO_ID, undefined, {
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
    { label: '1st mov', title: 'I. Allegro (00:00)', time: 0 },
    { label: '2nd mov', title: 'II. Larghetto con moto (08:43)', time: 527 },
    { label: '3rd mov', title: 'III. Moderato arioso (14:41)', time: 885 },
    { label: '4th mov', title: 'IV. Allegro molto vivace (20:07)', time: 1211 },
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
      id="wilhelm-taubert-post"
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
            Wilhelm Taubert (1811–1891)
          </h1>
        </header>

        {/* Portrait on Left & Audio Realisation Selector + Opening Paragraph on Right */}
        <section id="taubert-bio">
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() =>
                  setActiveImageModal({
                    src: taubertPortrait,
                    title: 'Wilhelm Taubert (1811–1891)',
                  })
                }
                title="Click to enlarge Wilhelm Taubert portrait"
              >
                <img
                  src={taubertPortrait}
                  alt="Wilhelm Taubert (1811–1891)"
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
                Wilhelm Taubert
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisation Work-Page Selector */}
              <div
                id="taubert-audio-selector"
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
                    onClick={() => scrollToSection('taubert-audio-work')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Symphony No. 4 in B minor, Op. 80 (1851)
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Wilhelm Taubert (1811–1891) was a German composer, pianist and conductor who spent his long career at the centre of Berlin&rsquo;s musical life. Born there on 23 March 1811, he studied piano with Ludwig Berger and composition with Bernhard Klein. His early career combined performing, teaching and composition, before his appointment to the Berlin court concerts in 1831.
              </p>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
            <p>
              Taubert subsequently became music director at the Royal Opera and, in 1845, court Kapellmeister. His musical outlook was rooted in Haydn, Mozart and Beethoven, while Mendelssohn was a particularly important contemporary influence. He also taught at the Prussian Academy of Arts and became a prominent member of Berlin&rsquo;s musical establishment.
            </p>

            <p>
              Although especially remembered for his songs, including children&rsquo;s songs, Taubert produced a substantial body of orchestral, chamber and theatrical music. His stage works included the Shakespeare-inspired operas <em>Macbeth</em> and <em>Cesario</em>, together with incidental music for <em>The Tempest</em>. His instrumental output included symphonies, concertos, overtures and string quartets.
            </p>

            <p>
              The <em>Symphony No. 4 in B minor</em>, Op. 80, published in 1851, belongs to his mature Berlin years. Its four movements are an <em>Allegro</em>, <em>Larghetto con moto</em>, <em>Moderato arioso</em> and an <em>Allegro molto vivace</em> finale.
            </p>

            <p>
              Taubert died in Berlin on 7 January 1891, aged seventy-nine.
            </p>
          </div>
        </section>

        {/* Audio Realisation Section */}
        <section id="taubert-audio-work" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Symphony No. 4 in B minor, Op. 80 (1851)
            </h2>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={workPlayer}
              iframeId="taubert-work-youtube-player"
              title="Wilhelm Taubert - Symphony No. 4 in B minor"
              caption={
                <>
                  Wilhelm Taubert — <em>Symphony No. 4 in B minor</em>, Op. 80 (1851)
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
                src={taubertScorePlate}
                alt="Wilhelm Taubert — Symphony No. 4 in B minor, Op. 80, original Ed. Bote & G. Bock title page and opening score (Allegro)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Symphony No. 4 in B minor</em>, Op. 80 &mdash; I. Allegro (Ed. Bote &amp; G. Bock, 1851)
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* Some notes in passing */}
        <NotesInPassing
          id="taubert-notes-in-passing"
          listenTargets={[
            {
              targetId: 'taubert-audio-work',
              onPlayFromStart: workPlayer.playFromStart,
              isPlaying: workPlayer.isPlaying,
            },
          ]}
        >
          <p>
            Published by Ed. Bote &amp; G. Bock in 1851 during Taubert&rsquo;s Berlin years as court Kapellmeister, the <em>Symphony No. 4 in B minor</em>, Op. 80 is cast in four movements: <em>Allegro</em>, <em>Larghetto con moto</em>, <em>Moderato arioso</em> and <em>Allegro molto vivace</em>.
          </p>
          <p className="italic text-stone-600 text-base sm:text-lg">
            Further listening notes and time-stamped observations to follow.
          </p>
        </NotesInPassing>

        {/* Contemporary Review Quote */}
        <section id="taubert-contemporary-review" className="mt-10">
          <blockquote className="bg-white/90 border border-stone-300 border-l-4 border-l-amber-800 rounded-r-lg px-6 sm:px-8 py-5 sm:py-6 shadow-2xs font-serif text-stone-800 text-base sm:text-lg leading-relaxed space-y-4 text-left">
            <p className="italic">
              &ldquo;A contemporary review in the Dutch journal <em>Caecilia</em> reports a warm reception for Taubert&rsquo;s Fourth Symphony at the Leipzig Gewandhaus on 6 February 1851. The reviewer identifies it as the work&rsquo;s first public performance and says Taubert himself conducted from manuscript. IMSLP&rsquo;s catalogue note credits Julius Rietz, but the printed review explicitly names the composer as conductor.&rdquo;
            </p>
            <p className="italic">
              &ldquo;The critic praised the first movement for its effective orchestration, energy and inventive development of its themes. The slow movement made the weakest impression, despite an absorbing close. The third movement, a graceful minuet and trio, drew praise for its flute solo, which recalled the introduction to Rossini&rsquo;s <em>William Tell</em> overture, and for the cello melody in the trio. The reviewer found the finale lively and tuneful, though less convincing as symphonic writing than the preceding movements.&rdquo;
            </p>
            <footer className="pt-1 font-serif not-italic text-sm sm:text-base font-semibold text-amber-950">
              &mdash; <em>Caecilia</em>, vol. 8 (1851), p. 107
            </footer>
          </blockquote>
        </section>

        {/* Bottom Navigation Buttons */}
        <div className="mt-14 pt-8 border-t border-stone-300 flex flex-wrap items-center justify-center gap-3 text-center">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 350, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded-lg font-serif text-sm font-semibold shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-amber-900" />
            <span>Return to top of Wilhelm Taubert post</span>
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
