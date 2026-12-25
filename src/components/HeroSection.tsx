import { useRef, type MouseEvent, type PointerEvent } from 'react';
import { ArrowDownRight, Calendar, ChevronDown, MapPin, ScanFace } from 'lucide-react';
import {
  RAIPUR_COMPETITIONS,
  RAIPUR_CULTURAL_EVENINGS,
  RAIPUR_META,
  RAIPUR_PROVINCIAL_GATHERINGS,
  RAIPUR_SEMINARS,
} from '../data/raipurData';
import { DiamondBorderStrip } from './BrochureOrnaments';
import type { Edition, Language } from './Header';
import { ScrollReveal } from './ScrollReveal';
import { AnimatedCounter } from './AnimatedCounter';
import { MelaVibesBackdrop, type MelaFireworksHandle } from './MelaVibesBackdrop';

interface HeroSectionProps {
  lang: Language;
  edition: Edition;
  liveAlbumCount: number;
  onSelectEdition: (edition: Edition) => void;
  onToggleLanguage: (lang: Language) => void;
  onOpenFindYourself: () => void;
}

const QUICK_LINKS = [
  { id: 'photos', labelHi: 'फ़ोटो', labelEn: 'Photos' },
  { id: 'cultural', labelHi: 'कार्यक्रम', labelEn: 'Events' },
  { id: 'competitions', labelHi: 'प्रतियोगिताएँ', labelEn: 'Contests' },
  { id: 'guests', labelHi: 'अतिथिगण', labelEn: 'Guests' },
];

const MARQUEE_HI = [
  'सफलतापूर्वक संपन्न · 18–25 दिसंबर 2026',
  'हृदय से धन्यवाद रायपुर!',
  'सभी 8 दिनों के फ़ोटो एल्बम उपलब्ध',
  'Ashish AI Bot से अपनी फ़ोटो खोजें',
  '17 प्रतियोगिताएँ एवं वॉयस ऑफ रायपुर',
  '7 प्रांतीय समाज समागम',
  'साइंस कॉलेज मैदान, रायपुर',
  'फिर मिलेंगे स्वदेशी मेला 2027 में',
];

const MARQUEE_EN = [
  'Successfully Concluded · 18–25 Dec 2026',
  'Heartfelt Thank You, Raipur!',
  'All 8 Daily Photo Albums Live',
  'Find Yourself with Ashish AI Bot',
  '17 Competitions & Voice of Raipur',
  '7 Provincial Gatherings',
  'Science College Ground, Raipur',
  'See You at Swadeshi Mela 2027',
];

