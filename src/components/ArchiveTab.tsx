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
  {id:'friedrich-ernst-koch',name:'Friedrich Ernst Koch',dates:'1862–1927',image:import.meta.env.BASE_URL+'assets/aistudio/friedrich_ernst_koch_portrait.webp',notableWork:'Symphony No. 2 in G major (1891)',tags:['Friedrich Ernst Koch','Symphony No. 2']},
  {
    id: 'johann-joseph-abert',
    name: 'Johann Joseph Abert',
    dates: '1832–1915',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_76337eab.webp`,
    notableWork: 'Symphony No. 5 in C minor (1869)',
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
    notableWork: 'Symphony No. 4 in B minor (1851)',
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
    notableWork: 'Symphonies No. 1 in B-flat major & No. 2 in A minor',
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
    notableWork: 'Symphony in B minor (c. 1869–70)',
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
    notableWork: 'Symphony in C major (1849)',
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
    notableWork: 'Symphony in G minor (1858)',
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
    notableWork: 'Symphony in C major (1907)',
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
    notableWork: 'Symphony No. 1 in B-flat major (1879)',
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
    notableWork: 'Symphony No. 1 in C minor (1892)',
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
    notableWork: 'Symphony in D major (1863)',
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

  if(selectedArticleId==='friedrich-ernst-koch') return <FriedrichErnstKochPost onBack={handleBackToCarousel}/>;
  // Selected Article Views
  if (selectedArticleId === 'johann-joseph-abert') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <JohannJosephAbertPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'wilhelm-taubert') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <WilhelmTaubertPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'bernhard-scholz') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <BernhardScholzPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'heinrich-esser') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <HeinrichEsserPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'hubert-ferdinand-kufferath') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <HubertFerdinandKufferathPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'albert-becker') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <AlbertBeckerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'reinhold-becker') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <ReinholdBeckerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'ernst-rudorff') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <ErnstRudorffPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'max-erdmannsdorfer') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <MaxErdmannsdorferPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'heinrich-reuss') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <HeinrichReussPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'carl-martin-reinthaler') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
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
        alphaIndexTitle="Archive Composers (A–Z)"
        onSelectCard={(id) => {
          setSelectedArticleId(id);
          window.scrollTo({ top: 380, behavior: 'smooth' });
        }}
      />
    </div>
  );
};
