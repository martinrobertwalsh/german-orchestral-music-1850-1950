import React from 'react';
import {CompactRecordingPage} from './CompactRecordingPage';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ScoreSnippetTrigger} from './ScoreSnippetTrigger';

const asset=(name:string)=>import.meta.env.BASE_URL+'assets/aistudio/'+name;
export function FriedrichKlosePost(){return <CompactRecordingPage><article id="friedrich-klose-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
 <h1 className="font-serif text-3xl">Friedrich Klose (1862–1942)</h1>
 <section className="font-serif text-lg leading-relaxed space-y-4">
  <p>Friedrich Klose was born in Karlsruhe and later settled in Switzerland. He studied with Vinzenz Lachner and Adolf Ruthardt before working with Anton Bruckner in Vienna from 1886 to 1889. His musical outlook also drew strongly on Berlioz, Liszt and Wagner.</p>
  <p>After teaching in Geneva and spending several years chiefly as an independent composer, Klose taught in Basel in 1906–07. He then succeeded Ludwig Thuille at Munich’s Academy of Music, remaining until 1919. He subsequently retired to Switzerland, where he died in 1942.</p>
  <p>His output ranges from orchestral and chamber music to large vocal works. Among its principal achievements are the symphonic poem <strong>Das Leben ein Traum</strong>, the opera <strong>Ilsebill</strong> and the dramatic cantata <strong>Der Sonne-Geist</strong>. His two early orchestral pieces presented here reveal contrasting sides of his late-Romantic imagination: an elfin dance and a ceremonial procession.</p>
  <p className="text-sm">Biographical source: <a href="https://www.deutsche-biographie.de/pnd119312247.html" target="_blank" rel="noreferrer">Deutsche Biographie</a>.</p>
 </section>
 <ArchiveAudioPlayer title="Elfenreigen (1892)" src="https://archive.org/download/friedrich-klose-elfenreigen-festzug/Elfenreigenharp.mp3" showBack/>
 <section data-work-about={0} data-work-context-title="Elfenreigen (1892)">
  <ScoreSnippetTrigger src={asset('klose-elfenreigen-score.webp')} alt="Opening page of Friedrich Klose’s Elfenreigen, marked Ruhig bewegt" modalTitle="Elfenreigen — opening score page"/>
  <p><strong>Elfenreigen</strong> (Dance of the Elves) evokes the opening scene of the second part of Goethe’s <em>Faust</em>. Ariel and the elves soothe the troubled Faust and restore him through sleep. Harps, muted strings and light woodwind help establish its delicate atmosphere.</p>
  <p>The work is shaped as a scherzo with a contrasting central section. Its gently moving opening gives way to more animated music; a lilting middle episode offers a calmer contrast before the dance returns. The supplied score identifies the composition year as 1892.</p>
  <p className="text-sm">Context source: Hugh Macdonald’s <a href="https://repertoire-explorer.musikmph.de/wp-content/uploads/vorworte_prefaces/1355.html" target="_blank" rel="noreferrer">Elfenreigen preface</a>. No contemporary review is reproduced here.</p>
 </section>
 <ArchiveAudioPlayer title="Festzug (1892)" src="https://archive.org/download/friedrich-klose-elfenreigen-festzug/Festzug.mp3" showBack/>
 <section data-work-about={1} data-work-context-title="Festzug (1892)">
  <ScoreSnippetTrigger src={asset('klose-festzug-score.webp')} alt="Opening orchestral score page of Friedrich Klose’s Festzug, marked Festlich" modalTitle="Festzug — opening score page"/>
  <p><strong>Festzug</strong> (Festive Procession) belongs to the same early period as <strong>Elfenreigen</strong>. Its ceremonial character offers a contrast to the earlier work’s light, fantastical scene.</p>
  <p>The supplied full score opens with the direction <em>Festlich</em> (festively). It calls for a large orchestra, with expanded woodwind and brass, percussion and harp. The opening combines a steady rhythmic foundation with rising string figures and gradually entering wind instruments.</p>
  <p>The composition is dated 1892 in the Baden-Württemberg biographical account. The supplied printed score carries a 1913 copyright notice; this later publication date explains why 1913 also appears in some work lists.</p>
  <p className="text-sm">Sources: the supplied full score and <a href="https://www.leo-bw.de/en/detail/-/Detail/details/PERSON/kgl_biographien/119312247/biografie" target="_blank" rel="noreferrer">LEO-BW’s Klose biography</a>. No contemporary review is reproduced here.</p>
 </section>
 </article></CompactRecordingPage>;}
