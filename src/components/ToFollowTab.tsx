import {ArchiveSamplePost} from './ArchiveSamplePost';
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
 {id:'heinrich-zollner',name:'Heinrich Zöllner',dates:'1854–1941',image:import.meta.env.BASE_URL+'assets/zollner-portrait.webp',notableWork:'Faust (1887)',tags:['Heinrich Zöllner','Faust']},
 {id:'joseph-hartmann-stuntz',name:'Joseph Hartmann Stuntz',dates:'1793–1859',image:import.meta.env.BASE_URL+'assets/stuntz-portrait.webp',notableWork:'Frühlingseinzug (1856)',tags:['Joseph Hartmann Stuntz','Frühlingseinzug']},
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

  const sampleWorks:Record<string,{work:string;workDate:string;videoId?:string;movements?:readonly string[]}> = {"heinrich-zollner":{"work":"Faust","workDate":"1887"},"joseph-hartmann-stuntz":{"work":"Frühlingseinzug","workDate":"1856","videoId":"SUy6EWD5O2U"},"ernst-naumann":{"work":"Serenate","workDate":"1872","videoId":"Lyig6NLQ5ac","movements":["Allegro con brio","Romanze: Andante con moto","Menuetto e Trio","Finale: Allegro vivace, ma non troppo"]},"karl-adolf-lorenz":{"work":"In der Dämmerung und Frühlingsjubel","workDate":"1880","videoId":"ogHPwj-IRGs","movements":["In der Dämmerung","Frühlingsjubel"]},"august-walter":{"work":"Concert Overture in D major","workDate":"1861","videoId":"WsOozUnqm_c"},"heinrich-hofmann":{"work":"Im Schlosshof","workDate":"1886","videoId":"35StVjTqBC0","movements":["Thürmerlied – Ankunft der fremden Ritter: Andante","Traum unter der Linde: Andante con moto","Spielmann (Intermezzo): Allegro non troppo","Liebesscene: Andante","Beim Turnier: Allegro moderato, maestoso"]},"max-fiedler":{"work":"Lustspiel-Ouvertüre in E major","workDate":"1914","videoId":"f6w5ExUrjIE"},"peter-von-lindpaintner":{"work":"Der Vampyr — Overture","workDate":"1828","videoId":"r4b1eub8HNE"},"ignaz-lachner":{"work":"Lorely","workDate":"1846","videoId":"k4-zrecJZeA"},"edmund-kretschmer":{"work":"Dramatisches Tongedicht in G minor","workDate":"1882","videoId":"m1zujQwB02M"}};
  const compactArticle=TO_FOLLOW_ARTICLES.find(article=>article.id===selectedArticleId);
  const compactWork=selectedArticleId?sampleWorks[selectedArticleId]:undefined;
  const archiveSamples:Record<string,string>={
    'heinrich-zollner':'https://archive.org/download/zollner-faust-sample/Zollner%20Faust%20sample.mp3',
    'joseph-hartmann-stuntz':'https://archive.org/download/stuntz-fruhlingseinzug-sample/Stuntz%20Fruhlingseinzug%20sample.mp3',
    'ernst-naumann':'https://archive.org/download/naumann-serenate-sample/Naumann%20Serenate%20sample.mp3',
    'karl-adolf-lorenz':'https://archive.org/download/lorenz-in-der-dammerung-und-fruhlingsjubel-sample/Lorenz%20In%20der%20D%C3%A4mmerung%20und%20Fr%C3%BChlingsjubel%20sample.mp3',
    'august-walter':'https://archive.org/download/walter-concert-overture-sample/Walter%20Concert%20Overture%20sample.mp3',
    'heinrich-hofmann':'https://archive.org/download/hofmann-im-schlosshof-sample/Hofmann%20Im%20Schlosshof%20sample.mp3',
    'max-fiedler':'https://archive.org/download/fiedler-lustspiel-overture-sample/Fiedler%20Lustspiel%20Overture%20sample.mp3',
    'peter-von-lindpaintner':'https://archive.org/download/lindpaintner-der-vampyr-overture-sample/Lindpaintner%20Der%20Vampyr%20Overture%20sample.mp3',
    'ignaz-lachner':'https://archive.org/download/lachner-lorely-sample/Lachner%20Lorely%20sample.mp3',
    'edmund-kretschmer':'https://archive.org/download/kretschmer-dramatisches-tongedicht-sample/Kretschmer%20Dramatisches%20Tongedicht%20sample.mp3',
  };
  const biography=selectedArticleId==='heinrich-zollner'?<>
    <p>Heinrich Zöllner (1854–1941) was a German composer and conductor, born in Leipzig. His father, Carl Friedrich Zöllner, was known for his choral music. Heinrich initially studied law before entering the Leipzig Conservatory. In 1878 he became university music director in Dorpat, now Tartu, and in 1885 he moved to Cologne to teach at the conservatory and direct the city’s male-voice choir.</p>
    <p>In 1890 Zöllner took charge of the Deutscher Liederkranz in New York. He returned to Leipzig as university music director in 1898 and later served as Kapellmeister at the Flemish Opera in Antwerp from 1907 to 1914. He died in Freiburg im Breisgau in 1941.</p>
    <p>Zöllner wrote extensively for choirs, but his output also included orchestral works and operas. Among his stage works were <em>Frithjof</em> and <em>Faust</em>, the latter first performed in Munich in 1887.</p>
  </>:undefined;
  if(compactArticle&&compactWork&&selectedArticleId&&archiveSamples[selectedArticleId])return <ArchiveSamplePost name={compactArticle.name} dates={compactArticle.dates} work={compactWork.work} workDate={compactWork.workDate} audioSrc={archiveSamples[selectedArticleId]} biography={biography} workFirst={selectedArticleId==='karl-adolf-lorenz'} movements={compactWork.movements} workId={selectedArticleId} onBack={handleBackToCarousel}/>;
  if(compactArticle&&compactWork?.videoId)return <CompactSamplePost name={compactArticle.name} dates={compactArticle.dates} work={compactWork.work} workDate={compactWork.workDate} videoId={compactWork.videoId} movements={compactWork.movements} workId={selectedArticleId??undefined} onBack={handleBackToCarousel}/>;
  // Selected Article Views
  if (selectedArticleId === 'ernst-naumann') {
    return <ShortSamplePost id="naumann" name="Ernst Naumann" dates="1832–1910" work="Serenate" videoId="Lyig6NLQ5ac" onBack={handleBackToCarousel} />;
  }
  if (selectedArticleId === 'karl-adolf-lorenz') {
    return (
      <div className="space-y-4">
        
        <KarlAdolfLorenzPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'august-walter') {
    return (
      <div className="space-y-4">
        
        <AugustWalterPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'heinrich-hofmann') {
    return (
      <div className="space-y-4">
        
        <HeinrichHofmannPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'max-fiedler') {
    return (
      <div className="space-y-4">
        
        <MaxFiedlerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'peter-von-lindpaintner') {
    return (
      <div className="space-y-4">
        
        <PeterVonLindpaintnerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'ignaz-lachner') {
    return (
      <div className="space-y-4">
        
        <IgnazLachnerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'edmund-kretschmer') {
    return (
      <div className="space-y-4">
        
        <EdmundKretschmerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  return (
    <div className="w-full min-w-0">
      {/* Scrolling Carousel with to-follow cards with centred controls */}
      <CardsCarousel alphaIndexTitle="Sample Composers (A–Z)" showAlphaIndex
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




