import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  RAIPUR_COMMITTEE_GROUPS,
  RAIPUR_OFFICE_BEARERS,
} from '../data/raipurData';
import { DiamondBorderStrip, FlourishDivider } from './BrochureOrnaments';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';

interface CommitteeSectionProps {
  lang: Language;
}

const FILTER_TABS = [
  { id: 'all', labelHi: 'सभी', labelEn: 'All' },
  { id: 'patrons', labelHi: 'संरक्षक मंडल', labelEn: 'Patrons' },
  { id: 'mahila-samiti', labelHi: 'महिला समिति', labelEn: 'Mahila Samiti' },
  { id: 'mahila-members', labelHi: 'सदस्याएँ', labelEn: 'Women Members' },
  { id: 'general-members', labelHi: 'सदस्य', labelEn: 'Members' },
  { id: 'cbmd-team', labelHi: 'सीबीएमडी टीम', labelEn: 'CBMD Team' },
  { id: 'sangwari-team', labelHi: 'संगवारी टीम', labelEn: 'Sangwari Team' },
];

export function CommitteeSection({ lang }: CommitteeSectionProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const patronsGroup = RAIPUR_COMMITTEE_GROUPS.find((g) => g.id === 'patrons');
  const mahilaSamitiGroup = RAIPUR_COMMITTEE_GROUPS.find((g) => g.id === 'mahila-samiti');

  const visibleGroups = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return RAIPUR_COMMITTEE_GROUPS.filter(
      (grp) => activeTab === 'all' || grp.id === activeTab
    )
      .map((grp) => ({
        ...grp,
        members: q
          ? grp.members.filter((m) => m.toLowerCase().includes(q))
          : grp.members,
      }))
      .filter((grp) => grp.members.length > 0);
  }, [activeTab, searchTerm]);

  const totalShown = visibleGroups.reduce((acc, g) => acc + g.members.length, 0);
  const showBrochureLayout = activeTab === 'all' && !searchTerm.trim();

  return (
    <section id="committee" className="py-10 sm:py-14 lg:py-20 bg-ivory border-b border-linen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-ivory border border-maroon/40 rounded-sm overflow-hidden">
          <DiamondBorderStrip />

          <div className="px-4 sm:px-8 lg:px-10 py-7 sm:py-10">
            <ScrollReveal variant="up" className="text-center max-w-3xl mx-auto">
              <h2 className="font-display text-2xl sm:text-5xl text-maroon leading-tight">
                {lang === 'hi'
                  ? 'स्वदेशी मेला आयोजन समिति'
                  : 'Swadeshi Mela Organizing Committee'}
              </h2>
              <FlourishDivider className="mt-3 sm:mt-4 max-w-md mx-auto" />
              <p className="mt-2.5 text-xs sm:text-sm text-muted tabular-nums">
                {lang === 'hi'
                  ? `${totalShown} सदस्य प्रदर्शित · रायपुर 2026`
                  : `${totalShown} members displayed · Raipur 2026`}
              </p>
            </ScrollReveal>

            {/* Filter & Search Bar */}
            <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-linen min-w-0">
              <div
                className="flex items-center gap-1 p-1 bg-parchment border border-linen rounded-sm overflow-x-auto max-w-full min-w-0"
                role="tablist"
                aria-label={lang === 'hi' ? 'समिति अनुभाग चुनें' : 'Select committee group'}
              >
                {FILTER_TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-maroon text-ivory'
                          : 'text-ink hover:text-maroon'
                      }`}
                    >
                      {lang === 'hi' ? tab.labelHi : tab.labelEn}
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={
                    lang === 'hi' ? 'समिति में नाम खोजें...' : 'Search member name...'
                  }
                  className="w-full sm:w-64 pl-9 pr-3.5 py-2.5 text-sm bg-ivory border border-linen rounded-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-maroon"
                />
              </div>
            </div>

            {/* Authentic printed brochure layout when showing All with no search */}
            {showBrochureLayout ? (
              <div className="mt-8 grid lg:grid-cols-12 gap-8 items-start">
                {/* Left Column echoing the printed maroon संरक्षक मंडल panel + office bearers + महिला समिति */}
                <ScrollReveal variant="left" className="lg:col-span-3">
                <aside className="space-y-8">
                  {patronsGroup && (
                    <div className="bg-gradient-to-b from-[#A02B25] via-[#7E1E1E] to-[#621717] text-ivory p-5 rounded-md">
                      <h3 className="font-display text-xl text-[#F1CE7B] pb-2 border-b border-ivory/25">
                        {lang === 'hi' ? patronsGroup.titleHi : patronsGroup.titleEn}
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm font-medium leading-snug">
                        {patronsGroup.members.map((member) => (
                          <li key={`pat-${member}`}>{member}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-4">
                    {RAIPUR_OFFICE_BEARERS.map((bearer) => (
                      <div key={bearer.role} className="pb-3 border-b border-linen last:border-b-0">
                        <p className="text-xs font-bold text-maroon">
                          {bearer.role}
                        </p>
                        <p className="mt-0.5 text-base font-bold text-ink">
                          {bearer.name}
                        </p>
                      </div>
                    ))}
                  </div>

                  {mahilaSamitiGroup && (
                    <div>
                      <h3 className="font-display text-xl text-maroon pb-2 border-b border-maroon/25">
                        {lang === 'hi' ? mahilaSamitiGroup.titleHi : mahilaSamitiGroup.titleEn}
                      </h3>
                      <ul className="mt-3 space-y-1.5 text-sm font-medium text-ink">
                        {mahilaSamitiGroup.members.map((member) => (
                          <li key={`ms-${member}`}>{member}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </aside>
                </ScrollReveal>

                {/* Right Multi-Column Directory echoing the printed organizing committee sheet */}
                <ScrollReveal variant="up" delay={80} className="lg:col-span-9 space-y-10 lg:border-l lg:border-linen lg:pl-8">
                  {RAIPUR_COMMITTEE_GROUPS.filter(
                    (g) => g.id !== 'patrons' && g.id !== 'mahila-samiti'
                  ).map((group) => (
                    <div key={group.id}>
                      <div className="flex items-baseline justify-between gap-4 pb-2 border-b border-maroon/25">
                        <h3 className="font-display text-2xl text-maroon">
                          {lang === 'hi' ? group.titleHi : group.titleEn}
                        </h3>
                        <span className="text-xs text-muted tabular-nums">
                          {group.members.length}
                        </span>
                      </div>
                      <ul
                        className={`mt-4 grid gap-x-6 gap-y-2 text-sm font-medium text-ink ${
                          group.members.length <= 10
                            ? 'sm:grid-cols-2 md:grid-cols-3'
                            : 'sm:grid-cols-2 md:grid-cols-3'
                        }`}
                      >
                        {group.members.map((member) => (
                          <li key={`${group.id}-${member}`}>{member}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </ScrollReveal>
              </div>
            ) : visibleGroups.length > 0 ? (
              <div className="mt-8 space-y-10">
                {visibleGroups.map((group) => (
                  <div
                    key={group.id}
                    className={
                      group.featured
                        ? 'bg-maroon text-ivory p-6 sm:p-8 rounded-sm'
                        : ''
                    }
                  >
                    <div
                      className={`flex items-baseline justify-between gap-4 pb-3 border-b ${
                        group.featured ? 'border-ivory/25' : 'border-linen'
                      }`}
                    >
                      <h3
                        className={`font-display text-2xl ${
                          group.featured ? 'text-[#F1CE7B]' : 'text-maroon'
                        }`}
                      >
                        {lang === 'hi' ? group.titleHi : group.titleEn}
                      </h3>
                      <span
                        className={`text-xs tabular-nums ${
                          group.featured ? 'text-ivory/80' : 'text-muted'
                        }`}
                      >
                        {group.members.length}
                      </span>
                    </div>

                    <ul className="mt-5 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2.5 text-sm font-medium">
                      {group.members.map((member) => (
                        <li
                          key={`${group.id}-${member}`}
                          className={group.featured ? 'text-ivory/95' : 'text-ink'}
                        >
                          {member}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-10 py-12 text-center border border-linen bg-parchment/40 rounded-sm">
                <p className="text-sm font-semibold text-ink">
                  {lang === 'hi'
                    ? 'खोज के अनुसार कोई नाम नहीं मिला।'
                    : 'No committee member matched your search.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('all');
                    setSearchTerm('');
                  }}
                  className="mt-3 text-xs font-semibold text-maroon underline underline-offset-4 cursor-pointer"
                >
                  {lang === 'hi' ? 'खोज साफ़ करें' : 'Clear search'}
                </button>
              </div>
            )}
          </div>

          <DiamondBorderStrip />
        </div>
      </div>
    </section>
  );
}
