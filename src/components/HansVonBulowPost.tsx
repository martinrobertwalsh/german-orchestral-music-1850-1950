import React,{useState} from 'react';
import {CompactRecordingPage} from './CompactRecordingPage';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ArchivalImageModal} from './ArchivalImageModal';
const asset=(file:string)=>import.meta.env.BASE_URL+'assets/aistudio/'+file;
export function HansVonBulowPost(){const [snippet,setSnippet]=useState<number|null>(null);return <CompactRecordingPage><article id="hans-von-bulow-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
<h1 className="font-serif text-3xl">Hans von Bülow (1830–1894)</h1>
<section className="font-serif text-lg leading-relaxed space-y-4">
<p>Hans von Bülow was a German pianist, conductor and composer, born in Dresden in 1830. He initially studied law before turning to music, becoming a pupil of Franz Liszt and an important interpreter of the music of his time.</p>
<p>In Munich he conducted the first performances of Wagner’s <strong>Tristan und Isolde</strong> in 1865 and <strong>Die Meistersinger von Nürnberg</strong> in 1868. His later conducting career included work with the Meiningen court orchestra and the Berlin Philharmonic, whose principal conductor he became in 1887. He also championed Brahms and remained an internationally active pianist.</p>
<p>Bülow’s reputation as an interpreter has largely overshadowed his own compositions. His output includes songs, piano pieces and orchestral music. He died in Cairo in February 1894.</p>
<p className="text-sm">Biographical source: <a href="https://www.deutsche-biographie.de/pnd118664638.html" target="_blank" rel="noreferrer">Deutsche Biographie</a>.</p>
</section>
<ArchiveAudioPlayer title="Hans von Bülow - Marche des Impériaux (published 1867)" src="https://archive.org/download/bulow-marche-des-imperiaux/Bulow%20Marche%20des%20Imperiaux.mp3" showBack/>
<section data-work-about={0} className="font-serif text-lg leading-relaxed space-y-4">
<h2>Marche des Impériaux</h2>
<button type="button" onClick={()=>setSnippet(0)}>♫ Score snippets</button>
<p><strong>Marche des Impériaux</strong> belongs to Bülow’s music associated with Shakespeare’s <strong>Julius Caesar</strong>, published alongside an heroic overture. Schott issued the work in Mainz in 1867; this is its publication date. Hofmeister’s October 1867 catalogue lists the march for full orchestra.</p>
<p>The supplied score begins Tempo di marcia animato. The opening establishes a quiet, marked pulse in the lower strings before the wind writing expands. Its orchestral palette includes piccolo, woodwind, brass, timpani, triangle, military drum, cymbals, bass drum and strings. The complete march is presented here as a separate work.</p>
<p className="text-sm">Publication source: <a href="https://hofmeister-os.kdl.kcl.ac.uk/2008/content/monatshefte/hofclass/1867_10/div01.html" target="_blank" rel="noreferrer">Hofmeister, October 1867</a>. Musical observations refer to the supplied score.</p>
</section>
<ArchiveAudioPlayer title="Hans von Bülow - Ouverture héroïque (by 1867)" src="https://archive.org/download/bulow-ouverture-heroique/Bulow%20Ouverture%20Heroique.mp3" showBack/>
<section data-work-about={1} className="font-serif text-lg leading-relaxed space-y-4">
<h2>Ouverture héroïque</h2>
<button type="button" onClick={()=>setSnippet(1)}>♫ Score snippets</button>
<p><strong>Ouverture héroïque</strong> is the companion to <strong>Marche des Impériaux</strong> in Bülow’s orchestral music associated with Shakespeare’s <strong>Julius Caesar</strong>. The two pieces were issued together by Schott and are catalogued as a pair in 1867.</p>
<p>The opening score is marked Largo sostenuto. Quiet cellos and double basses introduce the music, with timpani and wind instruments entering gradually. The restrained opening contrasts with the ceremonial character of the companion march. The supplied image shows the first two score pages.</p>
</section>
{snippet!==null&&<ArchivalImageModal src={asset(snippet===0?'bulow-march-score.webp':'bulow-overture-score.webp')} title={snippet===0?'Marche des Impériaux — opening score pages':'Ouverture héroïque — opening score pages'} alt="Bülow orchestral score excerpt" onClose={()=>setSnippet(null)}/>}
</article></CompactRecordingPage>;}
