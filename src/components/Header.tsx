import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AUTHOR_PROFILE, PageId } from '../data/blogContent';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, hash?: string) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-serif text-xl font-bold tracking-tight text-[#1E3A8A] whitespace-nowrap shrink-0 transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          {AUTHOR_PROFILE.blogTitle}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            aria-current={activePage === 'home' ? 'page' : undefined}
            className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              activePage === 'home'
                ? 'font-semibold text-[#1E3A8A]'
                : 'text-slate-600 hover:text-[#1E3A8A]'
            }`}
          >
            Home
            {activePage === 'home' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-[#FACC15]"
              />
            )}
          </a>

          <a
            href="#biography"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('biography');
            }}
            aria-current={activePage === 'biography' ? 'page' : undefined}
            className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              activePage === 'biography'
                ? 'font-semibold text-[#1E3A8A]'
                : 'text-slate-600 hover:text-[#1E3A8A]'
            }`}
          >
            Biography
            {activePage === 'biography' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-[#FACC15]"
              />
            )}
          </a>

          <a
            href="#about-me"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'about-me');
            }}
            className="relative py-2 text-sm font-medium text-slate-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E3A8A]"
          >
            About Me
          </a>

          <a
            href="#contacts"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', 'contacts');
            }}
            className="relative py-2 text-sm font-medium text-slate-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E3A8A]"
          >
            Contacts
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA on Desktop + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('biography')}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          >
            Read Biography
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#1E3A8A] transition-colors hover:bg-[#EFF6FF] focus-visible:outline-2 focus-visible:outline-[#1E3A8A] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
                activePage === 'home'
                  ? 'bg-[#EFF6FF] font-semibold text-[#1E3A8A]'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Home</span>
            </a>

            <a
              href="#biography"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('biography');
              }}
              className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
                activePage === 'biography'
                  ? 'bg-[#EFF6FF] font-semibold text-[#1E3A8A]'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Biography</span>
            </a>

            <a
              href="#about-me"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home', 'about-me');
              }}
              className="flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <span>About Me</span>
            </a>

            <a
              href="#contacts"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home', 'contacts');
              }}
              className="flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <span>Contacts</span>
            </a>

            <button
              type="button"
              onClick={() => handleNavClick('biography')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Read Biography
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
