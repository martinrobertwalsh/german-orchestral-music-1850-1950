const HugoUlrichPost=React.lazy(()=>import('./HugoUlrichPost').then(module=>({default:module.HugoUlrichPost})));
const JuliusRietzPost=React.lazy(()=>import('./JuliusRietzPost').then(module=>({default:module.JuliusRietzPost})));
const AlexanderRitterPost=React.lazy(()=>import('./AlexanderRitterPost').then(module=>({default:module.AlexanderRitterPost})));
const CarlJosephBrambachPost=React.lazy(()=>import('./CarlJosephBrambachPost').then(module=>({default:module.CarlJosephBrambachPost})));
const AlbertDietrichPost=React.lazy(()=>import('./AlbertDietrichPost').then(module=>({default:module.AlbertDietrichPost})));
const GeorgSchumannPost=React.lazy(()=>import('./GeorgSchumannPost').then(module=>({default:module.GeorgSchumannPost})));
const FranzKesselPost=React.lazy(()=>import('./FranzKesselPost').then(module=>({default:module.FranzKesselPost})));
const HugoKaunPost=React.lazy(()=>import('./HugoKaunPost').then(module=>({default:module.HugoKaunPost})));
const GeorgRaucheneckerPost=React.lazy(()=>import('./GeorgRaucheneckerPost').then(module=>({default:module.GeorgRaucheneckerPost})));
const MaxMeyerOlberslebenPost=React.lazy(()=>import('./MaxMeyerOlberslebenPost').then(module=>({default:module.MaxMeyerOlberslebenPost})));
const RichardWuerstPost=React.lazy(()=>import('./RichardWuerstPost').then(module=>({default:module.RichardWuerstPost})));
const HansVonBulowPost=React.lazy(()=>import('./HansVonBulowPost').then(module=>({default:module.HansVonBulowPost})));
const FriedrichKlosePost=React.lazy(()=>import('./FriedrichKlosePost').then(module=>({default:module.FriedrichKlosePost})));
const FriedrichErnstKochPost=React.lazy(()=>import('./FriedrichErnstKochPost').then(module=>({default:module.FriedrichErnstKochPost})));
import React, { useState, useEffect, useRef } from 'react';
const AlbertBeckerPost=React.lazy(()=>import('./AlbertBeckerPost').then(module=>({default:module.AlbertBeckerPost})));
const BernhardScholzPost=React.lazy(()=>import('./BernhardScholzPost').then(module=>({default:module.BernhardScholzPost})));
const CarlMartinReinthalerPost=React.lazy(()=>import('./CarlMartinReinthalerPost').then(module=>({default:module.CarlMartinReinthalerPost})));
const ErnstRudorffPost=React.lazy(()=>import('./ErnstRudorffPost').then(module=>({default:module.ErnstRudorffPost})));
const HeinrichEsserPost=React.lazy(()=>import('./HeinrichEsserPost').then(module=>({default:module.HeinrichEsserPost})));
const HeinrichReussPost=React.lazy(()=>import('./HeinrichReussPost').then(module=>({default:module.HeinrichReussPost})));
const HubertFerdinandKufferathPost=React.lazy(()=>import('./HubertFerdinandKufferathPost').then(module=>({default:module.HubertFerdinandKufferathPost})));
const JohannJosephAbertPost=React.lazy(()=>import('./JohannJosephAbertPost').then(module=>({default:module.JohannJosephAbertPost})));
const MaxErdmannsdorferPost=React.lazy(()=>import('./MaxErdmannsdorferPost').then(module=>({default:module.MaxErdmannsdorferPost})));
const ReinholdBeckerPost=React.lazy(()=>import('./ReinholdBeckerPost').then(module=>({default:module.ReinholdBeckerPost})));
const WilhelmTaubertPost=React.lazy(()=>import('./WilhelmTaubertPost').then(module=>({default:module.WilhelmTaubertPost})));
import { CardsCarousel, CarouselCard } from './CardsCarousel';
import { ArrowLeft } from 'lucide-react';
import { trackPage } from '../lib/analytics';

export interface ArchiveArticle {
  id: string;
  name: string;
  dates: string;
  image: string;
  quote?: string;
  notableWork: string;
  tags: string[];
}

