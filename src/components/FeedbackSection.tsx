import { useMemo, useState } from 'react';
import { Camera, Check, Copy, Mail, MessageSquare, Wrench } from 'lucide-react';
import { CornerFiligree, DiamondBorderStrip, RibbonBanner } from './BrochureOrnaments';
import type { Language } from './Header';
import { ScrollReveal } from './ScrollReveal';

const CONTACT_EMAIL = 'me@ashishmehar.in';

type RequestTopic = 'photo' | 'edit' | 'feedback';

interface TopicOption {
  id: RequestTopic;
  labelHi: string;
  labelEn: string;
  subjectHi: string;
  subjectEn: string;
  placeholderHi: string;
  placeholderEn: string;
  icon: typeof Camera;
}

const TOPICS: TopicOption[] = [
  {
    id: 'photo',
    labelHi: 'फ़ोटो अनुरोध',
    labelEn: 'Photo Request',
    subjectHi: 'स्वदेशी मेला रायपुर 2026 — फ़ोटो अनुरोध',
    subjectEn: 'Swadeshi Mela Raipur 2026 — Photo Request',
    placeholderHi:
      'कृपया बताएं कि किस कार्यक्रम, प्रतियोगिता या समय की फ़ोटो चाहिए (जैसे: दिन 3 चित्रकला पुरस्कार वितरण)...',
    placeholderEn:
      'Tell us which event, competition, or moment you are looking for (e.g., Day 3 drawing contest prize ceremony)...',
    icon: Camera,
  },
  {
    id: 'edit',
    labelHi: 'सुधार या अपडेट',
    labelEn: 'Report Correction',
    subjectHi: 'स्वदेशी मेला रायपुर 2026 — वेबसाइट सुधार / अपडेट',
    subjectEn: 'Swadeshi Mela Raipur 2026 — Website Update / Correction',
    placeholderHi:
      'यदि किसी नाम, दिनांक, समय या लिंक में सुधार करना हो तो यहाँ लिखें...',
    placeholderEn:
      'Describe any wrong name, date, tag, broken link, or update needed...',
    icon: Wrench,
  },
  {
    id: 'feedback',
    labelHi: 'सुझाव / फ़ीडबैक',
    labelEn: 'Feedback & Highlights',
    subjectHi: 'स्वदेशी मेला रायपुर 2026 — सुझाव एवं फ़ीडबैक',
    subjectEn: 'Swadeshi Mela Raipur 2026 — Feedback & Highlights',
    placeholderHi:
      'आगामी दिनों के लिए कोई सुझाव, मुख्य झलकियाँ या वेबसाइट के बारे में अपना अनुभव साझा करें...',
    placeholderEn:
      'Share highlights for upcoming days, ideas, or feedback on the website...',
    icon: MessageSquare,
  },
];

const DAY_OPTIONS = [
  { value: 'general', hi: 'सामान्य / सभी दिन', en: 'General / All Days' },
  { value: 'Day 1 (18 Dec)', hi: 'दिन 1 — 18 दिसंबर', en: 'Day 1 — 18 Dec' },
  { value: 'Day 2 (19 Dec)', hi: 'दिन 2 — 19 दिसंबर', en: 'Day 2 — 19 Dec' },
  { value: 'Day 3 (20 Dec)', hi: 'दिन 3 — 20 दिसंबर', en: 'Day 3 — 20 Dec' },
  { value: 'Day 4 (21 Dec)', hi: 'दिन 4 — 21 दिसंबर', en: 'Day 4 — 21 Dec' },
  { value: 'Day 5 (22 Dec)', hi: 'दिन 5 — 22 दिसंबर', en: 'Day 5 — 22 Dec' },
  { value: 'Day 6 (23 Dec)', hi: 'दिन 6 — 23 दिसंबर', en: 'Day 6 — 23 Dec' },
  { value: 'Day 7 (24 Dec)', hi: 'दिन 7 — 24 दिसंबर', en: 'Day 7 — 24 Dec' },
  { value: 'Day 8 (25 Dec)', hi: 'दिन 8 — 25 दिसंबर', en: 'Day 8 — 25 Dec' },
];

