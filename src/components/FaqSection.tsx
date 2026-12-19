import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DiamondBorderStrip, RibbonBanner } from './BrochureOrnaments';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';

interface FaqItem {
  qHi: string;
  qEn: string;
  aHi: string;
  aEn: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    qHi: 'स्वदेशी मेला रायपुर 2026 कब और कहाँ आयोजित है?',
    qEn: 'When and where is Swadeshi Mela Raipur 2026 held?',
    aHi: 'स्वदेशी मेला रायपुर 2026 का आयोजन 18 दिसंबर से 25 दिसंबर 2026 तक साइंस कॉलेज मैदान, जी.ई. रोड, रायपुर (छत्तीसगढ़) में किया जा रहा है।',
    aEn: 'Swadeshi Mela Raipur 2026 takes place from 18 December to 25 December 2026 at Science College Ground, G.E. Road, Raipur, Chhattisgarh.',
  },
  {
    qHi: 'मेले में प्रवेश शुल्क और समय क्या है?',
    qEn: 'What are the entry fee and daily timings?',
    aHi: 'मेले में प्रवेश पूर्णतः निःशुल्क (Free Entry) है। प्रतिदिन दोपहर 2:00 बजे से रात 10:00 बजे तक मेला दर्शकों के लिए खुला रहेगा।',
    aEn: 'Entry to Swadeshi Mela Raipur 2026 is completely free. Daily visiting hours are 2:00 PM to 10:00 PM.',
  },
  {
    qHi: 'स्वदेशी मेला रायपुर 2026 की दैनिक फ़ोटो कैसे देखें और डाउनलोड करें?',
    qEn: 'How can I view and download daily Swadeshi Mela Raipur 2026 photos?',
    aHi: 'पृष्ठ के शीर्ष पर स्थित दैनिक मेला फ़ोटो गैलरी में संबंधित दिन के बटन पर क्लिक कर आप सीधे Google Drive एल्बम में फ़ोटो देख एवं डाउनलोड कर सकते हैं।',
    aEn: 'Open the Daily Mela Photo Gallery section at the top of this page and tap any published day link to view and download photos directly on Google Drive.',
  },
  {
    qHi: 'वॉयस ऑफ रायपुर 2026 और अन्य प्रतियोगिताएँ कब हैं?',
    qEn: 'When is Voice of Raipur 2026 and what other competitions are held?',
    aHi: '19 से 24 दिसंबर 2026 के बीच कुल 17 प्रतियोगिताएँ हैं — जिनमें व्यंजन, रंग भरो, चित्रकला, शिशु वेशभूषा, मेहंदी, कलश सजाओ, एकल व समूह नृत्य, रंगोली, स्वदेशी वेशभूषा, Best out Waste, आरती थाली, वॉयस ऑफ रायपुर (23 दिसंबर, सायं 7:00 बजे), निबंध, गुलदस्ता और जसगीत शामिल हैं।',
    aEn: '17 competitions run from 19–24 December 2026, including Voice of Raipur (23 Dec, 7:00 PM), Solo & Group Dance, Rangoli, Mehndi, Drawing, Kids Attire, Culinary, Kalash, Aarti Thali, Best out of Waste, Essay, Bouquet Making, and Jasgeet.',
  },
  {
    qHi: 'स्वदेशी मेला रायपुर 2026 के आयोजक कौन हैं और मुख्य विषय क्या है?',
    qEn: 'Who organizes Swadeshi Mela Raipur 2026 and what is its theme?',
    aHi: 'इस मेले का आयोजन भारतीय विपणन विकास केन्द्र (BVVK) द्वारा किया जा रहा है और इसका प्रमुख विषय “स्वावलंबन की ओर बढ़ता भारत” है।',
    aEn: 'The event is organized by Bharatiya Vipanan Vikas Kendra (BVVK) under the theme “Swavalamban Ki Or Badhta Bharat” (India Moving Towards Self-Reliance).',
  },
];

export function FaqSection({ lang }: { lang: Language }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-10 sm:py-14 lg:py-20 bg-ivory border-b border-linen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
        <div className="bg-ivory border border-maroon/40 rounded-sm overflow-hidden">
          <DiamondBorderStrip />

          <div className="px-4 sm:px-8 py-7 sm:py-10">
            <div className="text-center pb-6">
              <RibbonBanner size="md">
                {lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
              </RibbonBanner>
              <p className="mt-2.5 text-xs sm:text-sm text-muted">
                {lang === 'hi'
                  ? 'स्थान, समय, निःशुल्क प्रवेश, दैनिक फ़ोटो एवं प्रतियोगिताओं की जानकारी'
                  : 'Venue, timings, free entry, daily photo downloads & competition details'}
              </p>
            </div>

            <div className="divide-y divide-linen border-y border-linen">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.qEn}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full py-4 text-left flex items-center justify-between gap-4 cursor-pointer min-h-[52px] focus-visible:outline-2 focus-visible:outline-maroon"
                    >
                      <span className="text-sm sm:text-base font-semibold text-ink leading-snug">
                        {lang === 'hi' ? item.qHi : item.qEn}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-maroon shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-4 pr-6 text-xs sm:text-sm text-muted leading-relaxed">
                        {lang === 'hi' ? item.aHi : item.aEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <DiamondBorderStrip />
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
