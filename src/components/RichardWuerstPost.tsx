import React,{useState} from 'react';
import {CompactRecordingPage} from './CompactRecordingPage';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ArchivalImageModal} from './ArchivalImageModal';
const asset=(file:string)=>import.meta.env.BASE_URL+'assets/aistudio/'+file;
export function RichardWuerstPost(){const [snippet,setSnippet]=useState(false);return <CompactRecordingPage><article id="richard-wuerst-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
<h1 className="font-serif text-3xl">Richard Wüerst (1824–1881)</h1>
<section className="font-serif text-lg leading-relaxed space-y-4">
<p>Richard Ferdinand Wüerst was a German composer, violinist, teacher and music critic, born in Berlin in 1824. After early violin studies with Hubert Ries, he studied composition with Felix Mendelssohn and violin with Ferdinand David in Leipzig. He also visited Paris before establishing himself as a music teacher in Berlin.</p>
<p>In 1858 he succeeded Siegfried Dehn as a composition teacher at Theodor Kullak’s conservatory. His pupils included Heinrich Hofmann, Moritz Moszkowski, Jean Louis Nicodé and the Scharwenka brothers. Alongside teaching he performed chamber music, conducted and wrote concert criticism. He edited the Neue Berliner Musikzeitung in 1874–75.</p>
<p>His output includes operas, symphonies, a violin concerto, chamber music, songs and the cantata <strong>Der Wasserneck</strong>. Although respected as a teacher, much of his own music disappeared from the repertoire. He died in Berlin in October 1881.</p>
<p className="text-sm">Biographical source: <a href="https://www.deutsche-biographie.de/117375268.html?language=en" target="_blank" rel="noreferrer">Allgemeine Deutsche Biographie</a>.</p>
</section>
<ArchiveAudioPlayer title="Richard Wüerst - Ein Märchen (by 1865)" src="https://archive.org/download/wuerst-ein-marchen/Wuerst%20Ein%20Marchen.mp3" showBack/>
<section data-work-about={0} className="font-serif text-lg leading-relaxed space-y-4">
<h2>Ein Märchen</h2>
<button type="button" onClick={()=>setSnippet(true)}>♫ Score snippets</button>
<p><strong>Ein Märchen</strong> (A Fairy Tale), also titled <strong>Conte des fées</strong>, is a single-movement fantasia for orchestra dedicated to Heinrich Dorn. A piano reduction was advertised in 1865; the Bote &amp; Bock orchestral score is dated approximately 1866 in the IMSLP catalogue. The work therefore existed by 1865, rather than having a firmly established composition date here.</p>
<p>The opening is marked Moderato e Comodo, in triple time. Quiet cellos and basses introduce a gently moving figure, with upper strings entering after the opening bars. The score calls for paired woodwind, four horns, three trumpets, three trombones, timpani, percussion and strings. The title suggests a fairy-tale atmosphere without specifying a particular story.</p>
<p className="text-sm">Work and publication details: <a href="https://imslp.org/wiki/Ein_M%C3%A4rchen,_Op.44_(W%C3%BCerst,_Richard)" target="_blank" rel="noreferrer">IMSLP catalogue</a> and the supplied score.</p>
</section>
{snippet&&<ArchivalImageModal src={asset('wuerst-ein-marchen-score.webp')} title="Ein Märchen — opening score page" alt="Opening score page of Wüerst’s Ein Märchen" onClose={()=>setSnippet(false)}/>}
</article></CompactRecordingPage>;}
