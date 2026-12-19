import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { ArrowDownRight, Calendar, ChevronDown, ExternalLink, FileText, FolderOpen, MapPin, Sparkles } from 'lucide-react';
import {
  RAIPUR_COMPETITIONS,
  RAIPUR_CULTURAL_EVENINGS,
  RAIPUR_META,
  RAIPUR_PROVINCIAL_GATHERINGS,
  RAIPUR_SEMINARS,
} from '../data/raipurData';
import { isValidExternalUrl, type DailyAlbum } from '../data/dailyAlbums';
import {
  CornerFiligree,
  DiamondBorderStrip,
  FlourishDivider,
  RibbonBanner,
} from './BrochureOrnaments';
import type { Edition, Language } from './Header';
import { ScrollReveal } from './ScrollReveal';
import { AnimatedCounter } from './AnimatedCounter';
import { MelaVibesBackdrop, type MelaFireworksHandle } from './MelaVibesBackdrop';

interface HeroSectionProps {
  lang: Language;
  edition: Edition;
  day1Album: DailyAlbum;
  liveAlbumCount: number;
  onSelectEdition: (edition: Edition) => void;
  onToggleLanguage: (lang: Language) => void;
  onOpenBrochureIndex: (index: number) => void;
}

const QUICK_LINKS = [
  { id: 'photos', labelHi: 'फ़ोटो', labelEn: 'Photos' },
  { id: 'cultural', labelHi: 'कार्यक्रम', labelEn: 'Events' },
  { id: 'competitions', labelHi: 'प्रतियोगिताएँ', labelEn: 'Contests' },
  { id: 'guests', labelHi: 'अतिथिगण', labelEn: 'Guests' },
  { id: 'committee', labelHi: 'समिति', labelEn: 'Committee' },
];

const MARQUEE_HI = [
  '18–25 दिसंबर 2026',
  'निःशुल्क प्रवेश',
  'साइंस कॉलेज मैदान, रायपुर',
  'वॉयस ऑफ रायपुर · 23 दिसंबर',
  'स्टार नाईट एवं लोकमंच',
  '17 प्रतियोगिताएँ · सभी वर्ग',
  '7 प्रांतीय समाज समागम',
  'दैनिक Google Drive फ़ोटो',
];

const MARQUEE_EN = [
  '18–25 Dec 2026',
  'Free Entry',
  'Science College Ground, Raipur',
  'Voice of Raipur · 23 Dec',
  'Star Night & Lokmanch',
  '17 Competitions · All Ages',
  '7 Provincial Gatherings',
  'Daily Google Drive Photos',
];

