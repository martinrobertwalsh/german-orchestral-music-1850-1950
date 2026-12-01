const CompactSamplePost=React.lazy(()=>import('./CompactSamplePost').then(module=>({default:module.CompactSamplePost})));
import React, { useState, useEffect, useRef } from 'react';
const EdmundKretschmerPost=React.lazy(()=>import('./EdmundKretschmerPost').then(module=>({default:module.EdmundKretschmerPost})));
const IgnazLachnerPost=React.lazy(()=>import('./IgnazLachnerPost').then(module=>({default:module.IgnazLachnerPost})));
const PeterVonLindpaintnerPost=React.lazy(()=>import('./PeterVonLindpaintnerPost').then(module=>({default:module.PeterVonLindpaintnerPost})));
const MaxFiedlerPost=React.lazy(()=>import('./MaxFiedlerPost').then(module=>({default:module.MaxFiedlerPost})));
const HeinrichHofmannPost=React.lazy(()=>import('./HeinrichHofmannPost').then(module=>({default:module.HeinrichHofmannPost})));
const AugustWalterPost=React.lazy(()=>import('./AugustWalterPost').then(module=>({default:module.AugustWalterPost})));
const KarlAdolfLorenzPost=React.lazy(()=>import('./KarlAdolfLorenzPost').then(module=>({default:module.KarlAdolfLorenzPost})));
import { CardsCarousel, CarouselCard } from './CardsCarousel';
import { ArrowLeft } from 'lucide-react';
import { trackPage } from '../lib/analytics';
const ShortSamplePost=React.lazy(()=>import('./ShortSamplePost').then(module=>({default:module.ShortSamplePost})));

export interface ToFollowArticle {
  id: string;
  name: string;
  dates: string;
  image: string;
  quote?: string;
  notableWork: string;
  tags: string[];
}

export const TO_FOLLOW_ARTICLES: ToFollowArticle[] = [
  {
    id: 'ernst-naumann',
    name: 'Ernst Naumann',
    dates: '1832–1910',
    image: `${import.meta.env.BASE_URL}assets/aistudio/naumann-carousel-matched.webp`,
    notableWork: 'Serenate — opening of 1st movement',
    tags: ['Ernst Naumann', 'Serenate', 'Serenade', '']
  },
  {
    id: 'karl-adolf-lorenz',
    name: 'Karl Adolf Lorenz',
    dates: '1837–1923',
    image: `${import.meta.env.BASE_URL}assets/aistudio/karl_adolf_lorenz_carousel.webp`,
    notableWork: 'In der Dämmerung und Frühlingsjubel (1880)',
    tags: [
      'Karl Adolf Lorenz',
      'In der Dämmerung und Frühlingsjubel',
      '',
      'Stettin',
      'Berlin',
      'Tone-Pictures'
    ]
  },
  {
    id: 'august-walter',
    name: 'August Walter',
    dates: '1821–1896',
    image: `${import.meta.env.BASE_URL}assets/aistudio/walter-carousel-matched.webp`,
    notableWork: 'Concert Overture in D major (1861)',
    tags: [
      'August Walter',
      'Concert Overture',
      'Konzert-Ouvertüre',
      '',
      'Stuttgart',
      'Basel',
      'Overture'
    ]
  },
  {
    id: 'heinrich-hofmann',
    name: 'Heinrich Hofmann',
    dates: '1842–1902',
    image: `${import.meta.env.BASE_URL}assets/aistudio/hofmann-carousel-matched.webp`,
    notableWork: 'Im Schlosshof — Suite for Orchestra (1886)',
    tags: [
      'Heinrich Hofmann',
      'Im Schlosshof',
      '',
      'Berlin',
      'Orchestral Suite'
    ]
  },
  {
    id: 'max-fiedler',
    name: 'Max Fiedler',
    dates: '1859–1939',
    image: `${import.meta.env.BASE_URL}assets/aistudio/fiedler-carousel-matched.webp`,
    notableWork: 'Lustspiel-Ouvertüre in E major (1914)',
    tags: [
      'Max Fiedler',
      'Lustspiel-Ouvertüre',
      '',
      'Hamburg',
      'Boston',
      'Essen',
      'Overture'
    ]
  },
  {
    id: 'peter-von-lindpaintner',
    name: 'Peter von Lindpaintner',
    dates: '1791–1856',
    image: `${import.meta.env.BASE_URL}assets/aistudio/lindpaintner-carousel-matched.webp`,
    notableWork: 'Der Vampyr — Overture (1828)',
    tags: [
      'Peter von Lindpaintner',
      'Der Vampyr',
      'Overture',
      'Stuttgart',
      'Munich',
      'German Romantic Opera'
    ]
  },
  {
    id: 'ignaz-lachner',
    name: 'Ignaz Lachner',
    dates: '1807–1895',
    image: `${import.meta.env.BASE_URL}assets/aistudio/ignaz_lachner_portrait.webp`,
    notableWork: 'Lorely (1846)',
    tags: [
      'Ignaz Lachner',
      'Lorely',
      'Loreley',
      'Munich',
      'Vienna',
      'Frankfurt',
      'German Romantic Opera'
    ]
  },
  {
    id: 'edmund-kretschmer',
    name: 'Edmund Kretschmer',
    dates: '1830–1908',
    image: `${import.meta.env.BASE_URL}assets/aistudio/kretschmer-carousel-matched.webp`,
    notableWork: 'Dramatisches Tongedicht in G minor (1882)',
    tags: [
      'Edmund Kretschmer',
      'Dramatisches Tongedicht',
      '',
      'Dresden',
      'Die Folkunger',
      'Die Geisterschlacht',
      'Tone Poem'
    ]
  }
];

