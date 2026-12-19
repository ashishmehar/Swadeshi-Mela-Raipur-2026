import {
  RAIPUR_CULTURAL_EVENINGS,
  RAIPUR_PROVINCIAL_GATHERINGS,
  RAIPUR_SEMINARS,
} from '../data/raipurData';
import {
  DiamondBorderStrip,
  FlourishDivider,
  RibbonBanner,
} from './BrochureOrnaments';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';

interface CulturalSectionProps {
  lang: Language;
}

export function CulturalSection({ lang }: CulturalSectionProps) {
  return (
    <section id="cultural" className="py-10 sm:py-14 lg:py-20 bg-parchment/60 border-b border-linen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Ornate Brochure-Style Cultural Evenings Sheet */}
        <div className="bg-ivory border border-maroon/40 rounded-sm overflow-hidden">
          <DiamondBorderStrip />

          <div className="px-4 sm:px-8 lg:px-10 py-7 sm:py-10">
            <ScrollReveal variant="up" className="text-center">
              <RibbonBanner size="lg">
                {lang === 'hi' ? 'सांस्कृतिक संध्या कार्यक्रम' : 'Cultural Evening Programs'}
              </RibbonBanner>
              <p className="mt-2.5 text-xs sm:text-sm text-muted tabular-nums">
                {lang === 'hi'
                  ? '18/12/2026 से 25/12/2026 · मुख्य मंच कार्यक्रम · रायपुर'
                  : '18/12/2026 to 25/12/2026 · Main Stage Schedule · Raipur'}
              </p>
            </ScrollReveal>

            {/* Deep Maroon Printed Panel with Gold Date Headings & Crisp White Inset Boxes */}
            <div className="mt-6 sm:mt-8 bg-gradient-to-b from-[#A02B25] via-[#7E1E1E] to-[#5E1616] p-4 sm:p-8 rounded-sm border border-maroon-deep">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {RAIPUR_CULTURAL_EVENINGS.map((eve, idx) => (
                  <ScrollReveal
                    key={eve.id}
                    variant="up"
                    delay={(idx % 3) * 75}
                    duration={550}
                    className="flex flex-col"
                  >
                  <article className="flex flex-col flex-1 text-center">
                    <div className="text-[#F1CE7B] font-semibold text-sm sm:text-base tracking-wide tabular-nums mb-2">
                      <span>{eve.dateLabel}</span>
                      <span className="mx-2 opacity-70" aria-hidden="true">|</span>
                      <span>{eve.day}</span>
                    </div>

                    <div className="mela-interactive-card flex-1 bg-ivory text-ink px-4 py-4 rounded-[2px] border border-[#E6C587]/60 flex flex-col justify-center">
                      {eve.highlights.map((line, lineIdx) => (
                        <div key={line}>
                          {lineIdx > 0 && (
                            <hr
                              aria-hidden="true"
                              className="my-2 border-0 border-t border-dotted border-maroon/45"
                            />
                          )}
                          <p className="text-sm sm:text-[15px] font-semibold leading-snug text-ink">
                            {line}
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                  </ScrollReveal>
                ))}

                {/* 9th balanced architectural note card on 3-column desktop */}
                <div className="hidden lg:flex flex-col justify-end">
                  <div className="text-[#F1CE7B] font-semibold text-sm tracking-wide text-center mb-2">
                    {lang === 'hi' ? 'आयोजन संदेश' : 'Program Note'}
                  </div>
                  <div className="flex-1 bg-maroon-deep/55 border border-[#E6C587]/45 px-5 py-4 flex flex-col justify-center text-center text-ivory">
                    <p className="font-display text-xl leading-snug">
                      {lang === 'hi'
                        ? 'लोककला, संगीत, नृत्य और स्वदेशी परंपरा का संगम'
                        : 'A Celebration of Folk Art, Music & Heritage'}
                    </p>
                    <p className="mt-2 text-xs text-ivory/80 leading-relaxed">
                      {lang === 'hi'
                        ? 'सभी सांस्कृतिक संध्या कार्यक्रम रायपुर मुख्य मंच पर आयोजित होंगे।'
                        : 'All evening programs take place on the Raipur main stage.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <FlourishDivider className="my-10" />

            {/* Two-column Provincial Cultural Gatherings & Seminars matching the printed flyer bottom */}
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: प्रांतीय सांस्कृतिक समागम */}
              <ScrollReveal variant="left" className="lg:col-span-6">
                <div className="flex justify-center mb-6">
                  <RibbonBanner size="md">
                    {lang === 'hi' ? 'प्रांतीय सांस्कृतिक समागम' : 'Provincial Cultural Gatherings'}
                  </RibbonBanner>
                </div>

                <div className="border-t border-b border-maroon/25 divide-y divide-linen">
                  {RAIPUR_PROVINCIAL_GATHERINGS.map((item) => (
                    <div
                      key={item.id}
                      className="py-3.5 px-2 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="text-sm sm:text-base font-semibold text-ink tabular-nums">
                        <span className="text-maroon">{item.dateLabel}</span>
                        <span className="mx-2 text-brass" aria-hidden="true">|</span>
                        <span>{item.day}</span>
                      </div>
                      <p className="text-base font-bold text-ink">
                        {item.community}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Right: संगोष्ठी */}
              <ScrollReveal variant="right" delay={100} className="lg:col-span-6">
                <div className="flex justify-center mb-6">
                  <RibbonBanner size="md">
                    {lang === 'hi' ? 'संगोष्ठी' : 'Symposium & Seminars'}
                  </RibbonBanner>
                </div>

                <div className="border border-maroon/35 rounded-sm overflow-hidden divide-y divide-maroon/25 bg-ivory">
                  {RAIPUR_SEMINARS.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-stretch"
                    >
                      <div className="w-24 sm:w-28 bg-gradient-to-b from-[#9E2B25] to-[#6B1818] text-ivory px-3 py-4 flex items-center justify-center gap-1.5 shrink-0">
                        <span className="font-display text-3xl leading-none tabular-nums">
                          {session.dayNumber}
                        </span>
                        <span className="text-[11px] font-medium leading-tight text-ivory/95">
                          {session.monthYear}
                        </span>
                      </div>
                      <div className="px-5 py-4 flex items-center flex-1">
                        <p className="text-base sm:text-lg font-bold text-maroon leading-snug">
                          {session.topic}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>

          <DiamondBorderStrip />
        </div>
      </div>
    </section>
  );
}
