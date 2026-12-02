import { ArrowDown, ArrowRight, ExternalLink, Phone } from 'lucide-react';
import { AUTHOR_PROFILE, BIOGRAPHY, PageId } from '../data/blogContent';

interface HomeViewProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="space-y-12">
      {/* Typographic Editorial Hero (Picture-Free) */}
      <section
        aria-labelledby="hero-heading"
        className="rounded-2xl border border-[#BFDBFE] bg-white p-7 sm:p-10"
      >
        <div className="h-1.5 w-16 rounded-full bg-[#FACC15]" aria-hidden="true" />
        <p className="mt-5 text-xs font-semibold tracking-wider text-[#1E3A8A]">
          Grade 12 HUMSS · Personal Blog
        </p>
        <h1
          id="hero-heading"
          className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]"
        >
          Words from a Blue-and-Gold Notebook
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          {AUTHOR_PROFILE.shortIntro}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('biography')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          >
            <span>Read the Biography</span>
            <ArrowRight className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
          </button>
          <a
            href="#about-me"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'about-me');
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#1E3A8A] transition-colors duration-150 hover:border-[#1E3A8A] hover:bg-[#EFF6FF]"
          >
            <span>About Me</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Featured Biography Lead Card */}
      <section aria-labelledby="featured-bio-heading" className="space-y-5">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-3 sm:flex-row sm:items-end">
          <div>
            <h2
              id="featured-bio-heading"
              className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              Featured Biography
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              A tribute feature written for my Grade 12 HUMSS portfolio.
            </p>
          </div>
          <div className="h-1 w-14 rounded-full bg-[#FACC15]" aria-hidden="true" />
        </div>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#1E3A8A] sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#1E3A8A]">{BIOGRAPHY.category}</span>
            <span aria-hidden="true">·</span>
            <span>{BIOGRAPHY.date}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{BIOGRAPHY.readTime}</span>
          </div>

          <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
            <button
              type="button"
              onClick={() => onNavigate('biography')}
              className="text-left transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
            >
              {BIOGRAPHY.title}
            </button>
          </h3>

          <p className="mt-3 text-base leading-relaxed text-slate-600">{BIOGRAPHY.subtitle}</p>

          <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-700">
            {BIOGRAPHY.sections[0].paragraphs[0]}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div className="text-xs text-slate-500">
              Born Feb 1, 1976 · Nearly 19 years of teaching service
            </div>
            <button
              type="button"
              onClick={() => onNavigate('biography')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#EAB308]"
            >
              <span>Open Full Biography</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </section>

      {/* About Me Section (Picture-Free) */}
      <section
        id="about-me"
        aria-labelledby="about-me-heading"
        className="scroll-mt-24 rounded-2xl border border-[#BFDBFE] bg-white p-6 sm:p-8"
      >
        <div className="inline-block rounded-md bg-[#FEF08A] px-2.5 py-1 text-xs font-semibold text-[#1E3A8A]">
          About Me
        </div>
        <h2
          id="about-me-heading"
          className="mt-3 font-serif text-2xl font-bold text-slate-900 sm:text-3xl"
        >
          {AUTHOR_PROFILE.name}
        </h2>
        <p className="mt-1 text-sm font-medium text-[#1E3A8A]">{AUTHOR_PROFILE.gradeStrand}</p>

        <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700">
          {AUTHOR_PROFILE.aboutMeParagraphs.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>

        <dl className="mt-8 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-2 sm:divide-y-0">
          {AUTHOR_PROFILE.aboutFacts.map((fact, idx) => (
            <div
              key={fact.label}
              className={`py-4 ${idx % 2 === 0 ? 'sm:pr-6' : 'sm:border-l sm:border-slate-200 sm:pl-6'} ${idx >= 2 ? 'sm:border-t sm:border-slate-200' : ''}`}
            >
              <dt className="text-xs font-semibold text-[#1E3A8A]">{fact.label}</dt>
              <dd className="mt-1 text-sm text-slate-700">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div id="contacts" className="scroll-mt-24 mt-6 flex flex-wrap items-center gap-4">
          <a
            href={`tel:${AUTHOR_PROFILE.contacts.phone}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#EFF6FF] px-4 py-2 text-sm font-medium text-[#1E3A8A] transition-colors hover:bg-[#DBEAFE]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">{AUTHOR_PROFILE.contacts.phone}</span>
          </a>
          <a
            href={AUTHOR_PROFILE.contacts.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#EAB308]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>{AUTHOR_PROFILE.contacts.facebookLabel}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