export interface ToFollowTabProps {
  initialArticleId?: string | null;
}

export const ToFollowTab: React.FC<ToFollowTabProps> = ({ initialArticleId = null }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialArticleId);
  const lastTrackedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!selectedArticleId) {
      lastTrackedIdRef.current = null;
      return;
    }
    if (lastTrackedIdRef.current === selectedArticleId) return;
    lastTrackedIdRef.current = selectedArticleId;
    const article = TO_FOLLOW_ARTICLES.find((a) => a.id === selectedArticleId);
    const title = article
      ? `${article.name} (${article.dates}) — Forgotten Composers`
      : `${selectedArticleId} — Forgotten Composers`;
    trackPage(`/to-follow/${selectedArticleId}`, title);
  }, [selectedArticleId]);

  // Convert to CarouselCard items
  const toFollowCards: CarouselCard[] = TO_FOLLOW_ARTICLES.map((a) => ({
    ...a,
    category: 'to-follow'
  }));

  const handleBackToCarousel = () => {
    setSelectedArticleId(null);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  const sampleWorks:Record<string,{work:string;workDate:string;videoId:string}> = {"ernst-naumann":{"work":"Serenate","workDate":"1872","videoId":"Lyig6NLQ5ac"},"karl-adolf-lorenz":{"work":"In der Dämmerung und Frühlingsjubel","workDate":"1880","videoId":"ogHPwj-IRGs"},"august-walter":{"work":"Concert Overture in D major","workDate":"1861","videoId":"WsOozUnqm_c"},"heinrich-hofmann":{"work":"Im Schlosshof","workDate":"1886","videoId":"35StVjTqBC0"},"max-fiedler":{"work":"Lustspiel-Ouvertüre in E major","workDate":"1914","videoId":"f6w5ExUrjIE"},"peter-von-lindpaintner":{"work":"Der Vampyr — Overture","workDate":"1828","videoId":"r4b1eub8HNE"},"ignaz-lachner":{"work":"Lorely","workDate":"1846","videoId":"k4-zrecJZeA"},"edmund-kretschmer":{"work":"Dramatisches Tongedicht in G minor","workDate":"1882","videoId":"m1zujQwB02M"}};
  const compactArticle=TO_FOLLOW_ARTICLES.find(article=>article.id===selectedArticleId);
  const compactWork=selectedArticleId?sampleWorks[selectedArticleId]:undefined;
  if(compactArticle&&compactWork)return <CompactSamplePost name={compactArticle.name} dates={compactArticle.dates} {...compactWork} onBack={handleBackToCarousel}/>;
  // Selected Article Views
  if (selectedArticleId === 'ernst-naumann') {
    return <ShortSamplePost id="naumann" name="Ernst Naumann" dates="1832–1910" work="Serenate" videoId="Lyig6NLQ5ac" onBack={handleBackToCarousel} />;
  }
  if (selectedArticleId === 'karl-adolf-lorenz') {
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
        <KarlAdolfLorenzPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'august-walter') {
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
        <AugustWalterPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'heinrich-hofmann') {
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
        <HeinrichHofmannPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'max-fiedler') {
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
        <MaxFiedlerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'peter-von-lindpaintner') {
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
        <PeterVonLindpaintnerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'ignaz-lachner') {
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
        <IgnazLachnerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'edmund-kretschmer') {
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
        <EdmundKretschmerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  return (
    <div className="w-full min-w-0">
      {/* Scrolling Carousel with to-follow cards with centred controls */}
      <CardsCarousel
        cards={toFollowCards}
        centerControls={true}
        onSelectCard={(id) => {
          setSelectedArticleId(id);
          window.scrollTo({ top: 380, behavior: 'smooth' });
        }}
      />
    </div>
  );
};




