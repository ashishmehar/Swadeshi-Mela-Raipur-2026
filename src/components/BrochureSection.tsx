import { Eye } from 'lucide-react';
import {
  RAIPUR_BROCHURES,
  RAIPUR_COMMITTEE_GROUPS,
  RAIPUR_CULTURAL_EVENINGS,
  RAIPUR_GUEST_GROUPS,
  RAIPUR_HOSTS,
  RAIPUR_OFFICE_BEARERS,
  RAIPUR_SEMINARS,
  type BrochureSheet,
} from '../data/raipurData';
import {
  CornerFiligree,
  DiamondBorderStrip,
  FlourishDivider,
  RibbonBanner,
} from './BrochureOrnaments';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';

interface BrochureSectionProps {
  lang: Language;
  onOpenBrochureIndex: (index: number) => void;
}

function SheetMiniPreview({ id }: { id: BrochureSheet['id'] }) {
  if (id === 'guests') {
    const sample = RAIPUR_GUEST_GROUPS[0].members;
    return (
      <div className="relative w-full h-full bg-ivory flex flex-col justify-between overflow-hidden">
        <DiamondBorderStrip />
        <div className="relative flex-1 px-4 py-4 flex flex-col justify-between">
          <CornerFiligree position="bl" className="absolute bottom-1 left-1 w-9 h-9 opacity-75" />
          <CornerFiligree position="br" className="absolute bottom-1 right-1 w-9 h-9 opacity-75" />
          <div className="text-center">
            <p className="font-display text-xl text-[#1D2D5A]">आमंत्रित अतिथिगण</p>
            <FlourishDivider className="mt-1.5" />
          </div>
          <div className="grid grid-cols-2 border-t border-maroon/25 my-2">
            {sample.map((g, i) => (
              <div
                key={g.name}
                className={`py-2.5 px-1.5 text-center border-b border-maroon/20 ${
                  i % 2 === 0 ? 'border-r border-maroon/25' : ''
                }`}
              >
                <p className="font-display text-[11px] leading-tight text-ink">{g.name}</p>
                <p className="text-[9px] text-muted mt-0.5 line-clamp-2">{g.designation}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="font-display text-sm text-ink">आप सादर आमंत्रित है</p>
          </div>
        </div>
        <div className="bg-maroon text-ivory px-3 py-2 text-[9px] text-center truncate">
          विनीत: {RAIPUR_HOSTS.slice(0, 3).map((h) => h.name).join(' · ')}
        </div>
      </div>
    );
  }

  if (id === 'programs') {
    return (
      <div className="w-full h-full bg-ivory flex flex-col justify-between overflow-hidden">
        <DiamondBorderStrip />
        <div className="flex-1 px-3 py-3 flex flex-col justify-between gap-2">
          <div className="text-center">
            <span className="inline-block bg-maroon text-ivory text-[10px] font-semibold px-3 py-0.5">
              प्रतियोगिताएँ · 17 स्पर्धाएँ
            </span>
          </div>

          <div className="bg-maroon p-2.5 rounded-[2px] grid grid-cols-2 gap-1.5">
            {RAIPUR_CULTURAL_EVENINGS.slice(0, 4).map((e) => (
              <div key={e.id} className="text-center">
                <p className="text-[8px] font-semibold text-[#F1CE7B] tabular-nums">
                  {e.dateLabel} | {e.day}
                </p>
                <div className="bg-ivory text-ink text-[8px] font-semibold px-1.5 py-1 mt-0.5 line-clamp-2 leading-tight">
                  {e.highlights[0]}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="border border-linen p-2 bg-parchment/40">
              <p className="text-[9px] font-bold text-maroon text-center border-b border-linen pb-1">
                प्रांतीय समागम
              </p>
              <p className="text-[8px] text-ink mt-1 leading-relaxed">
                उड़िया · पंजाबी · बंगाली · महाराष्ट्रीयन · राजस्थानी · केरला · आंध्रा
              </p>
            </div>
            <div className="border border-linen p-2 bg-parchment/40">
              <p className="text-[9px] font-bold text-maroon text-center border-b border-linen pb-1">
                संगोष्ठी
              </p>
              <div className="mt-1 space-y-1">
                {RAIPUR_SEMINARS.slice(0, 2).map((s) => (
                  <p key={s.id} className="text-[8px] text-ink truncate">
                    <span className="font-bold text-maroon">{s.dayNumber} दि.:</span> {s.topic}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
        <DiamondBorderStrip />
      </div>
    );
  }

  const patrons = RAIPUR_COMMITTEE_GROUPS[0].members.slice(0, 6);
  return (
    <div className="w-full h-full bg-ivory flex flex-col justify-between overflow-hidden">
      <DiamondBorderStrip />
      <div className="flex-1 px-3 py-3 flex flex-col gap-2">
        <p className="text-center font-display text-base text-maroon">
          स्वदेशी मेला आयोजन समिति
        </p>
        <div className="flex-1 grid grid-cols-12 gap-2">
          <div className="col-span-5 bg-maroon text-ivory p-2 rounded-[2px]">
            <p className="text-[9px] font-semibold text-[#F1CE7B] border-b border-ivory/25 pb-1">
              संरक्षक मंडल
            </p>
            <ul className="mt-1.5 space-y-1 text-[8px] leading-tight">
              {patrons.map((p) => (
                <li key={p} className="truncate">{p}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-7 flex flex-col justify-between">
            <div className="space-y-1.5">
              {RAIPUR_OFFICE_BEARERS.slice(0, 4).map((b) => (
                <div key={b.role} className="border-b border-linen pb-1">
                  <p className="text-[7px] font-bold text-maroon">{b.role}</p>
                  <p className="text-[9px] font-semibold text-ink truncate">{b.name}</p>
                </div>
              ))}
            </div>
            <p className="text-[8px] text-muted pt-1">
              महिला समिति · सदस्य · सीबीएमडी एवं संगवारी टीम
            </p>
          </div>
        </div>
      </div>
      <DiamondBorderStrip />
    </div>
  );
}

export function BrochureSection({ lang, onOpenBrochureIndex }: BrochureSectionProps) {
  return (
    <section id="brochures" className="py-10 sm:py-14 lg:py-20 bg-parchment/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up" className="text-center pb-7 sm:pb-10">
          <RibbonBanner size="lg">
            {lang === 'hi' ? 'डिजिटल आमंत्रण पत्रक' : 'Digital Invitation Sheets'}
          </RibbonBanner>
          <p className="mt-2.5 text-xs sm:text-sm text-muted max-w-xl mx-auto leading-relaxed">
            {lang === 'hi'
              ? 'तीनों आधिकारिक पत्रकों को पूर्ण रूप से कोड में पुनः डिज़ाइन किया गया है — बड़ा कर देखने या प्रिंट करने के लिए किसी भी पत्रक पर क्लिक करें।'
              : 'All three printed brochure sheets are recreated cleanly in code with crisp typography and SVG borders. Click any sheet to inspect or print.'}
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {RAIPUR_BROCHURES.map((doc, idx) => (
            <ScrollReveal key={doc.id} variant="up" delay={idx * 90}>
            <figure className="flex flex-col">
              <button
                type="button"
                onClick={() => onOpenBrochureIndex(idx)}
                className="group relative aspect-[3/4] w-full bg-ivory border-2 border-maroon/45 overflow-hidden text-left cursor-pointer transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
              >
                <SheetMiniPreview id={doc.id} />

                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-95 flex items-end justify-end">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-ivory text-maroon rounded-sm">
                    <Eye className="w-3.5 h-3.5" />
                    {lang === 'hi' ? 'पूर्ण पत्रक खोलें' : 'Open Sheet'}
                  </span>
                </div>
              </button>

              <figcaption className="mt-3">
                <p className="text-xs font-semibold text-brass tabular-nums">
                  {doc.sheetNumber}
                </p>
                <p className="text-sm font-bold text-ink mt-0.5">
                  {lang === 'hi' ? doc.titleHi : doc.titleEn}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {lang === 'hi' ? doc.captionHi : doc.captionEn}
                </p>
              </figcaption>
            </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
