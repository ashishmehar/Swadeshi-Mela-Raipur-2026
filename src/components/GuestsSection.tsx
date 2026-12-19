import { RAIPUR_GUEST_GROUPS, RAIPUR_HOSTS, RAIPUR_META } from '../data/raipurData';
import {
  CornerFiligree,
  DiamondBorderStrip,
  FlourishDivider,
} from './BrochureOrnaments';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';

interface GuestsSectionProps {
  lang: Language;
}

export function GuestsSection({ lang }: GuestsSectionProps) {
  const topThreeGroups = RAIPUR_GUEST_GROUPS.slice(0, 3);
  const boardsGroup = RAIPUR_GUEST_GROUPS[3];

  return (
    <section id="guests" className="py-10 sm:py-14 lg:py-20 bg-parchment/60 border-b border-linen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Code-rendered Printed Invitation Card Frame */}
        <div className="relative bg-ivory border border-maroon/40 rounded-sm overflow-hidden">
          <DiamondBorderStrip />

          <div className="relative px-4 sm:px-10 lg:px-14 pt-8 pb-8 sm:pt-12 sm:pb-10">
            <CornerFiligree position="bl" className="hidden sm:block absolute bottom-2 left-2 opacity-85" />
            <CornerFiligree position="br" className="hidden sm:block absolute bottom-2 right-2 opacity-85" />

            {/* Ornate Title matching the printed "आमंत्रित अतिथिगण" masthead */}
            <ScrollReveal variant="up" className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl sm:text-5xl text-[#1D2D5A] leading-tight">
                {lang === 'hi' ? 'आमंत्रित अतिथिगण' : 'Invited Dignitaries'}
              </h2>
              <FlourishDivider className="mt-3 sm:mt-4 max-w-xl mx-auto" />
            </ScrollReveal>

            {/* Two-column formal guest ledger with central vertical rule */}
            <div className="mt-10 space-y-10">
              {topThreeGroups.map((group, groupIdx) => (
                <ScrollReveal key={group.id} variant="up" delay={groupIdx * 60}>
                  <p className="text-center text-xs font-semibold text-brass mb-4">
                    {lang === 'hi' ? group.titleHi : group.titleEn}
                  </p>
                  <div className="grid md:grid-cols-2 border-t border-maroon/30">
                    {group.members.map((guest, idx) => (
                      <div
                        key={guest.name}
                        className={`py-5 px-4 sm:px-6 text-center border-b border-maroon/25 flex flex-col justify-center ${
                          idx % 2 === 0 ? 'md:border-r md:border-maroon/35' : ''
                        }`}
                      >
                        <p className="font-display text-xl sm:text-2xl text-ink leading-snug">
                          {guest.name}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm font-medium text-ink/85 leading-relaxed">
                          {guest.designation}
                        </p>
                        {guest.subRole && (
                          <p className="mt-0.5 text-xs text-muted">
                            {guest.subRole}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollReveal>
              ))}

              {/* Board / Commission Chairpersons centered grid */}
              {boardsGroup && (
                <div className="pt-2">
                  <p className="text-center text-xs font-semibold text-brass mb-4">
                    {lang === 'hi' ? boardsGroup.titleHi : boardsGroup.titleEn}
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 border-t border-maroon/25 pt-6 text-center">
                    {boardsGroup.members.slice(0, 4).map((guest) => (
                      <div key={guest.name}>
                        <p className="font-display text-lg text-[#1D2D5A] leading-snug">
                          {guest.name}
                        </p>
                        <p className="mt-1 text-xs text-ink/85 leading-snug">
                          {guest.designation}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 pt-6 border-t border-linen text-center max-w-5xl mx-auto">
                    {boardsGroup.members.slice(4).map((guest) => (
                      <div key={guest.name}>
                        <p className="font-display text-lg text-ink leading-snug">
                          {guest.name}
                        </p>
                        <p className="mt-1 text-xs text-muted leading-snug">
                          {guest.designation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Calligraphic "आप सादर आमंत्रित है" centered closing */}
            <ScrollReveal variant="scale" className="relative z-10 mt-12 pt-4 text-center flex items-center justify-center gap-6">
              <span className="hidden sm:block h-1 w-24 border-y border-maroon/65" aria-hidden="true" />
              <p className="font-display text-3xl sm:text-4xl text-ink">
                {lang === 'hi' ? RAIPUR_META.invitationHi : RAIPUR_META.invitationEn}
              </p>
              <span className="hidden sm:block h-1 w-24 border-y border-maroon/65" aria-hidden="true" />
            </ScrollReveal>
          </div>

          {/* Solid Maroon "विनीत" Host Bar matching the bottom of the invitation card */}
          <div className="bg-gradient-to-b from-[#962A24] to-[#6E1A18] text-ivory px-5 sm:px-8 py-5 border-t border-brass/50">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-0 items-center">
              <div className="lg:col-span-1 text-sm font-bold text-[#F1CE7B]">
                {lang === 'hi' ? 'विनीत :' : 'Hosts :'}
              </div>
              <div className="lg:col-span-11 grid sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-0 lg:divide-x divide-ivory/30">
                {RAIPUR_HOSTS.map((host) => (
                  <div key={host.name} className="lg:px-4 text-center">
                    <p className="font-semibold text-sm sm:text-base text-ivory leading-snug">
                      {host.name}
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-ivory/90 leading-snug">
                      {host.role}
                    </p>
                    {host.org && (
                      <p className="text-[11px] text-ivory/80 leading-snug">
                        {host.org}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