export function FeedbackSection({ lang }: { lang: Language }) {
  const [topic, setTopic] = useState<RequestTopic>('photo');
  const [selectedDay, setSelectedDay] = useState<string>('general');
  const [name, setName] = useState<string>('');
  const [contact, setContact] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const activeTopic = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];

  const mailtoHref = useMemo(() => {
    const dayEntry = DAY_OPTIONS.find((d) => d.value === selectedDay);
    const dayText = dayEntry
      ? lang === 'hi'
        ? dayEntry.hi
        : dayEntry.en
      : selectedDay;

    const subjectBase = lang === 'hi' ? activeTopic.subjectHi : activeTopic.subjectEn;
    const subject = selectedDay === 'general' ? subjectBase : `${subjectBase} (${dayText})`;

    const lines = [
      lang === 'hi' ? `विषय: ${activeTopic.labelHi}` : `Topic: ${activeTopic.labelEn}`,
      lang === 'hi' ? `दिन: ${dayText}` : `Day: ${dayText}`,
    ];

    if (name.trim()) {
      lines.push(lang === 'hi' ? `नाम: ${name.trim()}` : `Name: ${name.trim()}`);
    }
    if (contact.trim()) {
      lines.push(
        lang === 'hi' ? `संपर्क नंबर / ईमेल: ${contact.trim()}` : `Phone / Contact: ${contact.trim()}`
      );
    }

    lines.push('');
    lines.push(
      message.trim() ||
        (lang === 'hi'
          ? '(यहाँ अपना संदेश लिखें)'
          : '(Please write your message here)')
    );

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      lines.join('\n')
    )}`;
  }, [activeTopic, contact, lang, message, name, selectedDay]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="feedback"
      className="py-10 sm:py-14 lg:py-20 bg-parchment/70 border-b border-linen"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="relative bg-ivory border-2 border-maroon/40 rounded-sm overflow-hidden shadow-sm">
            <DiamondBorderStrip />

            <div className="relative px-4 sm:px-8 lg:px-10 py-7 sm:py-10">
              <CornerFiligree
                position="tr"
                className="hidden sm:block absolute top-1.5 right-1.5 w-10 h-10 opacity-30"
              />
              <CornerFiligree
                position="bl"
                className="hidden sm:block absolute bottom-1.5 left-1.5 w-10 h-10 opacity-30"
              />

              <div className="relative z-10 text-center pb-6 border-b border-linen">
                <p className="text-xs font-bold text-brass tracking-wide">
                  {lang === 'hi'
                    ? 'डेवलपर एवं एडिटर से सीधे जुड़ें'
                    : 'Direct Contact · Developer & Editor'}
                </p>
                <div className="mt-2">
                  <RibbonBanner size="md">
                    {lang === 'hi'
                      ? 'फ़ोटो अनुरोध एवं फ़ीडबैक'
                      : 'Photo Requests & Feedback'}
                  </RibbonBanner>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-muted max-w-2xl mx-auto leading-relaxed">
                  {lang === 'hi'
                    ? 'कोई फ़ोटो छूट गई हो, नाम या जानकारी में सुधार करवाना हो, या आगामी दिनों के लिए सुझाव देना हो — नीचे विवरण चुनकर सीधे ईमेल भेजें।'
                    : 'Missing a photo, spotted a wrong tag or date, or want to suggest highlights for upcoming days? Pick a topic below to open a pre-filled email.'}
                </p>
              </div>

              <div className="relative z-10 mt-6 space-y-5">
                {/* Topic selector */}
                <div
                  role="radiogroup"
                  aria-label={lang === 'hi' ? 'अनुरोध का प्रकार चुनें' : 'Select topic'}
                  className="grid sm:grid-cols-3 gap-2.5"
                >
                  {TOPICS.map((item) => {
                    const Icon = item.icon;
                    const active = topic === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setTopic(item.id)}
                        className={`flex items-center justify-center gap-2 px-3.5 py-3 min-h-[46px] text-xs sm:text-sm font-bold rounded-sm border transition-colors cursor-pointer ${
                          active
                            ? 'bg-maroon text-ivory border-maroon shadow-xs'
                            : 'bg-parchment/60 text-ink border-maroon/25 hover:border-maroon/60 hover:bg-brass-soft/60'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${active ? 'text-gold' : 'text-maroon'}`}
                          aria-hidden="true"
                        />
                        <span>{lang === 'hi' ? item.labelHi : item.labelEn}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Day & optional contact details */}
                <div className="grid sm:grid-cols-3 gap-3.5">
                  <div>
                    <label
                      htmlFor="feedback-day"
                      className="block text-xs font-bold text-ink mb-1.5"
                    >
                      {lang === 'hi' ? 'संबंधित दिन' : 'Related Day'}
                    </label>
                    <select
                      id="feedback-day"
                      value={selectedDay}
                      onChange={(e) => setSelectedDay(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium text-ink bg-ivory border border-maroon/30 rounded-sm focus:outline-2 focus:outline-maroon"
                    >
                      {DAY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {lang === 'hi' ? opt.hi : opt.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="feedback-name"
                      className="block text-xs font-bold text-ink mb-1.5"
                    >
                      {lang === 'hi' ? 'आपका नाम (वैकल्पिक)' : 'Your Name (Optional)'}
                    </label>
                    <input
                      id="feedback-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'hi' ? 'जैसे: राहुल शर्मा' : 'e.g., Rahul Sharma'}
                      className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm text-ink bg-ivory border border-maroon/30 rounded-sm placeholder:text-muted/70 focus:outline-2 focus:outline-maroon"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="feedback-contact"
                      className="block text-xs font-bold text-ink mb-1.5"
                    >
                      {lang === 'hi' ? 'मोबाइल / संपर्क (वैकल्पिक)' : 'Phone / Contact (Optional)'}
                    </label>
                    <input
                      id="feedback-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={lang === 'hi' ? 'WhatsApp या फ़ोन नंबर' : 'WhatsApp or email'}
                      className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm text-ink bg-ivory border border-maroon/30 rounded-sm placeholder:text-muted/70 focus:outline-2 focus:outline-maroon"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="feedback-message"
                    className="block text-xs font-bold text-ink mb-1.5"
                  >
                    {lang === 'hi' ? 'आपका संदेश या विवरण' : 'Message / Details'}
                  </label>
                  <textarea
                    id="feedback-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'hi' ? activeTopic.placeholderHi : activeTopic.placeholderEn
                    }
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-ink bg-ivory border border-maroon/30 rounded-sm placeholder:text-muted/70 leading-relaxed focus:outline-2 focus:outline-maroon resize-y"
                  />
                </div>

                {/* Action buttons */}
                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full sm:w-auto">
                    <a
                      href={mailtoHref}
                      className="btn-gold-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-extrabold text-[#3A0C0C] bg-gold hover:bg-[#F7C95F] active:scale-[0.98] transition-all rounded-sm whitespace-nowrap shadow-xs"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {lang === 'hi' ? 'ईमेल तैयार कर भेजें' : 'Open Pre-filled Email'}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] text-xs sm:text-sm font-bold text-maroon bg-parchment hover:bg-brass-soft border border-maroon/30 rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-maroon shrink-0" aria-hidden="true" />
                          {lang === 'hi' ? 'ईमेल कॉपी हो गया!' : 'Email Copied!'}
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                          {lang === 'hi' ? 'ईमेल पता कॉपी करें' : 'Copy Email'}
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-muted text-center sm:text-right">
                    {lang === 'hi' ? 'सीधे भेजें: ' : 'Direct: '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-bold text-maroon hover:underline underline-offset-2 whitespace-nowrap"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <DiamondBorderStrip />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