export function HeroSection({
  lang,
  edition,
  liveAlbumCount,
  onSelectEdition,
  onToggleLanguage,
  onOpenFindYourself,
}: HeroSectionProps) {
  const fireworksRef = useRef<MelaFireworksHandle | null>(null);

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
      detailHi: liveAlbumCount > 0 ? `सभी ${liveAlbumCount} उपलब्ध` : '18–25 दिसंबर',
      detailEn: liveAlbumCount > 0 ? `All ${liveAlbumCount} live` : 'Dec 18–25',
    },
    {
      value: RAIPUR_COMPETITIONS.length,
      labelHi: 'प्रतियोगिताएँ',
      labelEn: 'Competitions',
      detailHi: 'सफलतापूर्वक संपन्न',
      detailEn: 'Concluded',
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
        <MelaVibesBackdrop ref={fireworksRef} fastWheel={false} />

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
            <div className="pt-5 sm:pt-8 lg:pt-10 max-w-3xl">
              <div className="min-w-0 flex flex-col justify-between">
                <div>
                  <p
                    className="hero-stagger text-xs sm:text-sm font-bold text-gold tracking-wide"
                    style={{ animationDelay: '50ms' }}
                  >
                    {lang === 'hi'
                      ? `सफलतापूर्वक संपन्न · ${RAIPUR_META.organizerHi}`
                      : `Successfully Concluded · ${RAIPUR_META.organizerEn}`}
                  </p>

                  <h1
                    className="hero-stagger mt-2.5 sm:mt-4 font-display font-extrabold text-[32px] sm:text-5xl lg:text-6xl leading-[1.15] text-ivory [text-wrap:balance] [text-shadow:0_2px_18px_rgba(38,5,5,0.78)]"
                    style={{ animationDelay: '120ms' }}
                  >
                    {lang === 'hi' ? (
                      <>
                        धन्यवाद रायपुर —{' '}
                        <span className="text-gold">स्वदेशी मेला 2026</span>
                      </>
                    ) : (
                      <>
                        Thank You, Raipur —{' '}
                        <span className="text-gold">Swadeshi Mela 2026</span>
                      </>
                    )}
                  </h1>

                  <p
                    className="hero-stagger mt-3 sm:mt-5 max-w-2xl text-sm sm:text-lg font-medium leading-relaxed text-ivory/90"
                    style={{ animationDelay: '190ms' }}
                  >
                    {lang === 'hi'
                      ? 'आठ अविस्मरणीय दिवस अब स्मृतियों एवं फ़ोटो आर्काइव के रूप में सुरक्षित हैं। सभी 8 दिनों के Google Drive एल्बम देखें, Ashish AI Bot से अपनी फ़ोटो खोजें और सांस्कृतिक कार्यक्रमों की झलकियाँ फिर से संजोएँ।'
                      : 'Eight unforgettable days are now preserved as a memories archive. Browse all 8 daily Google Drive albums, find your portraits with Ashish AI Bot, and revisit every cultural evening and competition.'}
                  </p>

                  {/* Bold High-Contrast Concluded Venue & Dates Block */}
                  <div
                    className="hero-stagger mt-4 pt-3.5 border-t border-ivory/20 grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-ivory [text-shadow:0_2px_10px_rgba(38,5,5,0.92)]"
                    style={{ animationDelay: '260ms' }}
                  >
                    <p className="flex items-start gap-2 tabular-nums">
                      <Calendar className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>
                        {lang === 'hi'
                          ? `${RAIPUR_META.dateRangeHi} · 8 दिवसीय आयोजन संपन्न`
                          : `${RAIPUR_META.dateRangeEn} · 8-Day Festival Concluded`}
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>
                        {lang === 'hi'
                          ? `${RAIPUR_META.venueHi} · स्मृति आर्काइव`
                          : `${RAIPUR_META.venueEn} · Memories Archive`}
                      </span>
                    </p>
                  </div>
                </div>

                {/* High-Contrast Marigold Gold Primary CTA */}
                <div
                  className="hero-stagger mt-5 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5"
                  style={{ animationDelay: '330ms' }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('photos')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="btn-gold-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 min-h-[48px] text-sm font-extrabold text-[#3A0C0C] bg-gold hover:bg-[#F7C95F] active:scale-[0.98] transition-all duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer shadow-md"
                  >
                    {lang === 'hi' ? 'सभी 8 दिनों के एल्बम देखें' : 'Browse All 8 Day Albums'}
                    <ArrowDownRight className="w-4 h-4 shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenFindYourself}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 min-h-[48px] text-sm font-extrabold text-ivory bg-black/30 hover:bg-ivory hover:text-maroon border-2 border-gold/80 active:scale-[0.98] transition-all duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer shadow-md"
                  >
                    <ScanFace className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {lang === 'hi' ? 'अपनी फ़ोटो खोजें' : 'Find Yourself'}
                  </button>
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
                  {lang === 'hi'
                    ? 'आप सभी आगंतुकों, कलाकारों एवं स्वयंसेवकों का हृदय से आभार'
                    : 'Heartfelt gratitude to every visitor, artist & volunteer'}
                  <span className="font-sans text-sm font-medium text-ivory/80 ml-3">
                    {lang === 'hi'
                      ? '— फिर मिलेंगे, स्वदेशी मेला रायपुर 2027'
                      : '— See you next year, Swadeshi Mela Raipur 2027'}
                  </span>
                </p>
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
