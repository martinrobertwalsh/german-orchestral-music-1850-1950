import React,{useState} from 'react';
import {CompactRecordingPage} from './CompactRecordingPage';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ArchivalImageModal} from './ArchivalImageModal';
const asset=(file:string)=>import.meta.env.BASE_URL+'assets/aistudio/'+file;
export function MaxMeyerOlberslebenPost(){const [snippet,setSnippet]=useState(false);return <CompactRecordingPage><article id="max-meyer-olbersleben-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
<h1 className="font-serif text-3xl">Max Meyer-Olbersleben (1850–1927)</h1>
<section className="font-serif text-lg leading-relaxed space-y-4">
<p>Max Meyer-Olbersleben was a German composer, pianist and teacher, born in Olbersleben in 1850. His studies took him to Weimar, where his teachers included Carl Müllerhartung and Franz Liszt, and to Munich, where he studied with Josef Rheinberger, Franz Wüllner and Peter Cornelius.</p>
<p>After teaching piano and theory in Weimar, he moved to Würzburg, becoming a professor of counterpoint and composition. He directed the city’s music school and conservatory from 1907 to 1920. His work also included conducting the Würzburger Liedertafel for many years, placing him at the centre of the region’s choral life.</p>
<p>His compositions include operas, orchestral pieces, chamber music, songs and choral works. His son Ernst also became a composer. Meyer-Olbersleben died in Würzburg in December 1927.</p>
<p className="text-sm">Biographical sources: <a href="https://wuerzburgwiki.de/wiki/Max_Meyer-Olbersleben" target="_blank" rel="noreferrer">WürzburgWiki</a> and <a href="https://de.wikipedia.org/wiki/Max_Meyer-Olbersleben" target="_blank" rel="noreferrer">biographical overview</a>.</p>
</section>
<ArchiveAudioPlayer title="Max Meyer-Olbersleben - Fest-Ouverture (published 1888)" src="https://archive.org/download/meyer-olbersleben-fest-overture/Meyer-Olbersleben%20Fest-Overture.mp3" showBack/>
<section data-work-about={0} className="font-serif text-lg leading-relaxed space-y-4">
<h2>Fest-Ouverture</h2>
<button type="button" onClick={()=>setSnippet(true)}>♫ Score snippets</button>
<p><strong>Fest-Ouverture</strong> is a single-movement overture for full orchestra, dedicated to Queen Elisabeth of Saxony. Robert Forberg published the score in Leipzig in 1888; that is the publication date used here. It is distinct from the composer’s earlier <strong>Concert-Ouverture</strong>.</p>
<p>The opening is marked Bewegt, with a metronome indication of 116. Quiet rhythmic horn figures lead into low-string movement, followed by an expressive flute line over sustained strings. The orchestra consists of paired woodwind, four horns, two trumpets, three trombones, timpani and strings. The opening pages offer a restrained introduction to the work’s festive character.</p>
<p className="text-sm">Work details: <a href="https://imslp.org/wiki/Fest-Ouverture,_Op.30_(Meyer-Olbersleben,_Max)" target="_blank" rel="noreferrer">IMSLP catalogue</a> and the supplied score.</p>
</section>
{snippet&&<ArchivalImageModal src={asset('meyer-olbersleben-score.webp')} title="Fest-Ouverture — opening score pages" alt="Opening score pages of Meyer-Olbersleben’s overture" onClose={()=>setSnippet(false)}/>}
</article></CompactRecordingPage>;}
