import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AUTHOR_PROFILE, BIOGRAPHY, PageId } from '../data/blogContent';

interface EssayPageViewProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

export function EssayPageView({ onNavigate }: EssayPageViewProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <article
      aria-labelledby="biography-title"
      className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10"
    >
      {/* Reading depth progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-16 right-0 left-0 z-30 h-0.5 origin-left bg-[#FACC15]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Top Breadcrumb */}
      <div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#1E3A8A] transition-colors hover:text-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Article Header */}
      <header className="border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-[#1E3A8A]">{BIOGRAPHY.category}</span>
          <span aria-hidden="true">·</span>
          <span>By {AUTHOR_PROFILE.name}</span>
          <span aria-hidden="true">·</span>
          <span>{BIOGRAPHY.date}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{BIOGRAPHY.readTime}</span>
        </div>

        <h1
          id="biography-title"
          className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-4xl"
        >
          {BIOGRAPHY.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {BIOGRAPHY.subtitle}
        </p>
      </header>

      {/* Reading Column (Picture-Free Typographic Essay) */}
      <div className="mx-auto max-w-prose space-y-8 pt-1">
        {BIOGRAPHY.sections.map((section, sectionIdx) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
            <h2 className="pt-2 font-serif text-2xl font-bold text-[#1E3A8A]">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, pIdx) => {
              const isFirstParagraph = sectionIdx === 0 && pIdx === 0;
              return (
                <p
                  key={pIdx}
                  className={`text-base leading-[1.85] text-slate-700 ${
                    isFirstParagraph ? 'drop-cap' : ''
                  }`}
                >
                  {paragraph}
                </p>
              );
            })}

            {sectionIdx === 0 && (
              <figure className="my-8 border-y border-[#BFDBFE] bg-[#EFF6FF]/45 px-6 py-7 text-center">
                <blockquote className="font-serif text-xl italic leading-relaxed text-[#1E3A8A] sm:text-2xl">
                  “{BIOGRAPHY.pullQuote.text}”
                </blockquote>
                <figcaption className="mt-3 text-xs font-medium text-slate-600">
                  — {BIOGRAPHY.pullQuote.attribution}
                </figcaption>
              </figure>
            )}
          </section>
        ))}

        {/* Student Reflection Note */}
        <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-5 text-sm leading-relaxed text-slate-800">
          {BIOGRAPHY.closingNote}
        </div>

        {/* Biographical Profile Summary */}
        <section
          id="biographical-profile"
          aria-label={BIOGRAPHY.summaryTitle}
          className="scroll-mt-24 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 sm:p-7"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#BFDBFE] pb-3">
            <h2 className="font-serif text-xl font-bold text-[#1E3A8A]">
              {BIOGRAPHY.summaryTitle}
            </h2>
            <span className="h-1.5 w-10 rounded-full bg-[#FACC15]" aria-hidden="true" />
          </div>
          <dl className="mt-4 divide-y divide-[#DBEAFE]">
            {BIOGRAPHY.summaryItems.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4"
              >
                <dt className="text-xs font-semibold text-[#1E3A8A]">{item.label}</dt>
                <dd className="text-sm text-slate-700 sm:col-span-2">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
