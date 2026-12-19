import { useRef } from 'react';
import {
  ArrowLeft,
  Calendar,
  CalendarDays,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FolderOpen,
  Heart,
  Images,
  MapPin,
  Music,
  Star,
  Trophy,
  Unlock,
  Users,
} from 'lucide-react';
import {
  BILASPUR_COMPETITIONS,
  BILASPUR_GALLERIES,
  BILASPUR_SCHEDULE,
  BILASPUR_SITE_CONFIG,
} from '../data/bilaspurData';
import { isValidExternalUrl } from '../data/dailyAlbums';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';

interface BilaspurSectionProps {
  lang: Language;
  onReturnToRaipur: () => void;
  onToggleLanguage: (lang: Language) => void;
}

const STATS = [
  { icon: CalendarDays, value: '7', label: 'Days of Culture', suffix: '' },
  { icon: Camera, value: '5000', label: 'Photos & Memories', suffix: '+' },
  { icon: Trophy, value: '11', label: 'Competitions', suffix: '' },
  { icon: Unlock, value: '100', label: 'Free Access', suffix: '%' },
];

export function BilaspurSection({
  lang,
  onReturnToRaipur,
  onToggleLanguage,
}: BilaspurSectionProps) {
  const storyScrollRef = useRef<HTMLDivElement>(null);

  const dayGalleries = BILASPUR_GALLERIES.filter((g) => g.id !== 'all-photos');
  const allPhotos = BILASPUR_GALLERIES.find((g) => g.id === 'all-photos');

  const scrollStories = (dir: 'left' | 'right') => {
    storyScrollRef.current?.scrollBy({
      left: dir === 'right' ? 200 : -200,
      behavior: 'smooth',
    });
  };

  const scrollToGalleries = () => {
    document
      .getElementById('bsp-galleries')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen text-[#FFF8E7] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse at top, #3B0808 0%, #1E0404 40%, #0F0202 100%)',
      }}
    >
      {/* ── Edition & Language Switcher Bar ── */}
      <div className="bg-[#0F0202]/95 border-b border-[#C9A227]/30 px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <div className="inline-flex items-center p-1 bg-black/40 border border-[#C9A227]/35 rounded-sm">
            <button
              type="button"
              onClick={onReturnToRaipur}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#FFF8E7] hover:text-[#F0CC5A] rounded-sm whitespace-nowrap cursor-pointer min-h-[34px]"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">{lang === 'hi' ? 'रायपुर' : 'Raipur'}</span>
              <span className="hidden sm:inline">
                {lang === 'hi' ? 'रायपुर 2026 · मुख्य' : 'Raipur 2026 · Main'}
              </span>
            </button>
            <span className="px-3 py-1.5 text-xs font-bold bg-[#C9A227] text-[#1A0404] rounded-sm whitespace-nowrap min-h-[34px] inline-flex items-center">
              <span className="sm:hidden">{lang === 'hi' ? 'बिलासपुर' : 'Bilaspur'}</span>
              <span className="hidden sm:inline">
                {lang === 'hi' ? 'बिलासपुर संस्करण' : 'Bilaspur Edition'}
              </span>
            </span>
          </div>

          <div className="inline-flex items-center p-1 bg-black/40 border border-[#C9A227]/35 rounded-sm shrink-0">
            <button
              type="button"
              onClick={() => onToggleLanguage('hi')}
              className={`px-2.5 py-1.5 text-xs font-bold rounded-sm cursor-pointer min-h-[34px] ${
                lang === 'hi'
                  ? 'bg-[#FFF8E7] text-[#1A0404]'
                  : 'text-[#D4B896] hover:text-[#F0CC5A]'
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              className={`px-2.5 py-1.5 text-xs font-bold rounded-sm cursor-pointer min-h-[34px] ${
                lang === 'en'
                  ? 'bg-[#FFF8E7] text-[#1A0404]'
                  : 'text-[#D4B896] hover:text-[#F0CC5A]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* ── Hero Section (Exact Bilaspur Design) ── */}
      <section className="relative min-h-[82vh] sm:min-h-[88vh] flex flex-col items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bilaspur/hero.png"
            alt="Swadeshi Mela 2026 Bilaspur"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0101]/75 via-[#140303]/55 to-[#1A0404]/98" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0101]/60 via-transparent to-[#0A0101]/40" />
        </div>

        {/* Top gold line */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A227] to-transparent z-10" />

        {/* Ambient glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#C9A227]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#7B1818]/20 blur-[120px] pointer-events-none" />

        {/* Main content */}
        <div className="relative z-10 text-center px-4 w-full max-w-5xl mx-auto pt-14 pb-28 sm:pt-20 sm:pb-32">
          {/* Archive badge */}
          <div className="hero-stagger inline-flex items-center gap-2.5 bg-[#C9A227]/12 border border-[#C9A227]/35 rounded-full px-5 py-2 mb-7 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9A227]" />
            </span>
            <span className="text-[#E0B840] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase">
              Mela Concluded · All Memories Archived
            </span>
          </div>

          {/* Main title */}
          <h1
            className="hero-stagger font-extrabold text-[#FFF8E7] leading-[1.08] mb-3"
            style={{
              fontFamily: '"Noto Sans Devanagari", sans-serif',
              fontSize: 'clamp(3.1rem, 12vw, 7rem)',
              textShadow: '0 8px 40px rgba(0,0,0,0.6)',
              animationDelay: '80ms',
            }}
          >
            <span
              style={{
                background:
                  'linear-gradient(135deg, #F8E090 0%, #C9A227 40%, #F0CC5A 70%, #C9A227 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              स्वदेशी
            </span>
            <br />
            <span className="text-[#FFF8E7]">मेला</span>
          </h1>

          {/* Year + tagline */}
          <div className="hero-stagger" style={{ animationDelay: '160ms' }}>
            <p
              className="font-bold text-[#C9A227] tracking-[0.5em] mb-3"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: 'clamp(1rem, 3vw, 1.6rem)',
              }}
            >
              2 0 2 6
            </p>
            <p className="text-[#D4B896] text-sm sm:text-lg mb-7 tracking-wide">
              {BILASPUR_SITE_CONFIG.tagline} · बिलासपुर
            </p>
          </div>

          {/* Divider */}
          <div
            className="hero-stagger flex items-center justify-center gap-4 mb-7"
            style={{ animationDelay: '220ms' }}
          >
            <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-[#C9A227]/60" />
            <span className="text-[#C9A227] text-base tracking-widest">✦ ✦ ✦</span>
            <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-[#C9A227]/60" />
          </div>

          {/* Event detail chips */}
          <div
            className="hero-stagger flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-9"
            style={{ animationDelay: '280ms' }}
          >
            {[
              { icon: Calendar, text: BILASPUR_SITE_CONFIG.event.dateHindi },
              { icon: MapPin, text: BILASPUR_SITE_CONFIG.event.venueHindi },
              { icon: Clock, text: BILASPUR_SITE_CONFIG.event.timingHindi },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 bg-black/35 backdrop-blur-md border border-[#C9A227]/30 rounded-full px-4 py-2"
              >
                <Icon size={14} className="text-[#C9A227] shrink-0" />
                <span className="text-[#FFF8E7] text-xs sm:text-sm font-medium">
                  {text}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            className="hero-stagger flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ animationDelay: '340ms' }}
          >
            <button
              type="button"
              onClick={scrollToGalleries}
              className="btn-gold-shimmer inline-flex items-center gap-3 bg-[#C9A227] hover:bg-[#E0B840] text-[#1A0404] font-bold px-8 py-3.5 rounded-full text-sm sm:text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-xl shadow-[#C9A227]/25 cursor-pointer"
            >
              <Camera size={19} />
              Explore Photo Galleries
            </button>

            <p className="text-[#D4B896]/85 text-xs">
              {BILASPUR_SITE_CONFIG.event.inauguralHindi}
            </p>
          </div>

          {/* Organizer */}
          <p
            className="hero-stagger mt-9 text-[#D4B896]/70 text-[11px] tracking-[0.12em] uppercase"
            style={{ animationDelay: '400ms' }}
          >
            Organised by &nbsp;
            <span className="text-[#C9A227]/95 font-semibold normal-case">
              {BILASPUR_SITE_CONFIG.organizer.primaryFull}
            </span>
            &nbsp;·&nbsp;
            <span className="normal-case">{BILASPUR_SITE_CONFIG.organizer.secondary}</span>
          </p>
        </div>

        {/* Diya strip */}
        <div className="absolute bottom-0 inset-x-0 h-28 sm:h-32 overflow-hidden z-10 pointer-events-none">
          <img
            src="/assets/bilaspur/diya-bg.png"
            alt="Decorative diyas"
            className="w-full h-full object-cover object-top opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0404] via-[#1A0404]/50 to-transparent" />
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          onClick={scrollToGalleries}
          aria-label="Scroll to galleries"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[#C9A227]/70 hover:text-[#C9A227] transition-colors cursor-pointer"
        >
          <span className="text-[9px] uppercase tracking-[0.25em]">Scroll</span>
          <ChevronDown size={18} className="scroll-cue-bounce" />
        </button>
      </section>

      {/* ── Stats Strip ── */}
      <section className="relative overflow-hidden border-y border-[#C9A227]/35 bg-gradient-to-r from-[#2E0808]/90 via-[#1A0404]/95 to-[#2E0808]/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 divide-x divide-[#C9A227]/15">
          {STATS.map(({ icon: Icon, value, label, suffix }, idx) => (
            <ScrollReveal
              key={label}
              variant="up"
              delay={idx * 65}
              className="flex flex-col items-center justify-center gap-2 py-7 px-4"
            >
              <div className="w-9 h-9 rounded-xl bg-[#C9A227]/10 border border-[#C9A227]/25 flex items-center justify-center">
                <Icon size={16} className="text-[#C9A227]" />
              </div>
              <p
                className="font-black leading-none"
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(1.6rem, 4vw, 2.2rem)',
                  background: 'linear-gradient(135deg, #F8E090, #C9A227)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {value}
                {suffix}
              </p>
              <p className="text-[#D4B896] text-xs text-center font-medium tracking-wide">
                {label}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Thank You Banner ── */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-gradient-to-br from-[#2E0808]/80 via-[#1A0404] to-[#2E0808]/60 border-b border-[#C9A227]/35">
        <ScrollReveal variant="up" className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-[#C9A227]/40 bg-[#C9A227]/10">
            <Star size={12} className="text-[#C9A227] fill-[#C9A227]" />
            <span className="text-[#E0B840] text-xs font-bold tracking-[0.22em] uppercase">
              Swadeshi Mela 2026 — Concluded
            </span>
            <Star size={12} className="text-[#C9A227] fill-[#C9A227]" />
          </div>

          <h2
            className="font-black text-[#FFF8E7] leading-tight mb-3"
            style={{ fontSize: 'clamp(1.9rem, 5vw, 3rem)' }}
          >
            धन्यवाद, बिलासपुर!
          </h2>

          <p
            className="text-[#C9A227] font-semibold mb-6"
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
            }}
          >
            Thank You for Making Swadeshi Mela 2026 Unforgettable
          </p>

          <div className="flex items-center justify-center gap-4 mb-7">
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-[#C9A227]/50" />
            <span className="text-[#C9A227] text-lg">✦ ✦ ✦</span>
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-[#C9A227]/50" />
          </div>

          <p className="text-[#D4B896] text-sm sm:text-base leading-relaxed mb-3">
            स्वदेशी मेला 2026 — 20 से 26 नवंबर तक, 7 यादगार दिन, हजारों अनमोल पल।
            <br />
            आप सभी के उत्साह और प्रेम ने इस मेले को सफल बनाया।
          </p>

          <p className="text-[#D4B896]/80 text-xs sm:text-sm leading-relaxed mb-9">
            Seven days of culture, craft, competition &amp; celebration — every moment is preserved in our galleries. Browse, download and cherish your memories forever.
          </p>

          <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto mb-8">
            {[
              { value: '7', label: 'Days' },
              { value: '8', label: 'Galleries' },
              { value: '11', label: 'Events' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1 bg-[#C9A227]/10 border border-[#C9A227]/25 rounded-2xl py-4"
              >
                <span
                  className="font-black text-3xl leading-none"
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    background: 'linear-gradient(135deg, #F8E090, #C9A227)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {value}
                </span>
                <span className="text-[#D4B896] text-xs font-medium">{label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-[#D4B896]/75 text-xs">
            <span className="inline-flex items-center gap-2">
              <Camera size={13} className="text-[#C9A227]" />
              All memories archived &amp; free to access
            </span>
            <span className="hidden sm:inline text-[#C9A227]/35">·</span>
            <span className="inline-flex items-center gap-1.5">
              Organised with <Heart size={11} className="text-[#9B2222] fill-[#9B2222]" /> by CBMD &amp; स्वदेशी जागरण मंच
            </span>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Day-Wise Photo Galleries ── */}
      <section id="bsp-galleries" className="py-16 md:py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="up" className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-[#C9A227]/10 border border-[#C9A227]/30 rounded-full px-4 py-1.5 mb-5">
              <Images size={13} className="text-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-semibold tracking-[0.2em] uppercase">
                Photo Archive
              </span>
            </div>

            <h2
              className="font-bold text-[#FFF8E7] mb-2"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: 'clamp(1.8rem, 5vw, 3rem)',
              }}
            >
              Day-Wise Galleries
            </h2>
            <p className="text-[#C9A227] text-lg mb-3">फोटो गैलरी</p>
            <p className="text-[#D4B896]/85 text-sm max-w-xl mx-auto leading-relaxed">
              Browse day-wise photo collections. Each card opens directly in Google Drive — free to view, download &amp; share.
            </p>
          </ScrollReveal>

          {/* How-to notice */}
          <div className="mb-9 flex items-start gap-3 bg-[#C9A227]/10 border border-[#C9A227]/25 rounded-2xl p-4 max-w-xl mx-auto">
            <FolderOpen size={16} className="text-[#C9A227] mt-0.5 shrink-0" />
            <p className="text-[#D4B896] text-xs leading-relaxed">
              <span className="text-[#E0B840] font-semibold">How to access: </span>
              Click any gallery card → opens in Google Drive → browse, download or share your favourite moments from Bilaspur Swadeshi Mela 2026.
            </p>
          </div>

          {/* Instagram-style Day Stories Bar */}
          <div className="relative mb-8 group/stories">
            <button
              type="button"
              onClick={() => scrollStories('left')}
              aria-label="Scroll left"
              className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#1A0404]/90 border border-[#C9A227]/40 items-center justify-center opacity-0 group-hover/stories:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronLeft size={15} className="text-[#C9A227]" />
            </button>
            <button
              type="button"
              onClick={() => scrollStories('right')}
              aria-label="Scroll right"
              className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#1A0404]/90 border border-[#C9A227]/40 items-center justify-center opacity-0 group-hover/stories:opacity-100 transition-opacity cursor-pointer"
            >
              <ChevronRight size={15} className="text-[#C9A227]" />
            </button>

            <div
              ref={storyScrollRef}
              className="flex gap-4 sm:gap-5 overflow-x-auto px-2 py-3 scroll-smooth"
            >
              {dayGalleries.map((g) => (
                <a
                  key={`story-${g.id}`}
                  href={g.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 shrink-0 group/story"
                >
                  <div
                    className="p-[2.5px] rounded-full transition-transform duration-200 group-hover/story:scale-105"
                    style={{
                      background:
                        'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
                    }}
                  >
                    <div className="p-[2px] rounded-full bg-[#1A0404]">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#4A0E0E] to-[#2E0808] flex items-center justify-center">
                        <span
                          className="font-black leading-none text-lg"
                          style={{
                            fontFamily: '"Playfair Display", Georgia, serif',
                            background: 'linear-gradient(135deg, #F8E090, #C9A227)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                          }}
                        >
                          {g.day}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[#FFF8E7] max-w-[64px] truncate">
                    {g.title}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </a>
              ))}
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-[#C9A227]/25 to-transparent mb-8" />

          {/* Gallery Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {dayGalleries.map((gallery, idx) => {
              const hasLink = isValidExternalUrl(gallery.driveUrl);
              return (
                <ScrollReveal key={gallery.id} variant="up" delay={(idx % 4) * 55}>
                  <a
                    href={gallery.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${gallery.title} photos on Google Drive`}
                    className="group relative flex flex-col h-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#2A0707]/95 to-[#120202] transition-all duration-300 hover:-translate-y-2 hover:border-[#C9A227]/60 hover:shadow-2xl hover:shadow-[#C9A227]/15"
                  >
                    <div className="relative w-full aspect-[4/3] overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-[#2E0606] via-[#1E0404] to-[#0F0202]">
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-32 h-32 rounded-full blur-3xl bg-[#C9A227]/12" />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute font-black text-[#C9A227] select-none pointer-events-none"
                        style={{
                          fontFamily: '"Playfair Display", Georgia, serif',
                          fontSize: '9rem',
                          lineHeight: 1,
                          opacity: 0.05,
                        }}
                      >
                        {gallery.day}
                      </span>
                      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/60 to-transparent" />
                      <div className="relative z-10 text-center">
                        <p className="text-[#C9A227]/80 text-[10px] font-bold tracking-[0.45em] uppercase mb-1">
                          Day
                        </p>
                        <p
                          className="font-black leading-none"
                          style={{
                            fontFamily: '"Playfair Display", Georgia, serif',
                            fontSize: 'clamp(4rem, 10vw, 5.5rem)',
                            background:
                              'linear-gradient(160deg, #F8E090 0%, #E0B840 50%, #C9A227 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                          }}
                        >
                          {gallery.day}
                        </p>
                        <p className="text-[#D4B896]/70 text-[11px] mt-1 tracking-wide">
                          {gallery.date}
                        </p>
                      </div>
                      {hasLink && (
                        <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ExternalLink size={12} className="text-[#C9A227]" />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col flex-1 p-4 gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[#C9A227] text-[11px] font-semibold">
                          {gallery.dayName}
                        </span>
                        <span className="text-[10px] text-emerald-400 font-medium inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                          Live
                        </span>
                      </div>
                      <h3
                        className="text-[#FFF8E7] font-bold text-lg leading-tight group-hover:text-[#F0CC5A] transition-colors"
                        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                      >
                        {gallery.title}
                      </h3>
                      <p className="text-[#D4B896]/80 text-xs leading-relaxed flex-1">
                        {gallery.culturalProgram}
                      </p>
                      <div className="mt-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-[#C9A227] text-[#1A0404] group-hover:bg-[#E0B840] transition-colors">
                        <span>Open Gallery</span>
                        <ExternalLink size={13} />
                      </div>
                    </div>
                  </a>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Complete Collection Banner */}
          {allPhotos && isValidExternalUrl(allPhotos.driveUrl) && (
            <ScrollReveal variant="scale" className="mt-10">
              <a
                href={allPhotos.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative rounded-2xl overflow-hidden border border-[#C9A227]/45 bg-gradient-to-r from-[#4A0E0E]/85 to-[#2E0808]/95 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 group hover:border-[#C9A227]/80 transition-all"
              >
                <div
                  className="absolute top-0 inset-x-0 h-[2px]"
                  style={{
                    background:
                      'linear-gradient(90deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
                  }}
                />
                <div
                  className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-3xl text-white shadow-xl group-hover:scale-110 transition-transform"
                  style={{
                    background: 'linear-gradient(135deg, #f09433, #dc2743, #bc1888)',
                  }}
                >
                  ✦
                </div>
                <div className="flex-1 text-center md:text-left">
                  <span
                    className="inline-block text-white text-xs font-bold px-3 py-0.5 rounded-full mb-2"
                    style={{
                      background: 'linear-gradient(90deg, #f09433, #dc2743, #bc1888)',
                    }}
                  >
                    Complete Collection
                  </span>
                  <h3
                    className="text-2xl md:text-3xl font-bold text-[#FFF8E7] mb-1 group-hover:text-[#F0CC5A] transition-colors"
                    style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  >
                    All 7 Days — Every Moment
                  </h3>
                  <p className="text-[#D4B896] text-sm">{allPhotos.date}</p>
                </div>
                <div className="shrink-0">
                  <span
                    className="inline-flex items-center gap-2 text-white font-bold px-6 py-3 rounded-xl transition-opacity group-hover:opacity-90"
                    style={{
                      background: 'linear-gradient(90deg, #f09433, #dc2743, #bc1888)',
                    }}
                  >
                    <span>View All Photos</span>
                    <ExternalLink size={15} />
                  </span>
                </div>
              </a>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* ── Evening Cultural Program ── */}
      <section className="py-16 md:py-24 relative bg-[#0F0202]/85 border-y border-[#C9A227]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="up" className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest text-[#E0B840] mb-2">
              सांस्कृतिक संध्या कार्यक्रम
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#FFF8E7] mb-3"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              Evening Cultural Program
            </h2>
            <p className="text-[#D4B896] text-sm sm:text-base max-w-xl mx-auto">
              Every evening at 7:00 PM — Live performances celebrating India&apos;s rich cultural heritage.
            </p>
          </ScrollReveal>

          <div className="flex justify-center mb-9">
            <div className="inline-flex items-center gap-2 bg-[#C9A227]/15 border border-[#C9A227]/40 rounded-full px-5 py-2">
              <Music size={15} className="text-[#C9A227]" />
              <span className="text-[#E0B840] font-semibold text-sm">
                समय : संध्या 7:00 बजे
              </span>
            </div>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {BILASPUR_SCHEDULE.map((day, i) => (
              <ScrollReveal key={day.date} variant="up" delay={i * 45}>
                <div className="flex items-start gap-4 bg-gradient-to-r from-[#2E0808]/65 to-[#1A0404]/70 border border-[#C9A227]/25 rounded-2xl p-4 hover:border-[#C9A227]/55 transition-all group">
                  <div className="shrink-0 min-w-[88px]">
                    <div className="bg-gradient-to-br from-[#6B1414] to-[#3B0808] border border-[#C9A227]/35 rounded-xl px-3 py-2 text-center">
                      <p className="text-[#F0CC5A] font-bold text-sm tabular-nums">
                        {day.date}
                      </p>
                      <p className="text-[#D4B896] text-xs">{day.dayName}</p>
                    </div>
                  </div>
                  <div className="flex-1 pt-1 space-y-1">
                    {day.program.map((prog) => (
                      <div key={prog} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] shrink-0" />
                        <p className="text-[#FFF8E7] text-sm font-medium group-hover:text-[#F0CC5A] transition-colors">
                          {prog}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Competitions ── */}
      <section className="py-16 md:py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="up" className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest text-[#E0B840] mb-2">
              प्रतियोगिताएँ
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#FFF8E7] mb-3"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              Competitions
            </h2>
            <p className="text-[#D4B896] text-sm sm:text-base max-w-xl mx-auto">
              Multiple exciting competitions across all days — open to all ages. Win prizes and celebrate India&apos;s talent!
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BILASPUR_COMPETITIONS.map((comp, i) => (
              <ScrollReveal key={`${comp.name}-${comp.date}`} variant="up" delay={(i % 3) * 55}>
                <div className="h-full bg-gradient-to-br from-[#2E0808]/75 to-[#1A0404]/85 border border-[#C9A227]/25 rounded-2xl p-4 hover:border-[#C9A227]/55 transition-all group">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-[#C9A227]/15 border border-[#C9A227]/35 flex items-center justify-center shrink-0">
                      <Trophy size={16} className="text-[#C9A227]" />
                    </div>
                    <h3 className="font-bold text-[#FFF8E7] text-sm leading-tight pt-1 group-hover:text-[#F0CC5A] transition-colors">
                      {comp.name}
                    </h3>
                  </div>
                  <div className="space-y-1.5 pl-12 text-xs text-[#D4B896]">
                    <div className="flex items-center gap-2">
                      <Calendar size={12} className="text-[#C9A227] shrink-0" />
                      <span>{comp.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={12} className="text-[#C9A227] shrink-0" />
                      <span>{comp.time}</span>
                    </div>
                    {(comp.ageGroup || comp.note) && (
                      <div className="flex items-start gap-2">
                        <Users size={12} className="text-[#C9A227] mt-0.5 shrink-0" />
                        <span>{comp.ageGroup || comp.note}</span>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Key Organizers ── */}
      <section className="py-12 border-t border-[#C9A227]/20 bg-[#140303]/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[#C9A227] text-xs uppercase tracking-widest mb-6 font-semibold">
            Key Organizers · प्रमुख आयोजनकर्ता
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {BILASPUR_SITE_CONFIG.keyOrganizers.map((person) => (
              <div
                key={`${person.role}-${person.name}`}
                className="bg-[#2E0808]/60 border border-[#C9A227]/20 rounded-xl p-4 text-center"
              >
                <p className="text-[#E0B840] text-[11px] font-semibold">
                  {person.role}
                </p>
                <p className="text-[#FFF8E7] font-bold text-sm sm:text-base mt-1">
                  {person.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Exact Bilaspur Footer with All Sponsors & Partner Links ── */}
      <footer className="relative overflow-hidden bg-[#0F0202] border-t border-[#C9A227]/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A227] to-[#E0B840] flex items-center justify-center">
                  <Camera size={18} className="text-[#1A0404]" />
                </div>
                <div>
                  <p className="font-bold text-[#F0CC5A] text-base leading-tight">
                    स्वदेशी मेला
                  </p>
                  <p className="text-[11px] text-[#D4B896] tracking-wider uppercase">
                    2026 · Photo Archive
                  </p>
                </div>
              </div>
              <p className="text-[#D4B896] text-sm leading-relaxed">
                {BILASPUR_SITE_CONFIG.event.dateHindi} • {BILASPUR_SITE_CONFIG.event.venueHindi}
              </p>
              <p className="text-[#D4B896] text-xs mt-2 italic">
                &ldquo;{BILASPUR_SITE_CONFIG.tagline}&rdquo;
              </p>
            </div>

            {/* Event Details */}
            <div>
              <h3 className="text-[#C9A227] font-semibold text-sm uppercase tracking-wider mb-4">
                Event Details
              </h3>
              <ul className="space-y-3 text-sm text-[#D4B896]">
                <li className="flex items-start gap-2">
                  <Calendar size={15} className="text-[#C9A227] mt-0.5 shrink-0" />
                  <span>{BILASPUR_SITE_CONFIG.event.dateHindi}</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={15} className="text-[#C9A227] mt-0.5 shrink-0" />
                  <span>{BILASPUR_SITE_CONFIG.event.venueHindi}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock size={15} className="text-[#C9A227] mt-0.5 shrink-0" />
                  <span>{BILASPUR_SITE_CONFIG.event.timingHindi}</span>
                </li>
              </ul>
            </div>

            {/* Organised By */}
            <div>
              <h3 className="text-[#C9A227] font-semibold text-sm uppercase tracking-wider mb-4">
                Organised By
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="text-[#FFF8E7] font-semibold">
                    {BILASPUR_SITE_CONFIG.organizer.primaryFull}
                  </span>
                  <p className="text-[#D4B896] text-xs">
                    {BILASPUR_SITE_CONFIG.organizer.primary}
                  </p>
                </li>
                <li className="text-[#D4B896]">
                  {BILASPUR_SITE_CONFIG.organizer.secondary}
                </li>
                <li className="text-[#D4B896]">
                  {BILASPUR_SITE_CONFIG.organizer.tertiary}
                </li>
              </ul>
            </div>
          </div>

          {/* Sponsors Row */}
          <div className="border-t border-[#C9A227]/15 pt-8 mb-8">
            <p className="text-center text-[#C9A227] text-xs uppercase tracking-widest mb-5 font-semibold">
              Sponsors &amp; Partners
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6">
              {BILASPUR_SITE_CONFIG.sponsors.map((s) => (
                <div key={s.name} className="text-center">
                  <span className="text-[#FFF8E7] font-bold text-sm">{s.name}</span>
                  <p className="text-[#D4B896] text-[10px]">
                    {s.type === 'sponsor'
                      ? 'Sponsor'
                      : s.type === 'digital-media'
                        ? 'Digital Media Partner'
                        : 'Supported By'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Developer Bilaspur & Local News Bilaspur Links */}
          <div className="border-t border-[#C9A227]/15 pt-8 mb-8">
            <p className="text-center text-[#C9A227] text-xs uppercase tracking-widest mb-5 font-semibold">
              Powered &amp; Presented By
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={BILASPUR_SITE_CONFIG.developerBilaspur.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 bg-[#C9A227]/10 hover:bg-[#C9A227]/18 border border-[#C9A227]/30 hover:border-[#C9A227]/65 rounded-2xl p-4 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#C9A227] to-[#E0B840] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <span className="text-[#1A0404] font-black text-lg">DB</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#FFF8E7] font-bold text-sm group-hover:text-[#F0CC5A] transition-colors">
                    {BILASPUR_SITE_CONFIG.developerBilaspur.name}
                  </p>
                  <p className="text-[#D4B896] text-xs">
                    {BILASPUR_SITE_CONFIG.developerBilaspur.tagline}
                  </p>
                </div>
                <span className="text-[#C9A227] text-lg opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                  →
                </span>
              </a>

              <a
                href={BILASPUR_SITE_CONFIG.localNews.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 bg-[#C9A227]/10 hover:bg-[#C9A227]/18 border border-[#C9A227]/30 hover:border-[#C9A227]/65 rounded-2xl p-4 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#9B2222] to-[#6B1414] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-[#C9A227]/35">
                  <span className="text-[#F0CC5A] font-black text-sm">LN</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#FFF8E7] font-bold text-sm group-hover:text-[#F0CC5A] transition-colors">
                    {BILASPUR_SITE_CONFIG.localNews.name}
                  </p>
                  <p className="text-[#D4B896] text-xs">
                    {BILASPUR_SITE_CONFIG.localNews.tagline}
                  </p>
                </div>
                <span className="text-[#C9A227] text-lg opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Original Site Link + Switch Back to Raipur */}
          <div className="border-t border-[#C9A227]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D4B896]">
            <p>© 2026 Swadeshi Mela, Bilaspur. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={BILASPUR_SITE_CONFIG.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C9A227] hover:underline inline-flex items-center gap-1"
              >
                memories.developerbilaspur.in
                <ExternalLink size={11} />
              </a>
              <button
                type="button"
                onClick={onReturnToRaipur}
                className="text-[#FFF8E7] underline underline-offset-4 hover:text-[#F0CC5A] cursor-pointer"
              >
                {lang === 'hi' ? 'रायपुर 2026 पर लौटें' : 'Back to Raipur 2026'}
              </button>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-[#D4B896]/80 flex items-center justify-center gap-1">
            Made with <Heart size={12} className="text-[#9B2222] fill-[#9B2222]" /> by{' '}
            <a
              href={BILASPUR_SITE_CONFIG.developerBilaspur.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A227] hover:underline"
            >
              Developer Bilaspur
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
