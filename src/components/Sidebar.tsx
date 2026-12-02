import { ArrowRight, ExternalLink, Phone, Search, X } from 'lucide-react';
import {
  AUTHOR_PROFILE,
  BIOGRAPHY,
  PageId,
  SearchResult,
  searchBlogContent
} from '../data/blogContent';

interface SidebarProps {
  activePage: PageId;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (page: PageId, hash?: string) => void;
}

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;
  const regex = new RegExp(`(${trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, idx) =>
        part.toLowerCase() === trimmed.toLowerCase() ? (
          <mark key={idx} className="rounded-xs bg-[#FDE047] px-0.5 text-[#0F172A]">
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </>
  );
}

export function Sidebar({
  activePage,
  searchQuery,
  onSearchChange,
  onNavigate
}: SidebarProps) {
  const results: SearchResult[] = searchBlogContent(searchQuery);
  const hasQuery = searchQuery.trim().length > 0;

  return (
    <aside aria-label="Blog sidebar" className="space-y-8 lg:sticky lg:top-24">
      {/* Search Bar Module */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold text-[#1E3A8A]">Search Biography</h2>
          {hasQuery && (
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {results.length} {results.length === 1 ? 'result' : 'results'}
            </span>
          )}
        </div>
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="sidebar-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Michelle, DepEd, faith..."
            aria-label="Search biography and about me"
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {hasQuery && (
          <div className="mt-4 divide-y divide-slate-100 border-t border-slate-100 pt-2">
            {results.length === 0 ? (
              <p className="py-3 text-sm text-slate-500">
                No passages matched "{searchQuery}". Try "DepEd", "Morales", "faith", or "teaching".
              </p>
            ) : (
              results.map((item) => (
                <button
                  key={`${item.pageId}-${item.sectionId ?? item.title}`}
                  type="button"
                  onClick={() => onNavigate(item.pageId, item.sectionId)}
                  className="group block w-full py-3 text-left transition-colors hover:bg-[#EFF6FF]/60 focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
                >
                  <div className="text-xs font-medium text-[#1E3A8A]">{item.category}</div>
                  <div className="mt-0.5 font-serif text-sm font-semibold text-slate-900 group-hover:text-[#1D4ED8]">
                    <HighlightMatch text={item.title} query={searchQuery} />
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    <HighlightMatch text={item.snippet} query={searchQuery} />
                  </p>
                </button>
              ))
            )}
          </div>
        )}
      </section>

      {/* Author Profile Summary (Text Only) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="h-1 w-12 rounded-full bg-[#FACC15]" aria-hidden="true" />
        <div className="mt-4">
          <h2 className="font-serif text-lg font-semibold text-slate-900">
            {AUTHOR_PROFILE.name}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-[#1E3A8A]">Grade 12 — HUMSS</p>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Senior high school writer sharing the biography of Teacher Michelle Morales Gatip.
        </p>

        <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
          <a
            href={`tel:${AUTHOR_PROFILE.contacts.phone}`}
            className="flex min-h-[40px] items-center gap-2.5 text-slate-700 transition-colors hover:text-[#1E3A8A]"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#1E3A8A]" aria-hidden="true" />
            <span className="tabular-nums">{AUTHOR_PROFILE.contacts.phone}</span>
          </a>
          <a
            href={AUTHOR_PROFILE.contacts.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[40px] items-center gap-2.5 text-slate-700 transition-colors hover:text-[#1E3A8A]"
          >
            <ExternalLink className="h-4 w-4 shrink-0 text-[#1E3A8A]" aria-hidden="true" />
            <span>{AUTHOR_PROFILE.contacts.facebookLabel}</span>
          </a>
        </div>
      </section>

      {/* Biography Sections Directory */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-serif text-lg font-semibold text-[#1E3A8A]">Blog Contents</h2>
        <nav aria-label="Biography contents" className="mt-4 divide-y divide-slate-100">
          <button
            type="button"
            onClick={() => onNavigate('home', 'about-me')}
            className={`flex min-h-[44px] w-full items-center justify-between py-2.5 text-left text-sm transition-colors ${
              activePage === 'home'
                ? 'font-semibold text-[#1E3A8A]'
                : 'text-slate-700 hover:text-[#1E3A8A]'
            }`}
          >
            <span>01. Home &amp; About Me</span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#EAB308]" aria-hidden="true" />
          </button>
          {BIOGRAPHY.sections.map((section, idx) => (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate('biography', section.id)}
              className={`flex min-h-[44px] w-full items-center justify-between gap-2 py-2.5 text-left text-sm transition-colors ${
                activePage === 'biography'
                  ? 'font-medium text-[#1E3A8A] hover:text-[#1D4ED8]'
                  : 'text-slate-700 hover:text-[#1E3A8A]'
              }`}
            >
              <span className="truncate">
                0{idx + 2}. {section.heading}
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => onNavigate('biography', 'biographical-profile')}
            className="flex min-h-[44px] w-full items-center justify-between gap-2 py-2.5 text-left text-sm text-slate-700 transition-colors hover:text-[#1E3A8A]"
          >
            <span>05. Biographical Profile</span>
          </button>
        </nav>
      </section>
    </aside>
  );
}
