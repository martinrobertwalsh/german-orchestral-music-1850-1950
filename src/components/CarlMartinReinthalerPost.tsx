import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, ArrowLeft, ZoomIn, X, Volume2, Play } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { NotesInPassing } from './NotesInPassing';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const REINTHALER_YT_VIDEO_ID = '-IcZ7xpGPa0';

interface CarlMartinReinthalerPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const CarlMartinReinthalerPost: React.FC<CarlMartinReinthalerPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const [activeJumpLabel, setActiveJumpLabel] = useState<string | null>(null);
  const jumpTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reinthalerPortrait = `${import.meta.env.BASE_URL}assets/aistudio/carl_martin_reinthaler_portrait_v2.webp`;
  const reinthalerScorePlate = `${import.meta.env.BASE_URL}assets/aistudio/snippet_d67d0f0b.webp`;
  const workPlayer = useYouTubeWorkPlayer(REINTHALER_YT_VIDEO_ID);

  useEffect(() => {
    return () => {
      if (jumpTimeoutRef.current) {
        clearTimeout(jumpTimeoutRef.current);
      }
    };
  }, []);

  const movementJumps: Array<{ label: string; title: string; time: number }> = [
    { label: '1st mov', title: 'I. Slow introduction – Allegro (00:00)', time: 0 },
    { label: '2nd mov', title: 'II. Andante con moto (12:35)', time: 755 },
    { label: '3rd mov', title: 'III. Scherzo (21:05)', time: 1265 },
    { label: '4th mov', title: 'IV. Un poco maestoso e tranquillo (28:32)', time: 1712 },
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
      id="carl-martin-reinthaler-post"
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
            Carl Martin Reinthaler (1822–1896)
          </h1>
        </header>

        {/* Portrait on Left & Audio Realisation Selector + Opening Paragraph on Right */}
        <section id="reinthaler-bio">
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() => setActiveImageModal(reinthalerPortrait)}
                title="Click to enlarge Carl Martin Reinthaler portrait"
              >
                <img
                  src={reinthalerPortrait}
                  alt="Carl Martin Reinthaler (1822–1896)"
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
                Carl Martin Reinthaler
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisation Work-Page Selector */}
              <div
                id="reinthaler-audio-selector"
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
                    onClick={() => scrollToSection('reinthaler-audio-work')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Symphony in D major (1863)
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Carl Martin Reinthaler (1822–1896) was a German composer, organist and conductor who became a central figure in the musical life of Bremen. Born in Erfurt on 13 October 1822, he received his early musical training from August Gottfried Ritter. He initially studied theology in Berlin, following his father&rsquo;s wishes, while also studying composition with Adolf Bernhard Marx. Music eventually became his profession, and a royal scholarship enabled further study in Paris and Rome.
              </p>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
            <p>
              After teaching singing at the Cologne Conservatory, Reinthaler settled in Bremen, where his responsibilities included directing orchestral concerts and the Singakademie and serving as cathedral organist. His activities brought him into contact with leading musicians, including Brahms, Clara Schumann and Joseph Joachim.
            </p>

            <p>
              His friendship with Johannes Brahms secured his most enduring connection with music history. Reinthaler prepared the choir for the celebrated performance of the six-movement version of <em>A German Requiem</em> at Bremen Cathedral on 10 April 1868, conducted by Brahms himself. Reinthaler&rsquo;s work behind the scenes helped make this an important breakthrough for the younger composer.
            </p>

            <p>
              Reinthaler&rsquo;s own compositions were chiefly vocal, including sacred choral music, songs, the oratorio <em>Jephtha und seine Tochter</em> and the operas <em>Edda</em> and <em>Das Käthchen von Heilbronn</em>. His instrumental output was comparatively small, making the <em>Symphony in D major</em>, Op. 12 a particularly significant work. Published by Breitkopf &amp; Härtel in 1863 and dedicated to the Musical Society of Cologne, it follows a four-movement design, with a slow introduction to the opening movement, an <em>Andante con moto</em>, a lively scherzo and a finale beginning <em>Un poco maestoso e tranquillo</em>.
            </p>

            <p>
              Reinthaler died in Bremen on 13 February 1896, aged seventy-three.
            </p>
          </div>
        </section>

        {/* Audio Realisation Section */}
        <section id="reinthaler-audio-work" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Symphony in D major (1863)
            </h2>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={workPlayer}
              iframeId="reinthaler-work-youtube-player"
              title="Carl Martin Reinthaler - Symphony in D major"
              titleCard={{
                portraitSrc: reinthalerPortrait,
                portraitAlt: 'Carl Martin Reinthaler (1822–1896)',
                kicker: 'FORGOTTEN COMPOSERS',
                composerName: 'Carl Martin Reinthaler',
                dates: '1822–1896',
                workTitle: 'Symphony',
                workSubtitle: 'in D major, Op. 12',
                footerText: 'Orchestral Music 1850–1950',
              }}
              caption={
                <>
                  Carl Martin Reinthaler — <em>Symphony in D major</em> (1863)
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
                src={reinthalerScorePlate}
                alt="Carl Martin Reinthaler — Symphony in D major, Op. 12, original Breitkopf & Härtel title page (Joseph Joachim-Nachlaß) and opening full score (Andante sostenuto)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Symphony in D major</em>, Op. 12 &mdash; I. Andante sostenuto (Breitkopf &amp; Härtel, Leipzig, 1863)
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* Some notes in passing */}
        <NotesInPassing
          id="reinthaler-notes-in-passing"
          listenTargets={[
            {
              targetId: 'reinthaler-audio-work',
              onPlayFromStart: workPlayer.playFromStart,
              isPlaying: workPlayer.isPlaying,
            },
          ]}
        >
          <p>
            Published by Breitkopf &amp; Härtel in 1863 and dedicated to the Musical Society of Cologne, Reinthaler&rsquo;s <em>Symphony in D major</em>, Op. 12 pairs a slow introduction and <em>Allegro</em> with an <em>Andante con moto</em>, a lively <em>Scherzo</em> and a finale opening <em>Un poco maestoso e tranquillo</em>.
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
            <span>Return to top of Carl Martin Reinthaler post</span>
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

        {/* Portrait Enlarge Modal */}
        {activeImageModal && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setActiveImageModal(null)}
          >
            <div
              className="bg-white border-2 border-[#765B37] rounded-lg max-w-xl w-full p-4 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-stone-200">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Carl Martin Reinthaler (1822–1896)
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
              <div className="overflow-hidden rounded border border-stone-200 bg-stone-100">
                <img
                  src={activeImageModal}
                  alt="Carl Martin Reinthaler (1822–1896)"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[75vh] object-contain mx-auto"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
