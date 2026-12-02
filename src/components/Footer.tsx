import { ExternalLink, Phone } from 'lucide-react';
import { AUTHOR_PROFILE, PageId } from '../data/blogContent';

interface FooterProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t-4 border-[#FACC15] bg-[#1E3A8A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="font-serif text-2xl font-bold text-white">
              {AUTHOR_PROFILE.blogTitle}
            </div>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-100">
              {AUTHOR_PROFILE.tagline}. Written by {AUTHOR_PROFILE.name}, featuring the biography of
              Michelle Morales Gatip.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-[#FDE047]">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="transition-colors hover:text-[#FDE047]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#biography"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('biography');
                  }}
                  className="transition-colors hover:text-[#FDE047]"
                >
                  Biography — Michelle Morales Gatip
                </a>
              </li>
              <li>
                <a
                  href="#about-me"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'about-me');
                  }}
                  className="transition-colors hover:text-[#FDE047]"
                >
                  About Me
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#FDE047]">Contacts</h2>
            <ul className="mt-4 space-y-3 text-sm text-blue-100">
              <li>
                <a
                  href={`tel:${AUTHOR_PROFILE.contacts.phone}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#FDE047]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                  <span className="tabular-nums">{AUTHOR_PROFILE.contacts.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={AUTHOR_PROFILE.contacts.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#FDE047]"
                >
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                  <span>Facebook Profile</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-blue-800 pt-6 text-xs text-blue-200 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {AUTHOR_PROFILE.blogTitle} · {AUTHOR_PROFILE.gradeStrand}
          </p>
          <p>Blue, Yellow &amp; White Student Folio</p>
        </div>
      </div>
    </footer>
  );
}
