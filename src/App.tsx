import { useCallback, useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BIOGRAPHY, PageId, searchBlogContent } from './data/blogContent';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { EssayPageView } from './components/EssayPageView';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';

function parseLocationHash(): { page: PageId; section?: string } {
  const raw = window.location.hash.replace(/^#/, '').toLowerCase();
  if (raw === 'about-me' || raw === 'contacts') return { page: 'home', section: raw };
  if (
    raw === 'biography' ||
    raw === 'biographical-profile' ||
    BIOGRAPHY.sections.some((s) => s.id === raw)
  ) {
    return { page: 'biography', section: raw === 'biography' ? undefined : raw };
  }
  return { page: 'home' };
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => parseLocationHash().page);
  const [searchQuery, setSearchQuery] = useState('');

  const navigateTo = useCallback((page: PageId, hash?: string) => {
    setActivePage(page);
    const targetHash = hash ? `#${hash}` : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const initial = parseLocationHash();
    if (initial.section) {
      requestAnimationFrame(() => {
        const el = document.getElementById(initial.section!);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }

    const onHashChange = () => {
      const parsed = parseLocationHash();
      setActivePage(parsed.page);
      if (parsed.section) {
        requestAnimationFrame(() => {
          const el = document.getElementById(parsed.section!);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const mobileSearchResults = searchBlogContent(searchQuery);
  const hasMobileQuery = searchQuery.trim().length > 0;

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header activePage={activePage} onNavigate={navigateTo} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Mobile-immediate Search Bar */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 lg:hidden">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Michelle, DepEd, faith..."
              aria-label="Search biography and about me"
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
            />
            {hasMobileQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {hasMobileQuery && (
            <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100 pt-2">
              {mobileSearchResults.length === 0 ? (
                <p className="py-2 text-sm text-slate-500">
                  No passages matched "{searchQuery}".
                </p>
              ) : (
                mobileSearchResults.map((item) => (
                  <button
                    key={`${item.pageId}-${item.sectionId ?? item.title}`}
                    type="button"
                    onClick={() => navigateTo(item.pageId, item.sectionId)}
                    className="block w-full py-2.5 text-left"
                  >
                    <div className="text-xs font-medium text-[#1E3A8A]">{item.category}</div>
                    <div className="font-serif text-sm font-semibold text-slate-900">
                      {item.title}
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* 70% Main Content / 30% Sticky Sidebar Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            {activePage === 'home' ? (
              <HomeView onNavigate={navigateTo} />
            ) : (
              <EssayPageView onNavigate={navigateTo} />
            )}
          </div>

          <div className="lg:col-span-4">
            <Sidebar
              activePage={activePage}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onNavigate={navigateTo}
            />
          </div>
        </div>
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