export const ARCHIVE_ARTICLES: ArchiveArticle[] = [
{id:'hugo-ulrich',name:'Hugo Ulrich',dates:'1827–1872',image:import.meta.env.BASE_URL+'assets/aistudio/hugo-ulrich-cover.webp',quote:'',notableWork:'Symphony No. 1, Op. 6 (1852)',tags:['Hugo Ulrich','Symphony No. 1']},
{id:'julius-rietz',name:'Julius Rietz',dates:'1812–1877',image:import.meta.env.BASE_URL+'assets/aistudio/julius-rietz.webp',quote:'',notableWork:'Symphony No. 3 (1854–1855)',tags:['Julius Rietz','Symphony No. 3']},
{id:'alexander-ritter',name:'Alexander Ritter',dates:'1833–1896',image:import.meta.env.BASE_URL+'assets/aistudio/alexander-ritter.webp',quote:'',notableWork:'Der faule Hans — Overture (1885)',tags:['Alexander Ritter','Der faule Hans']},
{id:'carl-joseph-brambach',name:'Carl Joseph Brambach',dates:'1833–1902',image:import.meta.env.BASE_URL+'assets/aistudio/carl-joseph-brambach.webp',quote:'',notableWork:'Ariadne — Overture',tags:['Brambach','Ariadne']},
{id:'albert-dietrich',name:'Albert Dietrich',dates:'1829–1908',image:import.meta.env.BASE_URL+'assets/aistudio/albert-dietrich.webp',quote:'',notableWork:'Normannenfahrt · Overture, Op. 35 (1882)',tags:['Albert Dietrich','Normannenfahrt']},
{id:'georg-schumann',name:'Georg Schumann',dates:'1866–1952',image:import.meta.env.BASE_URL+'assets/aistudio/georg-schumann.webp',quote:'',notableWork:'Tanz der Nymphen und Satyrn (1888) · Liebesfrühling (1901)',tags:['Georg Schumann']},
 {id:'franz-kessel',name:'Franz Kessel',dates:'1862–1931',image:import.meta.env.BASE_URL+'assets/aistudio/franz-kessel.webp',notableWork:'Kain',tags:['Franz Kessel','Kain','Byron']},
 {id:'hugo-kaun',name:'Hugo Kaun',dates:'1863–1932',image:import.meta.env.BASE_URL+'assets/aistudio/hugo-kaun.webp',notableWork:'Am Rhein (1912)',tags:['Hugo Kaun','Am Rhein (1912)']},
 {id:'georg-rauchenecker',name:'Georg Rauchenecker',dates:'1844–1906',image:import.meta.env.BASE_URL+'assets/aistudio/georg-rauchenecker.webp',notableWork:'Adelheid von Burgund — Prelude to Act I (1886)',tags:['Georg Rauchenecker','Adelheid von Burgund — Prelude to Act I (1886)']},
 {id:'max-meyer-olbersleben',name:'Max Meyer-Olbersleben',dates:'1850–1927',image:import.meta.env.BASE_URL+'assets/aistudio/max-meyer-olbersleben.webp',notableWork:'Fest-Ouverture (published 1888)',tags:['Max Meyer-Olbersleben','Fest-Ouverture','Würzburg']},
 {id:'richard-wuerst',name:'Richard Wüerst',dates:'1824–1881',image:import.meta.env.BASE_URL+'assets/aistudio/richard-wuerst.webp',notableWork:'Ein Märchen (by 1865)',tags:['Richard Wüerst','Ein Märchen','Fantasia']},
 {id:'hans-von-bulow',name:'Hans von Bülow',dates:'1830–1894',image:import.meta.env.BASE_URL+'assets/aistudio/hans-von-bulow.webp',notableWork:'Marche des Impériaux · Ouverture héroïque',tags:['Hans von Bülow','Marche des Impériaux','Julius Caesar']},
  {id:'friedrich-klose',name:'Friedrich Klose',dates:'1862–1942',image:import.meta.env.BASE_URL+'assets/aistudio/friedrich-klose.webp',notableWork:'Elfenreigen (1892) · Festzug (1892)',tags:['Friedrich Klose','Elfenreigen','Festzug','Bruckner']},
  {id:'friedrich-ernst-koch',name:'Friedrich Ernst Koch',dates:'1862–1927',image:import.meta.env.BASE_URL+'assets/aistudio/friedrich_ernst_koch_portrait.webp',notableWork:'Symphony No. 2 (1891)',tags:['Friedrich Ernst Koch','Symphony No. 2']},
  {
    id: 'johann-joseph-abert',
    name: 'Johann Joseph Abert',
    dates: '1832–1915',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_76337eab.webp`,
    notableWork: 'Symphony No. 5 (1869)',
    tags: [
      'Johann Joseph Abert',
      'Stuttgart',
      'Prague Conservatory',
      'Bohemia',
      'King Ludwig II',
      'Hermann Abert',
      'Ekkehard',
      'Symphony No. 5 in C minor'
    ]
  },
  {
    id: 'wilhelm-taubert',
    name: 'Wilhelm Taubert',
    dates: '1811–1891',
    image: `${import.meta.env.BASE_URL}assets/aistudio/PHOTO2_f027aac7.webp`,
    notableWork: 'Symphony No. 4 (1851)',
    tags: [
      'Wilhelm Taubert',
      'Berlin',
      'Royal Opera',
      'Mendelssohn',
      'Prussian Academy of Arts',
      'Macbeth',
      'The Tempest',
      'Symphony No. 4 in B minor'
    ]
  },
  {
    id: 'bernhard-scholz',
    name: 'Bernhard Scholz',
    dates: '1835–1916',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_5de50ddb.webp`,
    notableWork: 'Symphony No. 1 · Symphony No. 2',
    tags: [
      'Bernhard Scholz',
      'Mainz',
      'Frankfurt',
      'Dr Hoch’s Conservatory',
      'Brahms',
      'Clara Schumann',
      'Joseph Joachim',
      'Breslau',
      'Symphony No. 1 in B-flat major',
      'Symphony No. 2 in A minor'
    ]
  },
  {
    id: 'heinrich-esser',
    name: 'Heinrich Esser',
    dates: '1818–1872',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_b9fd6d07.webp`,
    notableWork: 'Symphony (c. 1869–70)',
    tags: [
      'Heinrich Esser',
      'Mannheim',
      'Vienna',
      'Vienna Court Opera',
      'Wagner',
      'Lohengrin',
      'Franz Lachner',
      'Salzburg',
      'Symphony in B minor'
    ]
  },
  {
    id: 'hubert-ferdinand-kufferath',
    name: 'Hubert Kufferath',
    dates: '1818–1896',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_b56f1f69.webp`,
    notableWork: 'Symphony (1849)',
    tags: [
      'Hubert Kufferath',
      'Mülheim an der Ruhr',
      'Brussels',
      'Mendelssohn',
      'Leipzig',
      'Robert Schumann',
      'Clara Schumann',
      'Symphony in C major'
    ]
  },
  {
    id: 'albert-becker',
    name: 'Albert Becker',
    dates: '1834–1899',
    image: `${import.meta.env.BASE_URL}assets/aistudio/Photo1_3968634b.webp`,
    notableWork: 'Symphony (1858)',
    tags: [
      'Albert Becker',
      'Quedlinburg',
      'Berlin',
      'Jean Sibelius',
      'Great Mass in B-flat minor',
      'Scharwenka Conservatory',
      'Symphony in G minor'
    ]
  },
  {
    id: 'reinhold-becker',
    name: 'Reinhold Becker',
    dates: '1842–1924',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_8fe87a9e.webp`,
    notableWork: 'Symphony (1907)',
    tags: [
      'Reinhold Becker',
      'Dresden',
      'Adorf',
      'Saxony',
      'Frauenlob',
      'Ratbold',
      'Prinz Friedrich von Homburg',
      'Symphony in C major'
    ]
  },
  {
    id: 'ernst-rudorff',
    name: 'Ernst Rudorff',
    dates: '1840–1916',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo3_616da151.webp`,
    notableWork: 'Symphony No. 1 (1879)',
    tags: [
      'Ernst Rudorff',
      'Berlin',
      'Leipzig Conservatory',
      'Clara Schumann',
      'Woldemar Bargiel',
      'Joseph Joachim',
      'Niels Gade',
      'Symphony No. 1 in B-flat major'
    ]
  },
  {
    id: 'max-erdmannsdorfer',
    name: 'Max Erdmannsdörfer',
    dates: '1848–1905',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_7d1e637d.webp`,
    notableWork: 'Prinzessin Ilse — Overture',
    tags: [
      'Max Erdmannsdörfer',
      'Nuremberg',
      'Sondershausen',
      'Moscow',
      'Tchaikovsky',
      'Liszt',
      'Wagner',
      'Bremen',
      'Munich',
      'Prinzessin Ilse'
    ]
  },
  {
    id: 'heinrich-reuss',
    name: 'Heinrich Reuss',
    dates: '1855–1910',
    image: `${import.meta.env.BASE_URL}assets/aistudio/heinrich_reuss_portrait_restored.webp`,
    notableWork: 'Symphony No. 1 (1892)',
    tags: [
      'Heinrich Reuss',
      'Prince Reuss of Köstritz',
      'Heinrich XXIV',
      'Köstritz',
      'Ernstbrunn',
      'Heinrich von Herzogenberg',
      'Johannes Brahms',
      'Joseph Joachim',
      'Leipzig'
    ]
  },
  {
    id: 'carl-martin-reinthaler',
    name: 'Carl Martin Reinthaler',
    dates: '1822–1896',
    image: `${import.meta.env.BASE_URL}assets/aistudio/carl_martin_reinthaler_portrait_v2.webp`,
    notableWork: 'Symphony (1863)',
    tags: [
      'Carl Martin Reinthaler',
      'Bremen',
      'Erfurt',
      'Johannes Brahms',
      'A German Requiem',
      'Clara Schumann',
      'Joseph Joachim',
      'Symphony in D major'
    ]
  }
];

export interface ArchiveTabProps {
  initialArticleId?: string | null;
}

export const ArchiveTab: React.FC<ArchiveTabProps> = ({ initialArticleId = null }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialArticleId);
  const lastTrackedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!selectedArticleId) {
      lastTrackedIdRef.current = null;
      return;
    }
    if (lastTrackedIdRef.current === selectedArticleId) return;
    lastTrackedIdRef.current = selectedArticleId;
    const article = ARCHIVE_ARTICLES.find((a) => a.id === selectedArticleId);
    const title = article
      ? `${article.name} (${article.dates}) — Forgotten Composers`
      : `${selectedArticleId} — Forgotten Composers`;
    trackPage(`/archive/${selectedArticleId}`, title);
  }, [selectedArticleId]);

  // Convert to CarouselCard items
  const archiveCards: CarouselCard[] = ARCHIVE_ARTICLES.map((a) => ({
    ...a,
    category: 'archive'
  }));

  const handleBackToCarousel = () => {
    setSelectedArticleId(null);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  if(selectedArticleId==='hugo-ulrich')return <HugoUlrichPost/>;
  if(selectedArticleId==='julius-rietz')return <JuliusRietzPost/>;
  if(selectedArticleId==='alexander-ritter')return <AlexanderRitterPost/>;
  if(selectedArticleId==='carl-joseph-brambach')return <CarlJosephBrambachPost/>;
  if(selectedArticleId==='albert-dietrich')return <AlbertDietrichPost/>;
  if(selectedArticleId==='georg-schumann')return <GeorgSchumannPost/>;
  if(selectedArticleId==='georg-rauchenecker')return <GeorgRaucheneckerPost/>;
  if(selectedArticleId==='franz-kessel')return <FranzKesselPost/>;
  if(selectedArticleId==='hugo-kaun')return <HugoKaunPost/>;
  if(selectedArticleId==='max-meyer-olbersleben')return <MaxMeyerOlberslebenPost/>;
  if(selectedArticleId==='richard-wuerst')return <RichardWuerstPost/>;
  if(selectedArticleId==='hans-von-bulow')return <HansVonBulowPost/>;
  if(selectedArticleId==='friedrich-klose') return <FriedrichKlosePost/>;
  if(selectedArticleId==='friedrich-ernst-koch') return <FriedrichErnstKochPost onBack={handleBackToCarousel}/>;
  // Selected Article Views
  if (selectedArticleId === 'johann-joseph-abert') {
    return (
      <div className="space-y-4">
        
        <JohannJosephAbertPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'wilhelm-taubert') {
    return (
      <div className="space-y-4">
        
        <WilhelmTaubertPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'bernhard-scholz') {
    return (
      <div className="space-y-4">
        
        <BernhardScholzPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'heinrich-esser') {
    return (
      <div className="space-y-4">
        
        <HeinrichEsserPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'hubert-ferdinand-kufferath') {
    return (
      <div className="space-y-4">
        
        <HubertFerdinandKufferathPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'albert-becker') {
    return (
      <div className="space-y-4">
        
        <AlbertBeckerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'reinhold-becker') {
    return (
      <div className="space-y-4">
        
        <ReinholdBeckerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'ernst-rudorff') {
    return (
      <div className="space-y-4">
        
        <ErnstRudorffPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'max-erdmannsdorfer') {
    return (
      <div className="space-y-4">
        
        <MaxErdmannsdorferPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'heinrich-reuss') {
    return (
      <div className="space-y-4">
        
        <HeinrichReussPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'carl-martin-reinthaler') {
    return (
      <div className="space-y-4">
        
        <CarlMartinReinthalerPost onBack={handleBackToCarousel} />
      </div>
    );
  }


  return (
    <div className="w-full min-w-0">
      {/* Scrolling Carousel with archive cards */}
      <CardsCarousel
        cards={archiveCards}
        centerControls={true}
        showAlphaIndex={true}
        alphaIndexTitle="Full Works Composers (A–Z)"
        onSelectCard={(id) => {
          setSelectedArticleId(id);
          window.scrollTo({ top: 380, behavior: 'smooth' });
        }}
      />
    </div>
  );
};
