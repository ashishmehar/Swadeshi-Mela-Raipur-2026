import { useMemo, useState } from 'react';
import { Clock, Search } from 'lucide-react';
import {
  COMPETITION_DAYS,
  RAIPUR_COMPETITIONS,
  type CompetitionItem,
} from '../data/raipurData';
import {
  CompetitionEmblem,
  RibbonBanner,
  SkewedTitleBar,
} from './BrochureOrnaments';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';

interface CompetitionsSectionProps {
  lang: Language;
}

const GROUPS: Array<'all' | CompetitionItem['group']> = [
  'all',
  'कला एवं सृजन',
  'नृत्य एवं संगीत',
  'वेशभूषा एवं शैली',
  'पाककला एवं लेखन',
];

const GROUP_LABELS_EN: Record<'all' | CompetitionItem['group'], string> = {
  all: 'All Categories',
  'कला एवं सृजन': 'Art & Craft',
  'नृत्य एवं संगीत': 'Dance & Music',
  'वेशभूषा एवं शैली': 'Attire & Style',
  'पाककला एवं लेखन': 'Culinary & Essay',
};

export function CompetitionsSection({ lang }: CompetitionsSectionProps) {
  const [selectedDay, setSelectedDay] = useState<string>('all');
  const [selectedGroup, setSelectedGroup] = useState<'all' | CompetitionItem['group']>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RAIPUR_COMPETITIONS.filter((comp) => {
      if (selectedDay !== 'all' && comp.dateKey !== selectedDay) return false;
      if (selectedGroup !== 'all' && comp.group !== selectedGroup) return false;
      if (
        q &&
        !`${comp.title} ${comp.category} ${comp.dateLabel} ${comp.day}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedDay, selectedGroup, query]);

  return (
    <section id="competitions" className="py-10 sm:py-14 lg:py-20 bg-ivory border-b border-linen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up" className="text-center pb-6 sm:pb-8">
          <RibbonBanner size="lg">
            {lang === 'hi' ? 'प्रतियोगिताएँ' : 'Competitions'}
          </RibbonBanner>
          <p className="mt-2.5 text-xs sm:text-sm text-muted tabular-nums">
            {lang === 'hi'
              ? `${filtered.length} / ${RAIPUR_COMPETITIONS.length} प्रतियोगिताएँ · 19–24 दिसंबर 2026`
              : `Showing ${filtered.length} of ${RAIPUR_COMPETITIONS.length} competitions · Dec 19–24, 2026`}
          </p>
        </ScrollReveal>

        {/* Interactive Day Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-linen min-w-0">
          <div
            className="flex items-center gap-1 p-1 bg-parchment border border-linen rounded-sm overflow-x-auto max-w-full min-w-0"
            role="tablist"
            aria-label={lang === 'hi' ? 'तिथि अनुसार फ़िल्टर' : 'Filter by day'}
          >
            {COMPETITION_DAYS.map((day) => {
              const active = selectedDay === day.key;
              return (
                <button
                  key={day.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDay(day.key)}
                  className={`px-3 py-2 text-xs font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-maroon text-ivory'
                      : 'text-ink hover:text-maroon'
                  }`}
                >
                  {lang === 'hi' ? day.labelHi : day.labelEn}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <select
              value={selectedGroup}
              onChange={(e) =>
                setSelectedGroup(e.target.value as 'all' | CompetitionItem['group'])
              }
              aria-label={lang === 'hi' ? 'श्रेणी चुनें' : 'Select category'}
              className="px-3.5 py-2.5 text-sm bg-ivory border border-linen rounded-sm text-ink focus-visible:outline-2 focus-visible:outline-maroon"
            >
              {GROUPS.map((grp) => (
                <option key={grp} value={grp}>
                  {lang === 'hi'
                    ? grp === 'all'
                      ? 'सभी श्रेणियाँ'
                      : grp
                    : GROUP_LABELS_EN[grp]}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'hi' ? 'प्रतियोगिता खोजें...' : 'Search competitions...'
                }
                className="w-full sm:w-56 pl-9 pr-3.5 py-2.5 text-sm bg-ivory border border-linen rounded-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-maroon"
              />
            </div>
          </div>
        </div>

        {/* Brochure-style skewed maroon title cards with inline SVG medallions */}
        {filtered.length > 0 ? (
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((comp, idx) => (
              <article
                key={comp.id}
                style={{ animationDelay: `${Math.min(idx % 6, 5) * 45}ms` }}
                className="card-enter mela-interactive-card bg-ivory border border-linen rounded-sm overflow-hidden flex flex-col justify-between hover:border-maroon/45"
              >
                <SkewedTitleBar title={comp.title} />

                <div className="p-4 flex items-start gap-4">
                  <CompetitionEmblem group={comp.group} />

                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs font-bold text-ink tabular-nums">
                      {comp.dateLabel}, {comp.day}
                    </p>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-maroon tabular-nums">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{comp.time}</span>
                    </p>
                    <p className="text-xs text-muted leading-relaxed pt-1">
                      <span className="font-semibold text-ink">
                        {lang === 'hi' ? 'वर्ग: ' : 'Group: '}
                      </span>
                      {comp.category}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 py-14 text-center border border-linen bg-parchment/40 rounded-sm">
            <p className="text-base font-semibold text-ink">
              {lang === 'hi'
                ? 'चयनित फ़िल्टर के लिए कोई प्रतियोगिता नहीं मिली।'
                : 'No competitions match your current filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDay('all');
                setSelectedGroup('all');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-maroon underline underline-offset-4 cursor-pointer"
            >
              {lang === 'hi' ? 'सभी फ़िल्टर हटाएँ' : 'Reset filters'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
