import { ExternalLink, FolderOpen } from 'lucide-react';
import {
  DRIVE_MASTER_FOLDER_URL,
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

  if (albums.length === 0) return null;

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
                    ? 'स्वदेशी मेला — रायपुर 2026'
                    : 'Swadeshi Mela — Raipur 2026'}
                </p>
                <div className="mt-2">
                  <RibbonBanner size="md">
                    {lang === 'hi' ? 'दैनिक मेला फ़ोटो गैलरी' : 'Daily Mela Photo Gallery'}
                  </RibbonBanner>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-muted max-w-2xl mx-auto md:mx-0 leading-relaxed">
                  {lang === 'hi'
                    ? 'मेले की तस्वीरें देखने एवं डाउनलोड करने के लिए नीचे दिए गए बटन पर टैप करें।'
                    : 'Tap the button below to open the photo album on Google Drive and download photos.'}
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
                const hasUrl = isValidExternalUrl(album.driveUrl);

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
                          </div>

                          <div className="shrink-0">
                            {hasUrl ? (
                              <a
                                href={album.driveUrl}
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
    </section>
  );
}
