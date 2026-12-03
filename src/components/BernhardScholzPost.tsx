import {CompactRecordingPage} from './CompactRecordingPage';

import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp, ArrowLeft, ZoomIn, X, Volume2, Play } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import { NotesInPassing } from './NotesInPassing';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import {useArchiveWorkPlayer} from '../utils/useArchiveWorkPlayer';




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
  const sym1Player = useArchiveWorkPlayer();
  const sym2Player = useArchiveWorkPlayer();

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
    { label: '2nd mov', title: '2nd movement (12:36)', time: 756.689 },
    { label: '3rd mov', title: '3rd movement (19:33)', time: 1173.4465625 },
    { label: '4th mov', title: '4th movement (27:59)', time: 1679.4645416666667 },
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
    { label: '2nd mov', title: '2nd movement (10:17)', time: 617.2734791666667 },
    { label: '3rd mov', title: '3rd movement (15:10)', time: 910.5241041666667 },
    { label: '4th mov', title: '4th movement (21:58)', time: 1318.8441041666667 },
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
    <CompactRecordingPage><article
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
            

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisations Work-Page Selector */}
              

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
              His substantial output includes operas, choral works, chamber music, songs and orchestral compositions. Among the latter are <em>Symphony No. 1 in B-flat major</em>, <em>Symphony No. 2 in A minor</em>, and the <em>Piano Concerto in B major</em>. His music reflects his allegiance to the Classical and Romantic traditions, with particular attention to formal construction and craftsmanship.
            </p>

            <p>
              After retiring, Scholz lived in Florence before settling in Munich. He died there on 26 December 1916, aged eighty-one.
            </p>
          </div>
        </section>

        {/* Audio Realisation Section 1: Symphony No. 1 */}
        <section data-work-about={0} id="scholz-audio-sym1" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Symphony No. 1 in B-flat major
            </h2>

            {/* Embedded YouTube Recording */}
            <ArchiveAudioPlayer title="Symphony No. 1 in B-flat major (1883)" src="https://archive.org/download/scholz-symphony-no-1/Scholz%20Symphony%20No%201.mp3" audioRef={sym1Player.audioRef} id="scholz-sym1-youtube-player" showBack/>

            {/* Quick Movement Jump Buttons Bar under Symphony No. 1 */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              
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
                alt="Bernhard Scholz — Symphony No. 1 in B-flat major, original Julius Hainauer title page and opening score (I. Allegro)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Symphony No. 1 in B-flat major</em> &mdash; I. Allegro (Julius Hainauer, Breslau)
                  </>
                }
              />
            </div>
          </div>
          <NotesInPassing
            listenTargets={[{
              targetId: 'scholz-sym1-youtube-player',
              onPlayFromStart: sym1Player.playFromStart,
              isPlaying: sym1Player.isPlaying,
            }]}
          >
            <p>
              Scholz probably completed the B-flat major symphony around 1883, at the end of his years directing the Breslau Orchestral Society. Julius Hainauer issued the score in Breslau around 1885. Scholz dedicated it to the Faculty of Philosophy at the University of Breslau.
            </p>
            <p>
              The score calls for paired woodwinds, four horns, two trumpets, three trombones, timpani, triangle and strings. The opening Allegro is the longest movement in this realisation. The Largo starts at 12:36, the Vivace scherzo at 19:33, and the Allegro di molto finale at 27:59. Listen for how the orchestral weight shifts between the broad first two movements and the faster second half.
            </p>
            <h4 className="font-bold">Early performances and reception</h4>
            <p>
              The <em>Musikalisches Wochenblatt</em> reported a performance in Leipzig in early 1886. On 13 March that year Theodore Thomas conducted the symphony at New York’s Academy of Music with the Philharmonic Society of New York. August Manns conducted it at the Crystal Palace in London in 1889.
            </p>
            <p>
              Reviewing that London performance on 2 November 1889, <em>The Academy</em> admired the construction and development of the opening Allegro but found its themes less striking. The reviewer thought the Largo well written but short on charm and felt that the brass was used too freely in both movements. The Scherzo and Finale made a brighter impression, and the performance earned explicit praise.
            </p>
            <p className="text-base">
              <a className="underline text-amber-900" href="https://imslp.org/wiki/Symphony_No.1,_Op.60_(Scholz,_Bernhard)">First-edition score</a>
              {' · '}<a className="underline text-amber-900" href="https://upload.wikimedia.org/wikipedia/commons/3/3d/The_Philharmonic_Society_of_New_York_%28IA_cu31924022356822%29.pdf#page=164">New York concert record</a>
              {' · '}<a className="underline text-amber-900" href="https://repertoire-explorer.musikmph.de/prefaces/4818.html">Score preface and London review</a>
            </p>
          </NotesInPassing>
        </section>

        {/* Audio Realisation Section 2: Symphony No. 2 */}
        <section data-work-about={1} id="scholz-audio-sym2" className="mt-12 pt-6 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Symphony No. 2 in A minor
            </h2>

            {/* Embedded YouTube Recording */}
            <ArchiveAudioPlayer title="Symphony No. 2 in A minor (1896)" src="https://archive.org/download/scholz-symphony-no-2/Scholz%20Symphony%20No%202.mp3" audioRef={sym2Player.audioRef} id="scholz-sym2-youtube-player" />

            {/* Quick Movement Jump Buttons Bar under Symphony No. 2 */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              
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
                alt="Bernhard Scholz — Symphony No. 2 in A minor, original Julius Hainauer title page and opening score (I. Allegro deciso)"
                buttonLabel="SCORE SNIPPET"
                modalTitle="Original score excerpt"
                modalSubtitle={
                  <>
                    <em>Symphony No. 2 in A minor</em> &mdash; I. Allegro deciso (Julius Hainauer, Breslau)
                  </>
                }
              />
            </div>
          </div>
          <NotesInPassing
            listenTargets={[{
              targetId: 'scholz-sym2-youtube-player',
              onPlayFromStart: sym2Player.playFromStart,
              isPlaying: sym2Player.isPlaying,
            }]}
          >
            <p>
              B. Firnberg issued the A-minor symphony in Frankfurt in 1896, while Scholz was director of Dr Hoch’s Conservatory. Like the First Symphony, it is dedicated to the Faculty of Philosophy at the University of Breslau, the city where Scholz had directed the Orchestral Society before moving to Frankfurt.
            </p>
            <p>
              Scholz scores the work for paired woodwinds, four horns, two trumpets, three trombones, three timpani, triangle and strings. The score calls for clarinets in A. In his preface to the modern reprint, Karl Hinterbichler places the symphony in the German Romantic tradition of Schumann, Mendelssohn and Brahms.
            </p>
            <h4 className="font-bold">A Frankfurt performance</h4>
            <p>
              The Frankfurter Orchester-Gesellschaft performed the symphony at the Palmengarten on 4 March 1994 in a programme of Frankfurt composers marking the city's 1,200th anniversary. The same programme included Clara Schumann’s piano concerto with Monica Gutman as soloist.
            </p>
            <h4 className="font-bold">Listening guide</h4>
            <p>
              The opening <em>Allegro deciso</em> is the longest of the four movements in this realisation. The <em>Andante</em> begins at 10:17 and gives way to the <em>Allegro scherzando</em> at 15:10. At 21:58 the finale opens with an <em>Adagio</em>. Listen for the shift into <em>Allegro</em>, and how the slow introduction sets up the finale after the scherzo.
            </p>
            <p className="text-base">
              <a className="underline text-amber-900" href="https://imslp.org/wiki/Symphony_No.2,_Op.80_(Scholz,_Bernhard)">First-edition score from the Sibley Music Library</a>
              {' · '}<a className="underline text-amber-900" href="https://repertoire-explorer.musikmph.de/prefaces/4808.html">Karl Hinterbichler’s score preface</a>
              {' · '}<a className="underline text-amber-900" href="https://www.frankfurter-orchester-gesellschaft.de/chronik.htm">Frankfurt concert archive</a>
            </p>
          </NotesInPassing>
        </section>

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
    </article></CompactRecordingPage>
  );
};
