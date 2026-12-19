import { useEffect, useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { ScrollProgressBar } from './ScrollProgressBar';

export type Language = 'hi' | 'en';
export type Edition = 'raipur' | 'bilaspur';

interface HeaderProps {
  lang: Language;
  edition: Edition;
  day1DriveUrl: string;
  onSelectEdition: (ed: Edition) => void;
}

const NAV_ITEMS = [
  { id: 'photos', labelHi: 'फ़ोटो गैलरी', labelEn: 'Photos' },
  { id: 'cultural', labelHi: 'कार्यक्रम', labelEn: 'Schedule' },
  { id: 'competitions', labelHi: 'प्रतियोगिताएँ', labelEn: 'Competitions' },
  { id: 'guests', labelHi: 'अतिथिगण', labelEn: 'Guests' },
];

export function Header({ lang, edition, day1DriveUrl, onSelectEdition }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (edition !== 'raipur' || typeof IntersectionObserver === 'undefined') {
      setActiveId('');
      return;
    }

    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [edition]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (edition !== 'raipur') {
      onSelectEdition('raipur');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="bg-maroon-deep text-ivory border-b border-gold/40">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-center text-center text-[11px] sm:text-xs font-medium leading-snug">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
            <Mail className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>
              {lang === 'hi'
                ? 'वेबसाइट डेवलपर एवं एडिटर · अपडेट या सुधार हेतु:'
                : 'Developer & Editor · For updates or corrections:'}
            </span>
            <a
              href="mailto:me@ashishmehar.in"
              className="text-gold font-bold hover:text-ivory underline underline-offset-2 whitespace-nowrap transition-colors"
            >
              me@ashishmehar.in
            </a>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-sm border-b-2 border-gold/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display font-extrabold text-xl sm:text-2xl text-maroon tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
        >
          {lang === 'hi' ? 'स्वदेशी मेला' : 'Swadeshi Mela'}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = edition === 'raipur' && activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon ${
                  isActive ? 'text-maroon font-bold' : 'hover:text-maroon'
                }`}
              >
                {lang === 'hi' ? item.labelHi : item.labelEn}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gold origin-left transition-transform duration-250 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          {day1DriveUrl ? (
            <a
              href={day1DriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-ivory bg-maroon hover:bg-maroon-deep transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
            >
              {lang === 'hi' ? 'दिन 1 फ़ोटो' : 'Day 1 Photos'}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => handleNavClick('photos')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-ivory bg-maroon hover:bg-maroon-deep transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
            >
              {lang === 'hi' ? 'दैनिक फ़ोटो' : 'Daily Photos'}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'hi' ? 'मेनू खोलें या बंद करें' : 'Toggle menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ink hover:text-maroon transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-linen bg-ivory">
          <nav className="px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="text-left py-2.5 text-sm font-medium text-ink hover:text-maroon border-b border-linen/60 last:border-b-0 cursor-pointer"
              >
                {lang === 'hi' ? item.labelHi : item.labelEn}
              </button>
            ))}
            {day1DriveUrl ? (
              <a
                href={day1DriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 py-2.5 px-4 text-center text-sm font-semibold text-ivory bg-maroon hover:bg-maroon-deep rounded-sm"
              >
                {lang === 'hi' ? 'दिन 1 फ़ोटो (Google Drive)' : 'Day 1 Photos (Drive)'}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleNavClick('photos')}
                className="mt-2 py-2.5 px-4 text-center text-sm font-semibold text-ivory bg-maroon hover:bg-maroon-deep rounded-sm cursor-pointer"
              >
                {lang === 'hi' ? 'दैनिक मेला फ़ोटो देखें' : 'View Daily Mela Photos'}
              </button>
            )}
          </nav>
        </div>
      )}
      <ScrollProgressBar />
    </header>
    </>
  );
}
