import { useEffect, useMemo, useState } from 'react';
import { BilaspurSection } from './components/BilaspurSection';
import { BrochureLightbox } from './components/BrochureLightbox';
import { BrochureSection } from './components/BrochureSection';
import { CommitteeSection } from './components/CommitteeSection';
import { CompetitionsSection } from './components/CompetitionsSection';
import { CulturalSection } from './components/CulturalSection';
import { DailyPhotosSection } from './components/DailyPhotosSection';
import { FaqSection } from './components/FaqSection';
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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
          ? 'स्वदेशी मेला रायपुर 2026 – दैनिक फ़ोटो एवं कार्यक्रम'
          : 'Swadeshi Mela Raipur 2026 – Daily Photos, Dates & Schedule';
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
              day1Album={albums[0]}
              liveAlbumCount={liveAlbumCount}
              onSelectEdition={setEdition}
              onToggleLanguage={setLang}
              onOpenBrochureIndex={(idx) => setLightboxIndex(idx)}
            />
            <DailyPhotosSection lang={lang} albums={albums} />
            <CulturalSection lang={lang} />
            <CompetitionsSection lang={lang} />
            <GuestsSection lang={lang} />
            <CommitteeSection lang={lang} />
            <BrochureSection
              lang={lang}
              onOpenBrochureIndex={(idx) => setLightboxIndex(idx)}
            />
            <FaqSection lang={lang} />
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-display text-2xl text-ivory">
                {lang === 'hi' ? RAIPUR_META.titleHi : RAIPUR_META.titleEn}
              </p>
              <p className="mt-1 text-xs text-ivory/80 tabular-nums">
                {lang === 'hi'
                  ? `${RAIPUR_META.organizerHi} · ${RAIPUR_META.dateRangeHi}`
                  : `${RAIPUR_META.organizerEn} · ${RAIPUR_META.dateRangeEn}`}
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
                {lang === 'hi' ? 'दैनिक फ़ोटो गैलरी' : 'Daily Photos'}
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
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="hover:text-ivory underline underline-offset-4 cursor-pointer"
              >
                {lang === 'hi' ? 'डिजिटल पत्रक' : 'Digital Sheets'}
              </button>
            </div>
          </div>
        </footer>
      )}

      <BrochureLightbox
        lang={lang}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />

      <ScrollToTopButton
        label={lang === 'hi' ? 'शीर्ष पर जाएँ' : 'Back to top'}
      />
    </div>
  );
}
