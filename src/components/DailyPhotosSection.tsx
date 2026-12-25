import { useEffect, useState } from 'react';
import { ChevronDown, ExternalLink, FolderOpen, X } from 'lucide-react';
import {
  DRIVE_MASTER_FOLDER_URL,
  getValidAlbumLinks,
  isValidExternalUrl,
  type DailyAlbum,
} from '../data/dailyAlbums';
import {
  CornerFiligree,
  DiamondBorderStrip,
  FlourishDivider,
  RibbonBanner,
} from './BrochureOrnaments';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';

interface DailyPhotosSectionProps {
  lang: Language;
  albums: DailyAlbum[];
}

export function DailyPhotosSection({ lang, albums }: DailyPhotosSectionProps) {
  const masterValid = isValidExternalUrl(DRIVE_MASTER_FOLDER_URL);
  const [pickerAlbum, setPickerAlbum] = useState<DailyAlbum | null>(null);

  useEffect(() => {
    if (!pickerAlbum) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPickerAlbum(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [pickerAlbum]);

  if (albums.length === 0) return null;

  const pickerLinks = pickerAlbum ? getValidAlbumLinks(pickerAlbum) : [];

  return (
    <section id="photos" className="py-8 sm:py-12 lg:py-20 bg-parchment/60 border-b border-linen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
        <div className="bg-ivory border-2 border-maroon/45 rounded-sm overflow-hidden">
          <DiamondBorderStrip />

          <div className="px-4 sm:px-8 lg:px-10 py-6 sm:py-10">
            {/* Public Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-linen">
              <div className="text-center md:text-left">
                <p className="text-xs font-semibold text-brass tracking-wide">
                  {lang === 'hi'
                    ? 'स्वदेशी मेला — रायपुर 2026 · समापन स्मृतियाँ'
                    : 'Swadeshi Mela — Raipur 2026 · Complete Archive'}
                </p>
                <div className="mt-2">
                  <RibbonBanner size="md">
                    {lang === 'hi' ? 'संपूर्ण 8-दिवसीय फ़ोटो आर्काइव' : 'Complete 8-Day Photo Archive'}
                  </RibbonBanner>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-muted max-w-2xl mx-auto md:mx-0 leading-relaxed">
                  {lang === 'hi'
                    ? 'मेले के सभी 8 दिनों (18–25 दिसंबर 2026) की तस्वीरें अब एक ही जगह सुरक्षित हैं। किसी भी दिन के Google Drive एल्बम को खोलकर फ़ोटो देखें एवं डाउनलोड करें।'
                    : 'All 8 days (18–25 Dec 2026) are now archived in one place. Tap any day to open its Google Drive album and download photos.'}
                </p>
              </div>

              {masterValid && (
                <a
                  href={DRIVE_MASTER_FOLDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-semibold text-ivory bg-maroon hover:bg-maroon-deep rounded-sm whitespace-nowrap shrink-0 transition-colors"
                >
                  <FolderOpen className="w-4 h-4" />
                  {lang === 'hi' ? 'सभी फ़ोटो देखें' : 'View All Photos'}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Unified Large Daily Album Cards alternating Dark (Day 1, 3, ...) and Light (Day 2, 4, ...) */}
            <div className="mt-6 sm:mt-8 flex flex-col">
              {albums.map((album, idx) => {
                const isDark = idx % 2 === 0;
                const links = getValidAlbumLinks(album);
                const hasMultiple = links.length > 1;
                const hasSingle = links.length === 1;

                return (
                  <div key={album.id}>
                    {idx > 0 && <FlourishDivider className="my-5 sm:my-7" />}
                    <ScrollReveal variant="scale" delay={Math.min(idx * 80, 240)}>
                      <article
                        className={`mela-interactive-card relative p-5 sm:p-8 rounded-sm overflow-hidden border ${
                          isDark
                            ? 'bg-gradient-to-br from-[#9E2B25] via-[#7A1E1E] to-[#5B1515] text-ivory border-maroon-deep'
                            : 'bg-gradient-to-br from-[#FFFDF8] via-[#FCF5E6] to-[#F4E6CA] text-ink border-maroon/40'
                        }`}
                      >
                        <CornerFiligree
                          position="tr"
                          className={`hidden sm:block absolute top-1 right-1 ${
                            isDark ? 'opacity-20' : 'opacity-30'
                          }`}
                        />
                        <CornerFiligree
                          position="br"
                          className={`hidden sm:block absolute bottom-1 right-1 ${
                            isDark ? 'opacity-20' : 'opacity-30'
                          }`}
                        />

                        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                          <div className="max-w-2xl">
                            <p
                              className={`text-xs font-semibold tabular-nums ${
                                isDark ? 'text-[#F1CE7B]' : 'text-brass'
                              }`}
                            >
                              {lang === 'hi'
                                ? `${album.dateLabel} | ${album.dayNameHi}`
                                : `${album.dateLabel} | ${album.dayNameEn}`}
                            </p>
                            <h2
                              className={`mt-1.5 font-display text-2xl sm:text-4xl leading-snug ${
                                isDark ? 'text-ivory' : 'text-maroon'
                              }`}
                            >
                              {lang === 'hi' ? album.titleHi : album.titleEn}
                            </h2>
                            <p
                              className={`mt-2 text-xs sm:text-base leading-relaxed ${
                                isDark ? 'text-ivory/90' : 'text-ink/80'
                              }`}
                            >
                              {lang === 'hi' ? album.highlightHi : album.highlightEn}
                            </p>
                            {hasMultiple && (
                              <p
                                className={`mt-2 text-xs font-semibold ${
                                  isDark ? 'text-[#F1CE7B]' : 'text-maroon/80'
                                }`}
                              >
                                {lang === 'hi'
                                  ? `${links.length} Google Drive फ़ोल्डर उपलब्ध`
                                  : `${links.length} Google Drive folders available`}
                              </p>
                            )}
                          </div>

                          <div className="shrink-0">
                            {hasMultiple ? (
                              <button
                                type="button"
                                onClick={() => setPickerAlbum(album)}
                                className={`w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm font-bold transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                                  isDark
                                    ? 'text-maroon bg-ivory hover:bg-brass-soft'
                                    : 'text-ivory bg-maroon hover:bg-maroon-deep'
                                }`}
                              >
                                <FolderOpen className="w-4 h-4 shrink-0" />
                                {lang === 'hi'
                                  ? `दिन ${album.dayNumber} फ़ोटो देखें`
                                  : `Get Day ${album.dayNumber} Photos`}
                                <ChevronDown className="w-4 h-4 shrink-0" />
                              </button>
                            ) : hasSingle ? (
                              <a
                                href={links[0].url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm font-bold transition-colors rounded-sm whitespace-nowrap shrink-0 ${
                                  isDark
                                    ? 'text-maroon bg-ivory hover:bg-brass-soft'
                                    : 'text-ivory bg-maroon hover:bg-maroon-deep'
                                }`}
                              >
                                <FolderOpen className="w-4 h-4 shrink-0" />
                                {lang === 'hi'
                                  ? `दिन ${album.dayNumber} फ़ोटो देखें`
                                  : `Get Day ${album.dayNumber} Photos`}
                                <ExternalLink className="w-4 h-4 shrink-0" />
                              </a>
                            ) : (
                              <div
                                className={`w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-bold rounded-sm whitespace-nowrap ${
                                  isDark
                                    ? 'text-maroon bg-ivory/95'
                                    : 'text-maroon bg-brass-soft border border-maroon/25'
                                }`}
                              >
                                <FolderOpen className="w-4 h-4 shrink-0" />
                                {lang === 'hi'
                                  ? `दिन ${album.dayNumber} फ़ोटो — शीघ्र उपलब्ध`
                                  : `Day ${album.dayNumber} Photos — Coming Soon`}
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    </ScrollReveal>
                  </div>
                );
              })}
            </div>
          </div>

          <DiamondBorderStrip />
        </div>
        </ScrollReveal>
      </div>

      {/* Folder Picker Modal for Days with Multiple Google Drive Links */}
      {pickerAlbum && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="album-picker-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#220707]/70 backdrop-blur-[2px]"
          onClick={() => setPickerAlbum(null)}
        >
          <div
            className="relative w-full max-w-md bg-ivory border-2 border-gold rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <DiamondBorderStrip />

            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-brass">
                    {lang === 'hi'
                      ? `${pickerAlbum.dateLabel} | ${pickerAlbum.dayNameHi}`
                      : `${pickerAlbum.dateLabel} | ${pickerAlbum.dayNameEn}`}
                  </p>
                  <h3
                    id="album-picker-title"
                    className="mt-1 font-display text-xl sm:text-2xl text-maroon leading-snug"
                  >
                    {lang === 'hi'
                      ? `दिन ${pickerAlbum.dayNumber} — फ़ोटो फ़ोल्डर चुनें`
                      : `Day ${pickerAlbum.dayNumber} — Choose a Folder`}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === 'hi'
                      ? 'इस दिन की तस्वीरें दो Google Drive फ़ोल्डरों में हैं। जिस फ़ोल्डर को खोलना है उसे चुनें:'
                      : 'Photos for this day are split across two Google Drive folders. Select which folder to open:'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPickerAlbum(null)}
                  aria-label={lang === 'hi' ? 'बंद करें' : 'Close'}
                  className="p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-maroon hover:bg-parchment rounded-sm shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                {pickerLinks.map((link, linkIdx) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setPickerAlbum(null)}
                    className={`w-full flex items-center justify-between gap-3 px-5 py-4 min-h-[56px] rounded-sm font-bold text-sm transition-colors border ${
                      linkIdx === 0
                        ? 'bg-maroon text-ivory border-maroon hover:bg-maroon-deep'
                        : 'bg-parchment text-maroon border-maroon/40 hover:bg-brass-soft'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <FolderOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{lang === 'hi' ? link.labelHi : link.labelEn}</span>
                    </span>
                    <ExternalLink className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <DiamondBorderStrip />
          </div>
        </div>
      )}
    </section>
  );
}
