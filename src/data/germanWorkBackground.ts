export interface WorkSource {
  label: string;
  href: string;
}

export interface GermanWorkBackground {
  background: string;
  listening?: string;
  reception?: { heading?: string; text: string };
  sources: readonly WorkSource[];
}

export const germanWorkBackground: Record<string, GermanWorkBackground> = {
  'friedrich-ernst-koch': {
    background: 'Bote & Bock issued the G-major symphony in Berlin in 1891. The score dedicates it to Hans von Bülow. Koch asks for a piccolo, four horns, three trumpets and three trombones alongside the woodwinds, strings and timpani.',
    listening: 'The German tempo headings are expressive directions. The second movement asks for calm, measured playing, then moves into a much livelier episode before gradually slowing back to its opening pace. The third calls for a rougher, quicker character, with a more restrained middle passage.',
    sources: [{label:'First edition and dedication',href:'https://catalog.freelibrary.org/Record/759990'},{label:'Orchestral score',href:'https://imslp.org/wiki/Symphony_No.2,_Op.10_(Koch,_Friedrich_Ernst)'}],
  },
  'johann-joseph-abert': {
    background: 'Abert wrote the Fifth Symphony in 1869, during his years at the Stuttgart court theatre, and dedicated it to King Ludwig II of Bavaria. Abert conducted its first performance on 22 February 1870 and took it to the Leipzig Gewandhaus on 9 November that year.',
    listening: 'The slow introduction gives way to a faster first movement. After the Scherzo, the Adagio has a movement to itself. Compare that sustained slow movement with the shorter slow introduction, and listen for the broader, more ceremonial pace marked at the opening of the finale.',
    reception:{heading:'Early reception',text:'In his 1916 biography, Hermann Abert remembered that the symphony travelled widely through German concert halls. He also associated its sombre character with the death of the composer’s young son Wilhelm late in 1869, while the work was taking shape.'},
    sources: [{label:'Hermann Abert’s biography, p. 90',href:'https://s9.imslp.org/files/imglnks/usimg/7/7a/IMSLP393087-PMLP636154-Johann_Joseph_Abert_1832_1915.pdf'},{label:'First-edition score',href:'https://imslp.org/wiki/Symphony_No.5_(Abert,_Johann_Joseph)'}],
  },
  'wilhelm-taubert': {
    background: 'Bote & Bock published the Fourth Symphony in 1851. It was heard at the Leipzig Gewandhaus that February, during Taubert’s years as a court conductor in Berlin.',
    listening: 'Listen for the way the slow movement gathers intensity towards its close, and for the flute and cello in the third movement. Those passages stood out to the reviewer quoted below. In this realisation the third movement starts at 14:43 and the finale at 20:07.',
    sources: [{label:'First-edition score and publication record',href:'https://imslp.org/wiki/Symphony_No.4,_Op.80_(Taubert,_Wilhelm)'}],
  },
  'heinrich-esser': {
    background: 'Schott published the B-minor Symphony around 1870, near the end of Esser’s long association with the Vienna Court Opera. The printed score gives the Adagio and Scherzo separate movements and explicitly marks the finale Allegro animato.',
    listening: 'At the opening, flourishes in the upper woodwinds interrupt the slow pulse. In the Adagio, notice how the activity begins low in the orchestra before the upper instruments join. The Scherzo starts with a clipped figure in the winds. Compare its restrained Allegro marking with the more animated direction that opens the finale.',
    sources: [{label:'Library of Congress score catalogue',href:'https://upload.wikimedia.org/wikipedia/commons/1/16/Orchestral_music_%28Class_M1000-1268%29_catalogue._Scores_%28IA_orchestralmusi00libr%29.pdf#page=122'}],
  },
  'hubert-ferdinand-kufferath': {
    background: 'Kufferath conducted his C-major Symphony in Cologne on 22 December 1847, according to the Gürzenich concert history. Simrock published it in Bonn in 1849 with a dedication to King Leopold I of Belgium.',
    listening: 'The first and second movements both begin at a moderate pace, but the score asks for continuing motion in the Andante. Compare the rhythm of the Scherzo with the quicker finale. The four horns and three trombones give the large orchestral passages a markedly different weight from the lighter writing.',
    sources: [{label:'First edition and dedication',href:'https://imslp.org/wiki/Symphony,_Op.15_(Kufferath,_Hubert_Ferdinand)'},{label:'Gürzenich concert history',href:'https://karlheinzweber.de/resources/Gu%CC%88rzenich_Band_II_17-8-09_GM_leicht.pdf#page=121'}],
  },
  'albert-becker': {
    background: 'Becker’s manuscript dates from 1858. Entered anonymously under the motto Trotz allem Freundeswort, the symphony took second prize in the Vienna Gesellschaft der Musikfreunde competition. It was performed on 22 February 1863 alongside the winning work, Joachim Raff’s First Symphony.',
    reception:{heading:'Competition and contemporary reception',text:'Robert Volkmann’s report to the competition committee singled out the seriousness of the opening movement and heard a modern spirit in the symphony. Alan Krueck’s study also records that Eduard Hanslick preferred Becker’s work to Raff’s when he reviewed the Vienna concert.'},
    listening: 'The manuscript begins with a Grave introduction. The Adagio opens with a woodwind line over quiet strings, while the Presto starts sparely and builds its texture by adding instruments. Listen for the change in weight when the orchestra comes together.',
    sources: [{label:'Volkmann’s assessment and the Vienna concert',href:'https://raff.org/support/download/krueck/krueck_identity_crisis.pdf#page=4'},{label:'Manuscript and work catalogue',href:'https://imslp.org/wiki/List_of_works_by_Albert_Becker'}],
  },
  'reinhold-becker': {
    background: 'F. E. C. Leuckart published this C-major Symphony in 1907. The score calls for piccolo, cor anglais, bass clarinet and harp, giving Becker colours outside the conventional pairs of woodwind.',
    listening: 'The slow opening and subsequent Allegro belong to the same movement. Becker calls the third movement a Scherzo-Idyll, a useful clue to its character. The finale begins at a moderate pace. Listen for the balance of the quieter woodwind colours against the full orchestra.',
    sources: [{label:'1907 publication notice',href:'https://s9.imslp.org/files/imglnks/usimg/c/cf/IMSLP102282-PMLP209368-Verzeichnis_der_im_Jahre_1907_erschienenen_Musikalien_nypl.pdf#page=91'}],
  },
  'ernst-rudorff': {
    background: 'Rudorff finished his First Symphony at Lauenstein on 22 September 1879. Joseph Joachim conducted its premiere at Berlin’s Sing-Akademie on 15 December 1881. Heinrich Barth played Brahms’s First Piano Concerto on the same programme. The Berlin Philharmonic took up Rudorff’s work in 1886, and Rudorff conducted its finale in Lisbon the following year.',
    listening: 'Listen for the short opening idea returning across the work. The finale has a theme and seven variations, building to a fugato. The fourth variation alternates bars of two and three beats irregularly, so listen for the way the pulse keeps shifting under the melody.',
    reception:{text:'Albert Werkenthin, writing in Der Klavierlehrer in January 1882, admired the finale’s theme and the clarity with which Rudorff developed it. He reported an animated reception from the audience. The anonymous critic in Signale für die Musikalische Welt found the outer movements strained and preferred the two middle movements.'},
    sources: [{label:'Score preface and both 1882 reviews',href:'https://repertoire-explorer.musikmph.de/prefaces/4963.html'}],
  },
  'max-erdmannsdorfer': {
    background: 'Prinzessin Ilse belongs to Erdmannsdörfer’s setting of a Harz forest legend. Robert Seitz published the overture separately in 1872. In New York, Carl Bergmann conducted it at the Academy of Music on 16 November that year, on the same programme as Anton Rubinstein’s Fourth Piano Concerto.',
    reception:{text:'The New-York Daily Tribune, reporting on the rehearsal on 2 November 1872, thought the tuneful themes would appeal to the public. It also drew attention to its modern treatment. After the public concert, the New-York Times of 18 November was less impressed, dismissing the overture as pretentious and tiresome programme music.'},
    listening: 'A solo flute enters quietly after the opening rests. Listen for the contrast between that restrained Andante and the fast second part.',
    sources: [{label:'1872 rehearsal and Tribune review',href:'https://www.musicingotham.org/event/216956'},{label:'16 November concert programme',href:'https://www.themorgan.org/music-manuscripts-and-printed-music/231916'},{label:'New-York Times concert review',href:'https://www.musicingotham.org/event/221829'},{label:'Published overture',href:'https://imslp.org/wiki/Prinzessin_Ilse_(Erdmannsd%C3%B6rfer,_Max)'}],
  },
  'heinrich-reuss': {
    background: 'Bartholf Senff published the C-minor First Symphony in Leipzig in 1892. It is the first of six symphonies and uses three movements, with no separately titled scherzo.',
    listening: 'The opening repeatedly moves between the sustained introduction and the quicker Allegro, whose first entrance doubles the pace. Those returns make the contrast part of the movement’s design. The Andante is followed directly in the plan of the work by the fast closing movement.',
    sources: [{label:'First-edition score',href:'https://imslp.org/wiki/Symphony_No.1,_Op.10_(Reuss,_Heinrich)'}],
  },
  'carl-martin-reinthaler': {
    background: 'Breitkopf & Härtel published the D-major Symphony in 1863. Reinthaler dedicated it to the Musical Society of Cologne. The orchestral score identifies the opening as Andante sostenuto before the first movement quickens.',
    listening: 'Compare the first movement’s slow introduction with the restrained, stately opening of the finale. Both frame quicker music. The second movement begins at 12:34 in this realisation, the Scherzo at 21:05, and the finale at 28:32.',
    sources: [{label:'First-edition score',href:'https://imslp.org/wiki/Symphony_in_D_major,_Op.12_(Reinthaler,_Carl_Martin)'}],
  },
  'joseph-hartmann-stuntz': {
    background: 'Frühlingseinzug means “The Arrival of Spring”. Stuntz was still serving as Munich’s court Kapellmeister in 1856, the date associated with the work. The published score identifies it as a concert overture for orchestra.',
    listening: 'The sample presents the opening. Listen for how changes of orchestral weight shape the beginning and give the music its forward motion.',
    sources: [{label:'Work catalogue',href:'https://imslp.org/wiki/Category:Stuntz,_Joseph_Hartmann'},{label:'Munich court theatre records',href:'https://spielplanprojekt.de/person/P2000/'}],
  },
  'ernst-naumann': {
    background: 'Simrock issued the Serenate in 1872. The published parts call for nine individual players: flute, oboe, bassoon, horn, two violins, viola, cello and double bass. Naumann dedicated it to Carl Gille.',
    listening: 'The sample is from the opening movement. Listen for how the four wind instruments can stand apart from the five strings, or join them as another layer of the same texture. The later Romanze and Menuetto bring different kinds of contrast to the complete work.',
    sources: [{label:'Printed parts and dedication',href:'https://imslp.org/wiki/Serenate,_Op.10_(Naumann,_Ernst)'}],
  },
  'karl-adolf-lorenz': {
    background: 'The printed score groups In der Dämmerung and Frühlingsjubel as two orchestral tone pictures. The first, “At Dusk”, is in E major. “Spring Rejoicing”, the second, is in C major. Lorenz also arranged the first picture for a small ensemble with harmonium or piano.',
    listening: 'The contrast between the two titles is part of the design. The first evokes fading light and the second celebrates spring. The recording offered here is an excerpt.',
    sources: [{label:'Digitised orchestral score',href:'https://zbc.ksiaznica.szczecin.pl/publication/20186'},{label:'Publisher’s catalogue of Lorenz’s works',href:'https://s9.imslp.org/files/imglnks/usimg/a/ad/IMSLP502534-PMLP814189-KALorenz_8_Nachspiele_f%C3%BCr_Orgel_zum_Gebrauch_beim_Gottesdienst%2C_Op.55.pdf#page=1'}],
  },
  'august-walter': {
    background: 'Walter’s D-major Concert Overture appeared in 1861 through Hunold in Basel, with Hofmeister in Leipzig. It belongs to the relatively small body of orchestral work by the Stuttgart-born musician who made his career in Basel.',
    listening: 'The overture opens Andante sostenuto before moving into a quicker Allegro vivace. The sample begins with the slow introduction.',
    sources: [{label:'Publication record',href:'https://imslp.org/wiki/List_of_works_by_August_Walter'},{label:'Swiss Orchestra composer profile',href:'https://www.swissorchestra.ch/en/komponist-innen/august-walter'}],
  },
  'heinrich-hofmann': {
    background: 'Breitkopf & Härtel issued Im Schlosshof in Leipzig in 1886. Five pictures trace an imagined visit to a castle, from a watchman’s song and the arrival of visiting knights to a tournament. Between those scenes are a dream beneath a linden tree, a minstrel’s intermezzo and a love scene.',
    listening: 'The first scene sets the watchman’s Andante against the quicker arrival of the knights. The sample offers a glimpse of that opening scene.',
    sources: [{label:'First-edition orchestral score',href:'https://imslp.org/wiki/Im_Schlosshof,_Op.78_(Hofmann,_Heinrich)'}],
  },
  'max-fiedler': {
    background: 'Ries & Erler published Fiedler’s Comedy Overture in 1914. The score names the Berlin Philharmonic in its dedication. The Fleisher Collection records a performance in Essen in 1915 conducted by Fiedler himself.',
    reception:{heading:'Performance history',text:'The piece remained in circulation after the Essen performance. A Königsberg radio programme from August 1938 lists Fiedler’s overture by name.'},
    sources: [{label:'First-edition score',href:'https://urresearch.rochester.edu/institutionalPublicationPublicView.action?institutionalItemVersionId=12031'},{label:'Fleisher performance record',href:'https://s9.imslp.org/files/imglnks/usimg/f/f9/IMSLP887343-PMLP1396559-fleisher1933.pdf#page=87'},{label:'1938 broadcast listing',href:'https://dlibra.bibliotekaelblaska.pl/Content/49287/PDF/012398-1938-33_300.pdf#page=17'}],
  },
  'peter-von-lindpaintner': {
    background: 'This overture introduces Lindpaintner’s Der Vampyr, one of two German operas with that title to reach the stage in 1828. The introduction circulated separately. The British Library preserves an 1829 copy by William Goodwin in the Philharmonic Society’s collection.',
    reception:{text:'The Allgemeine musikalische Zeitung reported that the new Vampyr overture drew vigorous applause at a Leipzig benefit concert in December 1828. At the same concert, Beethoven’s King Stephen overture had met with silence.'},
    sources: [{label:'Opera and overture score',href:'https://imslp.org/wiki/Der_Vampyr_(Lindpaintner,_Peter_Joseph_von)'},{label:'1828 Leipzig report in translation',href:'https://www.bu.edu/beethovencenter/files/2020/08/crit_recep_beethoven_op112_to_122_aug11-1.pdf#page=50'},{label:'British Library manuscript record',href:'https://searcharchives.bl.uk/catalog/040-001948009'}],
  },
  'ignaz-lachner': {
    background: 'Lachner’s four-act Loreley was performed at the Munich Court Theatre in 1846. The title refers to the legendary figure associated with the Rhine. The overture later appeared as a separate score, allowing it to be played independently of the opera.',
    listening: 'Lachner begins with an Andante maestoso. The flutes, oboes and clarinets give the opening weight with emphatic chords, then turn to fast, sweeping notes. The contrast is audible right away in the sample.',
    sources: [{label:'Overture and Munich performance record',href:'https://imslp.org/wiki/Loreley_(Lachner,_Ignaz)'}],
  },
  'edmund-kretschmer': {
    background: 'Kistner published the Dramatisches Tongedicht in Leipzig in 1882. The German title means “Dramatic Tone Poem”. The first edition describes it as music for large orchestra.',
    listening: 'The opening is marked Bewegt und energisch, or “with motion and energy”. Listen for the emphatic orchestral gestures and the quick runs that answer them.',
    sources: [{label:'First-edition score, Sibley Music Library',href:'https://urresearch.rochester.edu/institutionalPublicationPublicView.action?institutionalItemId=12599'},{label:'Publisher’s orchestral catalogue',href:'https://www.kistner-siegel.de/downloads/Mietmaterialkatalog.pdf#page=30'}],
  },
  'heinrich-zollner': {
    background: 'Zöllner’s Faust is a music drama based on Part I of Goethe’s play. Hermann Levi conducted the Munich premiere in 1887 after Richard Strauss helped bring the work to the court opera. Zöllner set Goethe’s words directly, an unusual approach to adapting a play for opera at the time.',
    listening: 'This recording is an orchestral sample from the stage work. It offers a chance to hear how Zöllner establishes the drama through the orchestra.',
    reception:{heading:'Early reception',text:'Alfred von Mensi reported a successful Munich premiere in the Neue Freie Presse of 26 October 1887. As summarised in the Goethe-Jahrbuch, he described a prologue and four acts, with the last two devoted to Gretchen. The adaptation left out several scenes from the play, including the Walpurgis Night.'},
    sources: [{label:'Goethe-Jahrbuch summary of the 1887 review, p. 319',href:'https://www.e-rara.ch/download/pdf/31906523.pdf#page=96'},{label:'Berlin State Library account of the premiere',href:'https://staatsbibliothek-berlin.de/fileadmin/user_upload/zentrale_Seiten/ueber_uns/Publikationen/Bibliotheksmagazin/Bibliotheksmagazin_2022_1.pdf#page=37'},{label:'Published score',href:'https://imslp.org/wiki/Faust,_Op.40_(Z%C3%B6llner,_Heinrich)'}],
  },
};
