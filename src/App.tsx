import { useEffect, useMemo, useState } from 'react';
import { BilaspurSection } from './components/BilaspurSection';
import { ClosingThanksSection } from './components/ClosingThanksSection';
import { CompetitionsSection } from './components/CompetitionsSection';
import { CulturalSection } from './components/CulturalSection';
import { DailyPhotosSection } from './components/DailyPhotosSection';
import { FaqSection } from './components/FaqSection';
import { FeedbackSection } from './components/FeedbackSection';
import { FindYourselfSection } from './components/FindYourselfSection';
import { GuestsSection } from './components/GuestsSection';
import { Header, type Edition, type Language } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import {
  INITIAL_DAILY_ALBUMS,
  isValidExternalUrl,
} from './data/dailyAlbums';
import { RAIPUR_META } from './data/raipurData';

export default function App() {
  const [edition, setEdition] = useState<Edition>('raipur');
  const [lang, setLang] = useState<Language>('hi');
  const [findYourselfOpen, setFindYourselfOpen] = useState(false);

  const handleOpenFindYourself = () => {
    setFindYourselfOpen(true);
    window.setTimeout(() => {
      document
        .getElementById('find-yourself')
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (edition === 'bilaspur') {
      document.title =
        lang === 'hi'
          ? 'स्वदेशी मेला — बिलासपुर संस्करण'
          : 'Swadeshi Mela — Bilaspur Edition';
    } else {
      document.title =
        lang === 'hi'
          ? 'स्वदेशी मेला रायपुर 2026 – स्मृतियाँ एवं संपूर्ण फ़ोटो आर्काइव'
          : 'Swadeshi Mela Raipur 2026 – Thank You & Complete Photo Archive';
    }
  }, [edition, lang]);

  const albums = INITIAL_DAILY_ALBUMS;

  const liveAlbumCount = useMemo(
    () => albums.filter((a) => isValidExternalUrl(a.driveUrl)).length,
    [albums]
  );

  const day1DriveUrl = isValidExternalUrl(albums[0].driveUrl)
    ? albums[0].driveUrl
    : '';

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <Header
        lang={lang}
        edition={edition}
        day1DriveUrl={day1DriveUrl}
        onSelectEdition={setEdition}
      />

      <main className="flex-1">
        {edition === 'raipur' ? (
          <>
            <HeroSection
              lang={lang}
              edition={edition}
              liveAlbumCount={liveAlbumCount}
              onSelectEdition={setEdition}
              onToggleLanguage={setLang}
              onOpenFindYourself={handleOpenFindYourself}
            />
            <ClosingThanksSection
              lang={lang}
              totalAlbums={albums.length}
              liveAlbumCount={liveAlbumCount}
              onOpenFindYourself={handleOpenFindYourself}
            />
            <DailyPhotosSection lang={lang} albums={albums} />
            <FindYourselfSection
              lang={lang}
              albums={albums}
              expanded={findYourselfOpen}
              onExpandedChange={setFindYourselfOpen}
            />
            <CulturalSection lang={lang} />
            <CompetitionsSection lang={lang} />
            <GuestsSection lang={lang} />
            <FaqSection lang={lang} />
            <FeedbackSection lang={lang} />
          </>
        ) : (
          <BilaspurSection
            lang={lang}
            onToggleLanguage={setLang}
            onReturnToRaipur={() => {
              setEdition('raipur');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {edition === 'raipur' && (
        <footer className="bg-maroon-deep text-ivory">
          <div className="mela-border-strip w-full opacity-75" aria-hidden="true" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="font-display text-2xl text-ivory">
                  {lang === 'hi' ? RAIPUR_META.titleHi : RAIPUR_META.titleEn}
                </p>
                <p className="mt-1 text-xs text-ivory/80 tabular-nums">
                  {lang === 'hi'
                    ? `${RAIPUR_META.organizerHi} · ${RAIPUR_META.dateRangeHi} · सफलतापूर्वक संपन्न`
                    : `${RAIPUR_META.organizerEn} · ${RAIPUR_META.dateRangeEn} · Memories Archive`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-ivory/85">
                <button
                  type="button"
                  onClick={() => {
                    setEdition('raipur');
                    window.setTimeout(() => {
                      document
                        .getElementById('photos')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }, 40);
                  }}
                  className="hover:text-ivory underline underline-offset-4 cursor-pointer"
                >
                  {lang === 'hi' ? 'संपूर्ण फ़ोटो आर्काइव' : 'Photo Archive'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEdition('raipur');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-ivory underline underline-offset-4 cursor-pointer"
                >
                  {lang === 'hi' ? 'रायपुर (मुख्य)' : 'Raipur (Main)'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEdition('bilaspur');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-ivory underline underline-offset-4 cursor-pointer"
                >
                  {lang === 'hi' ? 'बिलासपुर संस्करण' : 'Bilaspur Edition'}
                </button>
              </div>
            </div>

            <div className="pt-5 border-t border-ivory/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ivory/80">
              <p>
                {lang === 'hi' ? 'निर्माता: ' : 'Credits: '}
                <a
                  href="https://developerbilaspur.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold font-bold hover:underline underline-offset-4"
                >
                  Developer Bilaspur
                </a>
                <span className="mx-2 text-ivory/40">·</span>
                <span className="font-bold text-ivory">Ashish Mehar</span>
              </p>
              <a
                href="mailto:me@ashishmehar.in"
                className="text-gold hover:text-ivory underline underline-offset-4 font-medium"
              >
                me@ashishmehar.in
              </a>
            </div>
          </div>
        </footer>
      )}

      <ScrollToTopButton
        label={lang === 'hi' ? 'शीर्ष पर जाएँ' : 'Back to top'}
      />
    </div>
  );
}