export function HeroSection({
  lang,
  edition,
  day1Album,
  liveAlbumCount,
  onSelectEdition,
  onToggleLanguage,
  onOpenBrochureIndex,
}: HeroSectionProps) {
  const day1HasUrl = isValidExternalUrl(day1Album.driveUrl);
  const fireworksRef = useRef<MelaFireworksHandle | null>(null);
  const [fastWheel, setFastWheel] = useState(false);
  const fastTimerRef = useRef<number | null>(null);

  const triggerFestiveBurst = () => {
    fireworksRef.current?.launchSalvo();
    setFastWheel(true);
    if (fastTimerRef.current !== null) {
      window.clearTimeout(fastTimerRef.current);
    }
    fastTimerRef.current = window.setTimeout(() => {
      setFastWheel(false);
      fastTimerRef.current = null;
    }, 4500);
  };

  const handleHeroClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, nav')) return;
    fireworksRef.current?.burstAtClientPoint(e.clientX, e.clientY);
  };

  const handleHeroPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' && e.buttons === 0 && !e.isPrimary) return;
    fireworksRef.current?.trailAtClientPoint(e.clientX, e.clientY);
  };

  const stats = [
    {
      value: RAIPUR_CULTURAL_EVENINGS.length,
      labelHi: 'फ़ोटो एल्बम',
      labelEn: 'Photo Albums',
      detailHi: liveAlbumCount > 0 ? `${liveAlbumCount} उपलब्ध` : '18–25 दिसंबर',
      detailEn: liveAlbumCount > 0 ? `${liveAlbumCount} live` : 'Dec 18–25',
    },
    {
      value: RAIPUR_COMPETITIONS.length,
      labelHi: 'प्रतियोगिताएँ',
      labelEn: 'Competitions',
      detailHi: 'सभी वर्ग',
      detailEn: 'All ages',
    },
    {
      value: RAIPUR_PROVINCIAL_GATHERINGS.length,
      labelHi: 'समाज समागम',
      labelEn: 'Communities',
      detailHi: '19–25 दिसंबर',
      detailEn: 'Dec 19–25',
    },
    {
      value: RAIPUR_SEMINARS.length,
      labelHi: 'संगोष्ठी',
      labelEn: 'Seminars',
      detailHi: '21–24 दिसंबर',
      detailEn: 'Dec 21–24',
    },
  ];

  return (
    <section id="top" className="border-b-2 border-gold/60 bg-ivory">
      <DiamondBorderStrip />

      {/* Rich Festive Royal Crimson Hero Band with Interactive Crackers & Ferris Wheel */}
      <div
        onClick={handleHeroClick}
        onPointerMove={handleHeroPointerMove}
        className="relative overflow-hidden bg-gradient-to-br from-[#8F1B18] via-[#6D1313] to-[#410A0B] text-ivory cursor-crosshair"
      >
        <MelaVibesBackdrop ref={fireworksRef} fastWheel={fastWheel} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 sm:pt-7 sm:pb-12 lg:pt-10 lg:pb-14">
          {/* Single-row Edition & Language Toolbar */}
          <div className="flex items-center justify-between gap-2 pb-4 sm:pb-6 border-b border-ivory/20">
            <div
              role="tablist"
              aria-label={lang === 'hi' ? 'संस्करण चुनें' : 'Select Edition'}
              className="inline-flex items-center p-1 bg-black/25 border border-gold/40 rounded-sm min-w-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={edition === 'raipur'}
                onClick={() => onSelectEdition('raipur')}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  edition === 'raipur'
                    ? 'bg-gold text-[#3A0C0C]'
                    : 'text-ivory hover:text-gold'
                }`}
              >
                <span className="sm:hidden">{lang === 'hi' ? 'रायपुर' : 'Raipur'}</span>
                <span className="hidden sm:inline">
                  {lang === 'hi' ? 'रायपुर 2026 · मुख्य' : 'Raipur 2026 · Main'}
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={edition === 'bilaspur'}
                onClick={() => onSelectEdition('bilaspur')}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  edition === 'bilaspur'
                    ? 'bg-gold text-[#3A0C0C]'
                    : 'text-ivory hover:text-gold'
                }`}
              >
                <span className="sm:hidden">{lang === 'hi' ? 'बिलासपुर' : 'Bilaspur'}</span>
                <span className="hidden sm:inline">
                  {lang === 'hi' ? 'बिलासपुर संस्करण' : 'Bilaspur Edition'}
                </span>
              </button>
            </div>

            <div
              className="inline-flex items-center p-1 bg-black/25 border border-gold/40 rounded-sm shrink-0"
              aria-label="Language toggle"
            >
              <button
                type="button"
                onClick={() => onToggleLanguage('hi')}
                className={`px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  lang === 'hi'
                    ? 'bg-ivory text-maroon'
                    : 'text-ivory/85 hover:text-gold'
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`px-2.5 sm:px-3 py-1.5 text-xs font-bold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  lang === 'en'
                    ? 'bg-ivory text-maroon'
                    : 'text-ivory/85 hover:text-gold'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {edition === 'raipur' ? (
            <div className="grid lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 pt-5 sm:pt-8 lg:pt-10 items-stretch">
              <div className="lg:col-span-7 min-w-0 flex flex-col justify-between">
                <div>
                  <p
                    className="hero-stagger text-xs sm:text-sm font-bold text-gold tracking-wide"
                    style={{ animationDelay: '50ms' }}
                  >
                    {lang === 'hi'
                      ? `${RAIPUR_META.organizerHi} · “${RAIPUR_META.themeHi}”`
                      : `${RAIPUR_META.organizerEn} · “${RAIPUR_META.themeEn}”`}
                  </p>

                  <h1
                    className="hero-stagger mt-2.5 sm:mt-4 font-display font-extrabold text-[34px] sm:text-5xl lg:text-6xl leading-[1.15] text-ivory [text-shadow:0_2px_18px_rgba(38,5,5,0.78)]"
                    style={{ animationDelay: '120ms' }}
                  >
                    {lang === 'hi' ? (
                      <>
                        स्वदेशी मेला —{' '}
                        <span className="text-gold">रायपुर 2026</span>
                      </>
                    ) : (
                      <>
                        Swadeshi Mela —{' '}
                        <span className="text-gold">Raipur 2026</span>
                      </>
                    )}
                  </h1>

                  <p
                    className="hero-stagger mt-3 sm:mt-5 max-w-2xl text-sm sm:text-lg font-medium leading-relaxed text-ivory/90"
                    style={{ animationDelay: '190ms' }}
                  >
                    {lang === 'hi'
                      ? 'प्रतिदिन की मेला झलकियाँ एवं फ़ोटो एल्बम एक ही जगह। साथ ही आठ दिवसीय सांस्कृतिक संध्या, 17 प्रतियोगिताएँ और आमंत्रित अतिथियों की संपूर्ण सूची।'
                      : 'Daily Swadeshi Mela photo albums in one place—plus the full 8-day cultural schedule, 17 competitions including Voice of Raipur, dignitaries, and invitation sheets.'}
                  </p>

                  {/* Bold High-Contrast Venue, Dates & Free Entry Info Block */}
                  <div
                    className="hero-stagger mt-4 pt-3.5 border-t border-ivory/20 grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-ivory"
                    style={{ animationDelay: '260ms' }}
                  >
                    <p className="flex items-start gap-2 tabular-nums">
                      <Calendar className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>
                        {lang === 'hi'
                          ? `${RAIPUR_META.dateRangeHi} · ${RAIPUR_META.timingHi}`
                          : `${RAIPUR_META.dateRangeEn} · ${RAIPUR_META.timingEn}`}
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>
                        {lang === 'hi'
                          ? `${RAIPUR_META.venueHi} · ${RAIPUR_META.entryHi}`
                          : `${RAIPUR_META.venueEn} · ${RAIPUR_META.entryEn}`}
                      </span>
                    </p>
                  </div>
                </div>

                {/* High-Contrast Marigold Gold Primary CTA */}
                <div
                  className="hero-stagger mt-5 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5"
                  style={{ animationDelay: '330ms' }}
                >
                  {day1HasUrl ? (
                    <a
                      href={day1Album.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 min-h-[48px] text-sm font-extrabold text-[#3A0C0C] bg-gold hover:bg-[#F7C95F] active:scale-[0.98] transition-all duration-150 rounded-sm whitespace-nowrap shrink-0 shadow-md"
                    >
                      <FolderOpen className="w-4 h-4 shrink-0" />
                      {lang === 'hi' ? 'दिन 1 फ़ोटो देखें' : 'Get Day 1 Photos'}
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById('photos')
                          ?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="btn-gold-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 min-h-[48px] text-sm font-extrabold text-[#3A0C0C] bg-gold hover:bg-[#F7C95F] active:scale-[0.98] transition-all duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer shadow-md"
                    >
                      {lang === 'hi' ? 'दैनिक फ़ोटो गैलरी देखें' : 'View Daily Photo Albums'}
                      <ArrowDownRight className="w-4 h-4 shrink-0" />
                    </button>
                  )}

                  <div className="flex items-center justify-center sm:justify-start gap-4 flex-wrap">
                    <button
                      type="button"
                      onClick={() => onOpenBrochureIndex(0)}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 py-2.5 sm:py-2 min-h-[44px] text-sm font-bold text-gold underline underline-offset-4 decoration-gold/60 hover:text-ivory active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <FileText className="w-4 h-4 shrink-0" />
                      {lang === 'hi' ? 'डिजिटल आमंत्रण पत्रक' : 'Digital Invitation Sheets'}
                    </button>

                    <button
                      type="button"
                      onClick={triggerFestiveBurst}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-bold text-[#FFE7A3] bg-black/30 hover:bg-gold hover:text-[#3A0C0C] border border-gold/55 rounded-full transition-all active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      {lang === 'hi' ? 'पटाखे एवं झूला' : 'Crackers & Spin'}
                    </button>
                  </div>
                </div>

                {/* Compact Mobile Quick-Jump Row */}
                <nav
                  aria-label={lang === 'hi' ? 'त्वरित अनुभाग' : 'Quick jump'}
                  style={{ animationDelay: '400ms' }}
                  className="hero-stagger md:hidden mt-4 pt-3.5 border-t border-ivory/20 flex flex-wrap items-center gap-1.5 w-full"
                >
                  {QUICK_LINKS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        document
                          .getElementById(item.id)
                          ?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="px-3 py-1.5 text-xs font-bold text-ivory bg-black/25 border border-gold/40 rounded-sm whitespace-nowrap transition-transform active:scale-95 active:bg-gold active:text-[#3A0C0C] cursor-pointer min-h-[34px]"
                    >
                      {lang === 'hi' ? item.labelHi : item.labelEn}
                    </button>
                  ))}
                </nav>

                {/* Gentle Mobile Scroll-Down Cue */}
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('photos')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hero-stagger md:hidden mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-gold/90 hover:text-gold cursor-pointer"
                  style={{ animationDelay: '460ms' }}
                >
                  <span>{lang === 'hi' ? 'नीचे स्क्रॉल करें' : 'Scroll to explore'}</span>
                  <ChevronDown className="w-4 h-4 scroll-cue-bounce" />
                </button>

                <p className="hidden sm:block mt-8 pt-5 border-t border-ivory/20 font-display font-bold text-xl text-gold">
                  {lang === 'hi' ? RAIPUR_META.invitationHi : RAIPUR_META.invitationEn}
                  <span className="font-sans text-sm font-medium text-ivory/80 ml-3">
                    {lang === 'hi'
                      ? '— स्वागत समिति एवं मेला संयोजक मंडल, रायपुर'
                      : '— Reception & Organizing Committee, Raipur'}
                  </span>
                </p>
              </div>

              {/* Bold Ivory Day 1 Featured Card contrasting against Crimson Hero */}
              <div className="lg:col-span-5 min-w-0 w-full hero-card-enter">
                <div className="mela-interactive-card relative flex flex-col justify-between w-full h-full bg-ivory text-ink border-2 border-gold overflow-hidden text-center shadow-lg">
                  <DiamondBorderStrip />

                  <div className="relative flex-1 flex flex-col justify-between px-5 sm:px-8 py-5 sm:py-6">
                    <CornerFiligree position="tl" className="absolute top-1.5 left-1.5 w-9 h-9 sm:w-11 sm:h-11 opacity-85" />
                    <CornerFiligree position="tr" className="absolute top-1.5 right-1.5 w-9 h-9 sm:w-11 sm:h-11 opacity-85" />
                    <CornerFiligree position="bl" className="absolute bottom-1.5 left-1.5 w-9 h-9 sm:w-11 sm:h-11 opacity-85" />
                    <CornerFiligree position="br" className="absolute bottom-1.5 right-1.5 w-9 h-9 sm:w-11 sm:h-11 opacity-85" />

                    <div className="relative z-10 pt-2">
                      <p className="text-[11px] font-bold tracking-wider text-brass">
                        {lang === 'hi' ? 'दैनिक फ़ोटो एल्बम' : 'Daily Photo Album'}
                      </p>
                      <div className="mt-2.5">
                        <RibbonBanner size="sm">
                          {lang === 'hi' ? 'दिन 1 · मुख्य एल्बम' : 'Day 1 · Featured Album'}
                        </RibbonBanner>
                      </div>
                      <h2 className="mt-3 sm:mt-4 font-display font-extrabold text-2xl sm:text-3xl text-maroon leading-snug">
                        {lang === 'hi' ? 'उद्घाटन संध्या फ़ोटो' : 'Opening Evening Photos'}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm font-bold text-royal tabular-nums">
                        {day1Album.dateLabel} | {lang === 'hi' ? day1Album.dayNameHi : day1Album.dayNameEn}
                      </p>
                    </div>

                    <div className="relative z-10 my-3 sm:my-4 px-2">
                      <FlourishDivider />
                      <p className="mt-3 text-xs sm:text-sm font-medium text-muted leading-relaxed">
                        {lang === 'hi' ? day1Album.highlightHi : day1Album.highlightEn}
                      </p>
                      <FlourishDivider className="mt-3" />
                    </div>

                    <div className="relative z-10 px-4 sm:px-6 pb-3">
                      {day1HasUrl ? (
                        <a
                          href={day1Album.driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-extrabold text-ivory bg-maroon hover:bg-maroon-deep rounded-sm transition-colors"
                        >
                          <FolderOpen className="w-4 h-4 shrink-0" />
                          {lang === 'hi' ? 'दिन 1 फ़ोटो देखें' : 'Get Day 1 Photos'}
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            document
                              .getElementById('photos')
                              ?.scrollIntoView({ behavior: 'smooth' })
                          }
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-extrabold text-ivory bg-maroon hover:bg-maroon-deep rounded-sm transition-colors cursor-pointer"
                        >
                          {lang === 'hi' ? 'दिन 1 फ़ोटो देखें' : 'Get Day 1 Photos'}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="w-full bg-brass-soft border-t border-gold/60 text-ink py-2.5 px-4 flex items-center justify-between text-xs font-bold tabular-nums">
                    <span>{lang === 'hi' ? `दिन ${day1Album.dayNumber} एल्बम` : `Day ${day1Album.dayNumber} Album`}</span>
                    <span className="text-maroon">
                      {day1HasUrl
                        ? lang === 'hi'
                          ? 'उपलब्ध'
                          : 'Available'
                        : lang === 'hi'
                          ? 'शीघ्र उपलब्ध'
                          : 'Coming soon'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="pt-8 pb-2">
              <p className="text-xs sm:text-sm font-bold text-gold">
                {lang === 'hi'
                  ? 'द्वितीयक संस्करण · बिलासपुर'
                  : 'Secondary Edition · Bilaspur'}
              </p>
              <h1 className="mt-2 font-display font-extrabold text-3xl sm:text-5xl text-ivory leading-tight">
                {lang === 'hi'
                  ? 'स्वदेशी मेला — बिलासपुर संस्करण'
                  : 'Swadeshi Mela — Bilaspur Edition'}
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-ivory/85">
                {lang === 'hi'
                  ? 'रायपुर 2026 को मुख्य संस्करण के रूप में सक्रिय कर दिया गया है। नीचे बिलासपुर अनुभाग की संरचना तैयार है।'
                  : 'Raipur 2026 is now set as the main default edition. The Bilaspur section below mirrors the same layout structure.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Vibrant Interactive Marquee Ticker */}
      {edition === 'raipur' && (
        <div
          className="mela-marquee w-full overflow-hidden bg-gold text-[#3A0C0C] border-y border-maroon/25 py-2"
          aria-label={lang === 'hi' ? 'मुख्य आकर्षण' : 'Event highlights'}
        >
          <div className="mela-marquee-track text-xs sm:text-sm font-extrabold tracking-wide">
            {[...(lang === 'hi' ? MARQUEE_HI : MARQUEE_EN), ...(lang === 'hi' ? MARQUEE_HI : MARQUEE_EN)].map(
              (item, i) => (
                <span key={`${item}-${i}`} className="inline-flex items-center whitespace-nowrap px-4">
                  <span>{item}</span>
                  <span className="ml-8 w-1.5 h-1.5 rotate-45 bg-maroon/75 inline-block" aria-hidden="true" />
                </span>
              )
            )}
          </div>
        </div>
      )}

      {/* Vibrant Gold-Tinted 4-Column Summary Strip with Count-Up Animation */}
      {edition === 'raipur' && (
        <div className="bg-parchment">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-4 divide-x divide-linen text-center sm:text-left">
            {stats.map((stat, idx) => (
              <ScrollReveal
                key={stat.labelEn}
                variant="up"
                delay={idx * 70}
                duration={550}
                className={`py-4 sm:py-5 px-1.5 sm:px-5 ${idx === 0 ? 'sm:pl-0' : ''} ${idx === 3 ? 'sm:pr-0' : ''}`}
              >
                <p className="font-display font-extrabold text-2xl sm:text-4xl text-maroon tabular-nums leading-none">
                  <AnimatedCounter target={stat.value} />
                </p>
                <p className="mt-1 text-[11px] sm:text-sm font-bold text-ink leading-tight">
                  {lang === 'hi' ? stat.labelHi : stat.labelEn}
                </p>
                <p className="hidden sm:block mt-0.5 text-xs font-medium text-muted tabular-nums">
                  {lang === 'hi' ? stat.detailHi : stat.detailEn}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
