import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Printer, X } from 'lucide-react';
import {
  RAIPUR_BROCHURES,
  RAIPUR_COMMITTEE_GROUPS,
  RAIPUR_COMPETITIONS,
  RAIPUR_CULTURAL_EVENINGS,
  RAIPUR_GUEST_GROUPS,
  RAIPUR_HOSTS,
  RAIPUR_META,
  RAIPUR_OFFICE_BEARERS,
  RAIPUR_PROVINCIAL_GATHERINGS,
  RAIPUR_SEMINARS,
  type BrochureSheet,
} from '../data/raipurData';
import {
  CompetitionEmblem,
  CornerFiligree,
  DiamondBorderStrip,
  FlourishDivider,
  RibbonBanner,
  SkewedTitleBar,
} from './BrochureOrnaments';
import type { Language } from './Header';

interface BrochureLightboxProps {
  lang: Language;
  index: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

function FullPatrakSheet({ id, lang }: { id: BrochureSheet['id']; lang: Language }) {
  if (id === 'guests') {
    const topGroups = RAIPUR_GUEST_GROUPS.slice(0, 3);
    const boards = RAIPUR_GUEST_GROUPS[3];
    return (
      <div className="bg-ivory text-ink border-2 border-maroon/60 max-w-4xl w-full mx-auto overflow-hidden">
        <DiamondBorderStrip />
        <div className="relative px-6 sm:px-10 pt-10 pb-8">
          <CornerFiligree position="bl" className="absolute bottom-2 left-2 opacity-85" />
          <CornerFiligree position="br" className="absolute bottom-2 right-2 opacity-85" />

          <div className="text-center">
            <h3 className="font-display text-3xl sm:text-5xl text-[#1D2D5A]">
              आमंत्रित अतिथिगण
            </h3>
            <FlourishDivider className="mt-3 max-w-md mx-auto" />
          </div>

          <div className="mt-8 space-y-6">
            {topGroups.map((group) => (
              <div key={group.id} className="grid sm:grid-cols-2 border-t border-maroon/30">
                {group.members.map((guest, idx) => (
                  <div
                    key={guest.name}
                    className={`py-3.5 px-4 text-center border-b border-maroon/25 ${
                      idx % 2 === 0 ? 'sm:border-r sm:border-maroon/30' : ''
                    }`}
                  >
                    <p className="font-display text-lg sm:text-xl text-ink leading-snug">
                      {guest.name}
                    </p>
                    <p className="text-xs text-ink/85 mt-0.5 leading-snug">
                      {guest.designation}
                    </p>
                    {guest.subRole && (
                      <p className="text-[11px] text-muted">{guest.subRole}</p>
                    )}
                  </div>
                ))}
              </div>
            ))}

            {boards && (
              <div className="pt-2">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center border-b border-linen pb-5">
                  {boards.members.slice(0, 4).map((g) => (
                    <div key={g.name}>
                      <p className="font-display text-base text-[#1D2D5A] leading-snug">{g.name}</p>
                      <p className="text-[11px] text-muted mt-0.5">{g.designation}</p>
                    </div>
                  ))}
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-center pt-5">
                  {boards.members.slice(4).map((g) => (
                    <div key={g.name}>
                      <p className="font-display text-base text-ink leading-snug">{g.name}</p>
                      <p className="text-[11px] text-muted mt-0.5">{g.designation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative z-10 mt-8 text-center">
            <p className="font-display text-3xl text-ink">{RAIPUR_META.invitationHi}</p>
          </div>
        </div>

        <div className="bg-maroon text-ivory px-6 py-4 grid sm:grid-cols-6 gap-4 items-center text-center">
          <div className="text-xs font-bold text-[#F1CE7B] sm:text-left">
            {lang === 'hi' ? 'विनीत :' : 'Hosts :'}
          </div>
          {RAIPUR_HOSTS.map((h) => (
            <div key={h.name} className="sm:border-l sm:border-ivory/25 sm:pl-3">
              <p className="text-xs font-bold">{h.name}</p>
              <p className="text-[10px] text-ivory/85 leading-tight mt-0.5">{h.role}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'programs') {
    return (
      <div className="bg-ivory text-ink border-2 border-maroon/60 max-w-5xl w-full mx-auto overflow-hidden">
        <DiamondBorderStrip />
        <div className="px-5 sm:px-8 py-8 space-y-8">
          <div className="text-center">
            <RibbonBanner size="md">प्रतियोगिताएँ</RibbonBanner>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {RAIPUR_COMPETITIONS.map((c) => (
              <div key={c.id} className="border border-linen bg-ivory overflow-hidden">
                <SkewedTitleBar title={c.title} />
                <div className="p-2.5 flex items-center gap-2.5">
                  <CompetitionEmblem group={c.group} />
                  <div className="text-[11px] leading-snug min-w-0">
                    <p className="font-bold text-ink tabular-nums">
                      {c.dateLabel}, {c.day}
                    </p>
                    <p className="font-semibold text-maroon tabular-nums">{c.time}</p>
                    <p className="text-muted truncate">वर्ग: {c.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <FlourishDivider />

          <div className="text-center">
            <RibbonBanner size="md">सांस्कृतिक संध्या कार्यक्रम</RibbonBanner>
          </div>

          <div className="bg-maroon p-5 rounded-sm grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RAIPUR_CULTURAL_EVENINGS.map((eve) => (
              <div key={eve.id} className="flex flex-col text-center">
                <p className="text-xs font-bold text-[#F1CE7B] tabular-nums mb-1.5">
                  {eve.dateLabel} | {eve.day}
                </p>
                <div className="flex-1 bg-ivory text-ink p-3 text-xs font-semibold leading-snug flex flex-col justify-center gap-1.5">
                  {eve.highlights.map((h, i) => (
                    <span
                      key={h}
                      className={i > 0 ? 'pt-1.5 border-t border-dotted border-maroon/40' : ''}
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 pt-2">
            <div>
              <div className="text-center mb-4">
                <RibbonBanner size="sm">प्रांतीय सांस्कृतिक समागम</RibbonBanner>
              </div>
              <div className="divide-y divide-linen border-y border-maroon/25">
                {RAIPUR_PROVINCIAL_GATHERINGS.map((p) => (
                  <div key={p.id} className="py-2 flex justify-between text-xs sm:text-sm">
                    <span className="font-semibold text-maroon tabular-nums">
                      {p.dateLabel} | {p.day}
                    </span>
                    <span className="font-bold text-ink">{p.community}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-center mb-4">
                <RibbonBanner size="sm">संगोष्ठी</RibbonBanner>
              </div>
              <div className="border border-maroon/30 divide-y divide-maroon/25">
                {RAIPUR_SEMINARS.map((s) => (
                  <div key={s.id} className="flex items-stretch">
                    <div className="w-20 bg-maroon text-ivory flex flex-col items-center justify-center py-2 shrink-0">
                      <span className="font-display text-xl leading-none tabular-nums">{s.dayNumber}</span>
                      <span className="text-[9px]">{s.monthYear}</span>
                    </div>
                    <p className="px-3 py-2 text-xs sm:text-sm font-bold text-maroon flex items-center">
                      {s.topic}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <DiamondBorderStrip />
      </div>
    );
  }

  const patrons = RAIPUR_COMMITTEE_GROUPS.find((g) => g.id === 'patrons');
  const mahila = RAIPUR_COMMITTEE_GROUPS.find((g) => g.id === 'mahila-samiti');
  const rest = RAIPUR_COMMITTEE_GROUPS.filter(
    (g) => g.id !== 'patrons' && g.id !== 'mahila-samiti'
  );

  return (
    <div className="bg-ivory text-ink border-2 border-maroon/60 max-w-5xl w-full mx-auto overflow-hidden">
      <DiamondBorderStrip />
      <div className="px-5 sm:px-8 py-8">
        <div className="text-center mb-6">
          <h3 className="font-display text-3xl sm:text-4xl text-maroon">
            स्वदेशी मेला आयोजन समिति
          </h3>
          <FlourishDivider className="mt-3 max-w-md mx-auto" />
        </div>

        <div className="grid md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-3 space-y-5">
            {patrons && (
              <div className="bg-maroon text-ivory p-4 rounded-sm">
                <p className="font-display text-lg text-[#F1CE7B] pb-1.5 border-b border-ivory/25">
                  {patrons.titleHi}
                </p>
                <ul className="mt-2 space-y-1 text-xs font-medium">
                  {patrons.members.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="space-y-2.5">
              {RAIPUR_OFFICE_BEARERS.map((b) => (
                <div key={b.role} className="pb-2 border-b border-linen">
                  <p className="text-[11px] font-bold text-maroon">{b.role}</p>
                  <p className="text-sm font-bold text-ink">{b.name}</p>
                </div>
              ))}
            </div>
            {mahila && (
              <div>
                <p className="font-display text-lg text-maroon pb-1 border-b border-maroon/25">
                  {mahila.titleHi}
                </p>
                <ul className="mt-2 space-y-1 text-xs font-medium">
                  {mahila.members.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="md:col-span-9 space-y-6 md:border-l md:border-linen md:pl-6">
            {rest.map((g) => (
              <div key={g.id}>
                <p className="font-display text-xl text-maroon pb-1 border-b border-maroon/25">
                  {g.titleHi}
                </p>
                <ul className="mt-2.5 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1 text-xs font-medium">
                  {g.members.map((m) => (
                    <li key={`${g.id}-${m}`}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <DiamondBorderStrip />
    </div>
  );
}

export function BrochureLightbox({
  lang,
  index,
  onClose,
  onChangeIndex,
}: BrochureLightboxProps) {
  useEffect(() => {
    if (index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((index + 1) % RAIPUR_BROCHURES.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + RAIPUR_BROCHURES.length) % RAIPUR_BROCHURES.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [index, onClose, onChangeIndex]);

  if (index === null) return null;
  const active = RAIPUR_BROCHURES[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'hi' ? active.titleHi : active.titleEn}
      className="fixed inset-0 z-50 bg-black/85 flex flex-col patrak-print-root"
      onClick={onClose}
    >
      <div
        className="print:hidden flex items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b border-white/15 bg-black/70 text-ivory"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="text-sm font-semibold">
            {active.sheetNumber}
            <span className="mx-2 opacity-60" aria-hidden="true">·</span>
            {lang === 'hi' ? active.titleHi : active.titleEn}
          </p>
          <p className="text-xs text-ivory/75 tabular-nums">
            {index + 1} / {RAIPUR_BROCHURES.length}
            <span className="mx-2" aria-hidden="true">·</span>
            {lang === 'hi' ? active.captionHi : active.captionEn}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-ivory text-maroon hover:bg-parchment rounded-sm cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{lang === 'hi' ? 'प्रिंट करें' : 'Print'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'hi' ? 'बंद करें' : 'Close'}
            className="w-10 h-10 inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-ivory rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        className="flex-1 relative overflow-auto p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() =>
            onChangeIndex((index - 1 + RAIPUR_BROCHURES.length) % RAIPUR_BROCHURES.length)
          }
          aria-label={lang === 'hi' ? 'पिछला पत्रक' : 'Previous sheet'}
          className="print:hidden hidden xl:inline-flex items-center justify-center w-11 h-11 bg-white/15 hover:bg-white/25 text-ivory rounded-sm fixed left-5 top-1/2 -translate-y-1/2 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="py-2">
          <FullPatrakSheet id={active.id} lang={lang} />
        </div>

        <button
          type="button"
          onClick={() => onChangeIndex((index + 1) % RAIPUR_BROCHURES.length)}
          aria-label={lang === 'hi' ? 'अगला पत्रक' : 'Next sheet'}
          className="print:hidden hidden xl:inline-flex items-center justify-center w-11 h-11 bg-white/15 hover:bg-white/25 text-ivory rounded-sm fixed right-5 top-1/2 -translate-y-1/2 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div
        className="print:hidden flex xl:hidden items-center justify-between px-4 py-3 border-t border-white/15 bg-black/75"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() =>
            onChangeIndex((index - 1 + RAIPUR_BROCHURES.length) % RAIPUR_BROCHURES.length)
          }
          className="px-4 py-2 text-xs font-semibold text-ivory bg-white/15 rounded-sm cursor-pointer"
        >
          {lang === 'hi' ? '← पिछला' : '← Prev'}
        </button>
        <span className="text-xs text-ivory/80 tabular-nums">
          {index + 1} / {RAIPUR_BROCHURES.length}
        </span>
        <button
          type="button"
          onClick={() => onChangeIndex((index + 1) % RAIPUR_BROCHURES.length)}
          className="px-4 py-2 text-xs font-semibold text-ivory bg-white/15 rounded-sm cursor-pointer"
        >
          {lang === 'hi' ? 'अगला →' : 'Next →'}
        </button>
      </div>
    </div>
  );
}
