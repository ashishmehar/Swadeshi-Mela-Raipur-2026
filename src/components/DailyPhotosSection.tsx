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

function AlbumCameraIcon({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 border flex items-center justify-center ${
        active
          ? 'border-maroon bg-maroon text-ivory'
          : 'border-maroon/25 bg-brass-soft text-maroon'
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="sm:w-6 sm:h-6">
        <path
          d="M4 8.5C4 7.67 4.67 7 5.5 7H8L9.5 5H14.5L16 7H18.5C19.33 7 20 7.67 20 8.5V17.5C20 18.33 19.33 19 18.5 19H5.5C4.67 19 4 18.33 4 17.5V8.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="13" r="3.2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function DailyPhotosSection({ lang, albums }: DailyPhotosSectionProps) {
  const latestAlbum = albums[0];
  const latestValid = latestAlbum ? isValidExternalUrl(latestAlbum.driveUrl) : false;
  const masterValid = isValidExternalUrl(DRIVE_MASTER_FOLDER_URL);
  const additionalAlbums = albums.slice(1);

  if (!latestAlbum) return null;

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

            {/* Featured Day 1 (or latest published day) Card */}
            <ScrollReveal variant="scale" delay={120}>
            <div className="mela-interactive-card mt-6 sm:mt-8 relative bg-gradient-to-br from-[#9E2B25] via-[#7A1E1E] to-[#5B1515] text-ivory p-5 sm:p-8 rounded-sm border border-maroon-deep overflow-hidden">
              <CornerFiligree
                position="tr"
                className="hidden sm:block absolute top-1 right-1 opacity-20"
              />
              <CornerFiligree
                position="br"
                className="hidden sm:block absolute bottom-1 right-1 opacity-20"
              />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-[#F1CE7B] tabular-nums">
                    {lang === 'hi'
                      ? `${latestAlbum.dateLabel} | ${latestAlbum.dayNameHi}`
                      : `${latestAlbum.dateLabel} | ${latestAlbum.dayNameEn}`}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl sm:text-4xl text-ivory leading-snug">
                    {lang === 'hi' ? latestAlbum.titleHi : latestAlbum.titleEn}
                  </h2>
                  <p className="mt-2 text-xs sm:text-base text-ivory/90 leading-relaxed">
                    {lang === 'hi' ? latestAlbum.highlightHi : latestAlbum.highlightEn}
                  </p>
                </div>

                <div className="shrink-0">
                  {latestValid ? (
                    <a
                      href={latestAlbum.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm font-bold text-maroon bg-ivory hover:bg-brass-soft transition-colors rounded-sm whitespace-nowrap shrink-0"
                    >
                      <FolderOpen className="w-4 h-4 shrink-0" />
                      {lang === 'hi'
                        ? `दिन ${latestAlbum.dayNumber} फ़ोटो देखें`
                        : `Get Day ${latestAlbum.dayNumber} Photos`}
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>
                  ) : (
                    <div className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-bold text-maroon bg-ivory/95 rounded-sm whitespace-nowrap">
                      <FolderOpen className="w-4 h-4 shrink-0" />
                      {lang === 'hi'
                        ? `दिन ${latestAlbum.dayNumber} फ़ोटो — शीघ्र उपलब्ध`
                        : `Day ${latestAlbum.dayNumber} Photos — Coming Soon`}
                    </div>
                  )}
                </div>
              </div>
            </div>
            </ScrollReveal>

            {/* Additional published days render automatically once added to dailyAlbums.ts */}
            {additionalAlbums.length > 0 && (
              <>
                <FlourishDivider className="my-6 sm:my-8" />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {additionalAlbums.map((album, idx) => {
                    const hasUrl = isValidExternalUrl(album.driveUrl);
                    return (
                      <ScrollReveal key={album.id} variant="up" delay={Math.min(idx * 60, 240)}>
                      <article
                        className="h-full border border-linen rounded-sm overflow-hidden flex flex-col justify-between bg-ivory"
                      >
                        <div className="px-3.5 py-2 text-ivory flex items-center justify-between gap-2 bg-gradient-to-r from-[#5B1515] via-[#8A2320] to-[#6E1A18]">
                          <span className="text-xs font-bold tabular-nums">
                            {lang === 'hi' ? `दिन ${album.dayNumber}` : `Day ${album.dayNumber}`}
                          </span>
                          <span className="text-[11px] text-[#F1CE7B] tabular-nums">
                            {album.dateLabel} · {lang === 'hi' ? album.dayNameHi : album.dayNameEn}
                          </span>
                        </div>

                        <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <AlbumCameraIcon active={hasUrl} />
                            <div className="min-w-0 flex-1">
                              <h3 className="font-display text-base sm:text-lg text-ink leading-snug">
                                {lang === 'hi'
                                  ? album.titleHi.replace(/^दिन \d+ — /, '')
                                  : album.titleEn.replace(/^Day \d+ — /, '')}
                              </h3>
                              <p className="mt-1 text-xs text-muted leading-relaxed line-clamp-2">
                                {lang === 'hi' ? album.highlightHi : album.highlightEn}
                              </p>
                            </div>
                          </div>

                          <div className="pt-2.5 border-t border-linen">
                            {hasUrl ? (
                              <a
                                href={album.driveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[44px] text-xs font-semibold text-ivory bg-maroon hover:bg-maroon-deep rounded-sm transition-colors"
                              >
                                {lang === 'hi'
                                  ? `दिन ${album.dayNumber} फ़ोटो देखें`
                                  : `Get Day ${album.dayNumber} Photos`}
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            ) : (
                              <p className="text-xs font-medium text-muted text-center py-1">
                                {lang === 'hi' ? 'शीघ्र उपलब्ध होगा' : 'Coming soon'}
                              </p>
                            )}
                          </div>
                        </div>
                      </article>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <DiamondBorderStrip />
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
