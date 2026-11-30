import React, { useState, useEffect, useRef } from 'react';
import { HeroSection } from './components/HeroSection';
import { HomeColumns } from './components/HomeColumns';
import { FriedrichErnstKochPost } from './components/FriedrichErnstKochPost';
import { WelcomeModal } from './components/WelcomeModal';
import { ArchiveTab } from './components/ArchiveTab';
import { ToFollowTab } from './components/ToFollowTab';
import { trackPage } from './lib/analytics';
import { Mail, Send, CheckCircle2, Library, Music, FolderArchive } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'welcome' | 'to-follow' | 'archive' | 'contact'>('home');
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState<boolean>(false);
  const [showArrivalPopup, setShowArrivalPopup] = useState<boolean>(true);
  const [isArrivalFading, setIsArrivalFading] = useState<boolean>(false);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('Score Request');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [previousTab, setPreviousTab] = useState<'home' | 'to-follow' | 'archive'>('home');
  const [toFollowKey, setToFollowKey] = useState<number>(0);
  const [archiveKey, setArchiveKey] = useState<number>(0);
  const [isFeaturedOpen, setIsFeaturedOpen] = useState<boolean>(false);
  const lastTrackedTabRef = useRef<string>('');
  const wasWelcomeOpenRef = useRef<boolean>(false);

  const handleTabChange = (tab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact') => {
    if (tab === 'contact' && activeTab !== 'contact') {
      if (activeTab === 'to-follow' || activeTab === 'archive') {
        setPreviousTab(activeTab);
      } else {
        setPreviousTab('home');
      }
    }
    if (tab === 'home') {
      setIsFeaturedOpen(false);
    }
    if (tab === 'to-follow') {
      setToFollowKey((prev) => prev + 1);
    }
    if (tab === 'archive') {
      setArchiveKey((prev) => prev + 1);
    }
    setActiveTab(tab);
    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Smooth scroll just under the image so the top of the selected tab is in view
      const heroHeight = document.getElementById('site-hero')?.offsetHeight ?? 0;
      window.scrollTo({ top: heroHeight, behavior: 'smooth' });
    }
  };

  const handleOpenFeaturedFromHome = () => {
    setIsFeaturedOpen(true);
    setActiveTab('home');
    window.scrollTo({ top: document.getElementById('site-hero')?.offsetHeight ?? 0, behavior: 'smooth' });
  };

  // Stay visible for 2 seconds, then fade away gently over 3 seconds
  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setIsArrivalFading(true);
    }, 2000);
    const hideTimer = window.setTimeout(() => {
      setShowArrivalPopup(false);
    }, 5050);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  // Track Home and top-level tab views without duplicate counts
  useEffect(() => {
    const viewKey = `${activeTab}:${isFeaturedOpen}:${archiveKey}:${toFollowKey}`;
    if (lastTrackedTabRef.current === viewKey) return;
    lastTrackedTabRef.current = viewKey;

    switch (activeTab) {
      case 'home':
        if (isFeaturedOpen) {
          trackPage('/featured/friedrich-ernst-koch', 'Friedrich Ernst Koch (1862–1927) — Forgotten Composers');
        } else {
          trackPage('/', 'Home — Forgotten Composers');
        }
        break;
      case 'welcome':
        trackPage('/welcome', 'Welcome — Forgotten Composers');
        break;
      case 'to-follow':
        trackPage('/to-follow', 'Samples – for consideration — Forgotten Composers');
        break;
      case 'archive':
        trackPage('/archive', 'Archive — Forgotten Composers');
        break;
      case 'contact':
        trackPage('/contact', 'Contact — Forgotten Composers');
        break;
    }
  }, [activeTab, isFeaturedOpen, archiveKey, toFollowKey]);

  // Track Welcome modal views when opened
  useEffect(() => {
    if (isWelcomeModalOpen && !wasWelcomeOpenRef.current) {
      trackPage('/welcome', 'Welcome — Forgotten Composers');
    }
    wasWelcomeOpenRef.current = isWelcomeModalOpen;
  }, [isWelcomeModalOpen]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setContactSent(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col selection:bg-amber-200 selection:text-stone-900">
      {/* Queen's Hall Hero Section with 4 buttons directly under image: HOME · WELCOME · ARCHIVE · CONTACT */}
      <HeroSection
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onOpenWelcome={() => setIsWelcomeModalOpen(true)}
        showArrivalPopup={showArrivalPopup}
        isArrivalFading={isArrivalFading}
        onDismissArrival={() => setShowArrivalPopup(false)}
      />

      {/* Main Tab Views */}
      <main className="flex-1">
        {/* HOME TAB: 3 Short Clickable Columns or Featured Composer Article */}
        {activeTab === 'home' && !isFeaturedOpen && (
          <HomeColumns
            onOpenFeatured={handleOpenFeaturedFromHome}
            onOpenArchive={() => handleTabChange('archive')}
            onOpenToFollow={() => handleTabChange('to-follow')}
          />
        )}

        {activeTab === 'home' && isFeaturedOpen && (
          <FriedrichErnstKochPost
            isFeatured={true}
            onBack={() => {
              setIsFeaturedOpen(false);
              window.scrollTo({ top: document.getElementById('site-hero')?.offsetHeight ?? 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* WELCOME TAB: Curator's Welcome & Historical Context */}
        {activeTab === 'welcome' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-white border-2 border-stone-300 rounded-lg p-6 sm:p-10 shadow-sm">
              <div className="text-xs font-serif uppercase tracking-widest text-amber-900 mb-2">
                Curator’s Welcome & Historical Context
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-2">
                Welcome to Forgotten Composers
              </h2>
              <p className="font-serif italic text-lg sm:text-xl text-amber-950 mb-6 pb-4 border-b border-stone-200">
                Restoring a century of silenced orchestral masterworks to living sound.
              </p>

              <div className="space-y-4 font-serif text-stone-800 text-lg sm:text-xl leading-relaxed">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                  Welcome to this research initiative dedicated to the unearthing, score engraving, and digital realisation of forgotten classical music written between 1850 and 1950.
                </p>
                <p>
                  For decades, conventional music histories overlooked a wealth of orchestral repertoire from this era. In reality, master craftsmen composed dozens of magnificent symphonies, concertos, and tone poems that were acclaimed in concert halls before disappearing into library archives.
                </p>
                <p>
                  Because their orchestral parts were rarely commercially published by Victorian presses, these scores slept untouched for over a century. Through painstaking research across the British Library, Royal Academy of Music, and Dresden State Library, this project transcribes and synthesises them so their voices can be heard once more.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-6 border-t border-stone-200 text-xs font-sans">
                <div className="p-4 bg-[#FAF8F5] border border-stone-200 rounded">
                  <Library className="w-5 h-5 text-amber-800 mb-2" />
                  <div className="font-serif font-bold text-stone-900 text-sm">Archival Manuscripts</div>
                  <p className="text-stone-600 mt-1">Sourced from British Library, RAM, RCM, and SLUB Dresden.</p>
                </div>
                <div className="p-4 bg-[#FAF8F5] border border-stone-200 rounded">
                  <Music className="w-5 h-5 text-amber-800 mb-2" />
                  <div className="font-serif font-bold text-stone-900 text-sm">Digital Realisations</div>
                  <p className="text-stone-600 mt-1">Synthesised audio realizations giving acoustic life to silent scores.</p>
                </div>
                <div className="p-4 bg-[#FAF8F5] border border-stone-200 rounded">
                  <FolderArchive className="w-5 h-5 text-amber-800 mb-2" />
                  <div className="font-serif font-bold text-stone-900 text-sm">Open Research</div>
                  <p className="text-stone-600 mt-1">Shared freely for researchers, conductors, and music lovers.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TO FOLLOW TAB: Arthur Hervey, Norman O'Neill, Percy Godfrey, R. O. Morris, Percy Sherwood, Sam Hartley Braithwaite, William George Cusins, Ernest Austin, Emanuel Moór, Mary Anderson Lucas, Arthur Hinton, William Henry "Billy" Reed */}
        {activeTab === 'to-follow' && (
          <ToFollowTab key={toFollowKey} />
        )}

        {/* ARCHIVE TAB: Walter Macfarren, Tobias Matthay, Francis Cunningham Woods, William Fenney, William Henry Speer */}
        {activeTab === 'archive' && (
          <ArchiveTab key={archiveKey} />
        )}

        {/* CONTACT TAB: Direct Inquiry Form */}
        {activeTab === 'contact' && (
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-white border-2 border-stone-300 rounded-lg p-6 sm:p-8 shadow-sm relative">
              <div className="flex items-start justify-between pb-3 border-b border-stone-200 mb-4">
                <div>
                  <div className="text-xs font-serif uppercase tracking-widest text-amber-900 mb-1">
                    Correspondence & Collaboration
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-stone-900">
                    Contact & Enquiries
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleTabChange(previousTab || 'home')}
                  className="font-serif text-sm sm:text-base font-semibold text-amber-900 hover:text-amber-950 transition-colors cursor-pointer tracking-wide"
                  aria-label="Close contact"
                >
                  Close
                </button>
              </div>
              <p className="font-serif text-sm text-stone-700 mb-6">
                Feedback welcome whether it&apos;s highlighting inaccuracies or offering suggestions - thank you
              </p>

              {contactSent ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    Message Received
                  </h3>
                  <p className="font-body text-xs text-stone-600 max-w-sm mx-auto">
                    Thank you for your enquiry. Martin Walsh will review your note and respond at <strong>{contactEmail}</strong> shortly.
                  </p>
                  <button
                    onClick={() => setContactSent(false)}
                    className="px-4 py-2 bg-stone-900 text-stone-100 rounded text-xs font-medium cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 text-xs font-sans">
                  <div className="p-3 bg-[#FAF8F5] border border-stone-200 rounded flex items-center gap-2 text-stone-700">
                    <Mail className="w-4 h-4 text-amber-800 shrink-0" />
                    <span>Direct Email: </span>
                    <a href="mailto:martinrobertwalsh@gmail.com" className="font-mono text-amber-900 hover:underline">
                      martinrobertwalsh@gmail.com
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-stone-700 font-medium mb-1">Name</label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3 py-2 bg-white border border-stone-300 rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-800 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-700 font-medium mb-1">Email</label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full px-3 py-2 bg-white border border-stone-300 rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-800 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-1">Enquiry Type</label>
                    <select
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-800 text-xs cursor-pointer"
                    >
                      <option value="Score Request">Request Orchestral Score or Audio Realisation</option>
                      <option value="Archival Lead">Submit a Missing Manuscript / Archival Lead</option>
                      <option value="General Query">General Musicology / Research Query</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-1">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Your message..."
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-800 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-100 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message to Martin Walsh</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Welcome Modal Popup */}
      <WelcomeModal
        isOpen={isWelcomeModalOpen}
        onClose={() => setIsWelcomeModalOpen(false)}
      />
      {/* Archival Research Footer */}
      <footer className="w-full bg-[#1F1C18] text-stone-400 py-4 px-4 sm:px-6 lg:px-8 border-t border-stone-800 text-center font-serif">
        <div className="max-w-4xl mx-auto space-y-1">
          <p className="text-amber-200 text-sm tracking-wider uppercase font-semibold">
            Forgotten Composers: Orchestral Music 1850–1950
          </p>
          <p className="text-xs text-stone-400 font-sans">
            Dedicated to the resurrection of neglected orchestral music.
          </p>
          <p className="text-[11px] font-mono text-stone-500 pt-0.5">
            Enquiries: <a href="mailto:martinrobertwalsh@gmail.com" className="hover:text-amber-300 underline underline-offset-2">martinrobertwalsh@gmail.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
