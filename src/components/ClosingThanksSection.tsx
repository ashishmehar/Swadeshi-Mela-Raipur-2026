import { useEffect, useState } from 'react';
import { MessageSquareHeart, ScanFace } from 'lucide-react';
import {
  CornerFiligree,
  DiamondBorderStrip,
  FlourishDivider,
} from './BrochureOrnaments';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';
import { fetchFaceManifest } from '../lib/faceIndex';
import { RAIPUR_COMPETITIONS, RAIPUR_PROVINCIAL_GATHERINGS } from '../data/raipurData';

interface ClosingThanksSectionProps {
  lang: Language;
  totalAlbums: number;
  liveAlbumCount: number;
  onOpenFindYourself: () => void;
}

interface ArchiveFaceStats {
  indexedDays: number;
  photoCount: number;
  faceCount: number;
}

export function ClosingThanksSection({
  lang,
  totalAlbums,
  liveAlbumCount,
  onOpenFindYourself,
}: ClosingThanksSectionProps) {
  const [faceStats, setFaceStats] = useState<ArchiveFaceStats | null>(null);

  useEffect(() => {
    let active = true;
    fetchFaceManifest()
      .then((manifest) => {
        if (!active || !manifest?.days?.length) return;
        const photoCount = manifest.days.reduce((sum, d) => sum + (d.photoCount || 0), 0);
        const faceCount = manifest.days.reduce((sum, d) => sum + (d.faceCount || 0), 0);
        setFaceStats({
          indexedDays: manifest.days.length,
          photoCount,
          faceCount,
        });
      })
      .catch(() => {
        // Keep graceful fallback without face index counts.
      });
    return () => {
      active = false;
    };
  }, []);

  const locale = lang === 'hi' ? 'en-IN' : 'en-IN';

  const metrics = faceStats
    ? [
        {
          value: `${liveAlbumCount}/${totalAlbums}`,
          labelHi: 'पूर्ण दैनिक एल्बम',
          labelEn: 'Complete Day Albums',
          subHi: 'Google Drive पर उपलब्ध',
          subEn: 'Saved on Google Drive',
        },
        {
          value: faceStats.photoCount.toLocaleString(locale),
          labelHi: 'फ़ोटो इंडेक्स',
          labelEn: 'Indexed Photos',
          subHi: `${faceStats.indexedDays} दिन खोज योग्य`,
          subEn: `${faceStats.indexedDays} days searchable`,
        },
        {
          value: faceStats.faceCount.toLocaleString(locale),
          labelHi: 'पहचाने गए चेहरे',
          labelEn: 'Searchable Faces',
          subHi: 'Ashish AI Bot द्वारा',
          subEn: 'By Ashish AI Bot',
        },
        {
          value: `${RAIPUR_COMPETITIONS.length}`,
          labelHi: 'संपन्न प्रतियोगिताएँ',
          labelEn: 'Competitions Held',
          subHi: `${RAIPUR_PROVINCIAL_GATHERINGS.length} प्रांतीय समाज समागम`,
          subEn: `${RAIPUR_PROVINCIAL_GATHERINGS.length} community gatherings`,
        },
      ]
    : [
        {
          value: `${liveAlbumCount}/${totalAlbums}`,
          labelHi: 'पूर्ण दैनिक एल्बम',
          labelEn: 'Complete Day Albums',
          subHi: 'Google Drive पर उपलब्ध',
          subEn: 'Saved on Google Drive',
        },
        {
          value: '8',
          labelHi: 'अविस्मरणीय दिवस',
          labelEn: 'Memorable Days',
          subHi: '18–25 दिसंबर 2026',
          subEn: '18–25 Dec 2026',
        },
        {
          value: `${RAIPUR_COMPETITIONS.length}`,
          labelHi: 'संपन्न प्रतियोगिताएँ',
          labelEn: 'Competitions Held',
          subHi: 'सभी आयु वर्ग',
          subEn: 'Across all age groups',
        },
        {
          value: `${RAIPUR_PROVINCIAL_GATHERINGS.length}`,
          labelHi: 'प्रांतीय समाज समागम',
          labelEn: 'Community Gatherings',
          subHi: 'एकता और संस्कृति का उत्सव',
          subEn: 'Celebrating shared heritage',
        },
      ];

  return (
    <section
      id="thanks"
      className="py-8 sm:py-12 lg:py-16 bg-ivory border-b border-linen"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="relative bg-[#FBF8F1] border-2 border-gold/65 rounded-sm overflow-hidden shadow-xs">
            <DiamondBorderStrip />

            <div className="relative px-5 sm:px-10 lg:px-12 py-8 sm:py-11 text-center">
              <CornerFiligree
                position="tl"
                className="hidden sm:block absolute top-1.5 left-1.5 w-10 h-10 opacity-30"
              />
              <CornerFiligree
                position="tr"
                className="hidden sm:block absolute top-1.5 right-1.5 w-10 h-10 opacity-30"
              />
              <CornerFiligree
                position="bl"
                className="hidden sm:block absolute bottom-1.5 left-1.5 w-10 h-10 opacity-30"
              />
              <CornerFiligree
                position="br"
                className="hidden sm:block absolute bottom-1.5 right-1.5 w-10 h-10 opacity-30"
              />

              <div className="relative z-10">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-brass">
                  {lang === 'hi'
                    ? 'समापन एवं आभार · 18–25 दिसंबर 2026'
                    : 'Finale & Gratitude · 18–25 Dec 2026'}
                </p>

                <h2 className="mt-2.5 font-display font-extrabold text-2xl sm:text-4xl text-maroon leading-snug [text-wrap:balance]">
                  {lang === 'hi'
                    ? 'आठ अविस्मरणीय दिवस — धन्यवाद रायपुर!'
                    : 'Eight Unforgettable Days — Thank You, Raipur!'}
                </h2>

                <div className="mt-4 max-w-2xl mx-auto space-y-3 text-sm sm:text-base text-ink/85 leading-relaxed">
                  <p>
                    {lang === 'hi'
                      ? 'स्वदेशी मेला रायपुर 2026 अब अपने भव्य समापन के साथ स्मृतियों में दर्ज हो रहा है। साइंस कॉलेज मैदान में इन आठ दिनों को ऐतिहासिक बनाने वाले सभी दर्शकों, लोक व मंच कलाकारों, प्रतिभागियों, व्यापारियों, प्रांतीय समाजों एवं स्वयंसेवकों का हृदय से आभार।'
                      : 'As Swadeshi Mela Raipur 2026 draws to a grand close at Science College Ground, heartfelt thanks go to every visitor, folk and stage artist, competitor, exhibitor, community group, and volunteer who made these eight days unforgettable.'}
                  </p>
                </div>

                <div className="mt-6 max-w-2xl mx-auto py-3.5 border-y border-maroon/20">
                  <p className="font-display text-base sm:text-xl italic text-maroon [text-wrap:balance]">
                    {lang === 'hi'
                      ? '“स्वावलंबन की ओर बढ़ता भारत” — आपका स्नेह और सहभागिता ही इस मेले की सबसे बड़ी पूँजी रही।'
                      : '“India Moving Towards Self-Reliance” — your warmth and presence made every evening memorable.'}
                  </p>
                </div>

                {/* Archival Summary Ledger */}
                <dl className="mt-7 grid grid-cols-2 lg:grid-cols-4 border-y border-linen divide-x divide-linen">
                  {metrics.map((item, idx) => (
                    <div
                      key={item.labelEn}
                      className={`px-3 py-4 sm:py-5 ${
                        idx >= 2 ? 'border-t border-linen lg:border-t-0' : ''
                      }`}
                    >
                      <dt className="text-[11px] sm:text-xs font-semibold text-muted leading-snug">
                        {lang === 'hi' ? item.labelHi : item.labelEn}
                      </dt>
                      <dd className="mt-1 font-display font-extrabold text-2xl sm:text-3xl text-maroon tabular-nums leading-none">
                        {item.value}
                      </dd>
                      <dd className="mt-1 text-[11px] text-brass font-medium leading-tight">
                        {lang === 'hi' ? item.subHi : item.subEn}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Primary Archive Actions */}
                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenFindYourself}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-bold text-ivory bg-maroon hover:bg-maroon-deep transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ScanFace className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {lang === 'hi'
                      ? 'Ashish AI Bot से अपनी फ़ोटो खोजें'
                      : 'Find Yourself with Ashish AI Bot'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('feedback')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-bold text-maroon bg-parchment hover:bg-brass-soft border border-maroon/35 transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageSquareHeart className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {lang === 'hi'
                      ? 'अनुभव साझा करें / फ़ोटो अनुरोध'
                      : 'Share Memories / Request Photo'}
                  </button>
                </div>

                <FlourishDivider className="my-6 max-w-xs mx-auto opacity-80" />

                <p className="text-xs sm:text-sm font-semibold text-brass tracking-wide">
                  {lang === 'hi'
                    ? 'फिर मिलेंगे — स्वदेशी मेला रायपुर 2027 में'
                    : 'Until we meet again — Swadeshi Mela Raipur 2027'}
                </p>
              </div>
            </div>

            <DiamondBorderStrip />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
