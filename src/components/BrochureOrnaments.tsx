import type { ReactNode } from 'react';

/** Repeating traditional diamond-band border matching the printed Swadeshi Mela cards */
export function DiamondBorderStrip({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full mela-border-strip ${className}`}
    />
  );
}

/** Ornamental horizontal divider with centered geometric motif */
export function FlourishDivider({
  className = '',
  tone = 'maroon',
}: {
  className?: string;
  tone?: 'maroon' | 'ivory';
}) {
  const stroke = tone === 'ivory' ? '#E6C587' : '#9C6B23';
  const fill = tone === 'ivory' ? '#FAF8F4' : '#7A1E1E';
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 w-full ${className}`}
    >
      <span
        className={`h-px flex-1 ${tone === 'ivory' ? 'bg-ivory/35' : 'bg-maroon/35'}`}
      />
      <svg width="72" height="16" viewBox="0 0 72 16" fill="none" className="shrink-0">
        <path
          d="M2 8H24M48 8H70"
          stroke={stroke}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M36 1.5L43 8L36 14.5L29 8L36 1.5Z"
          stroke={fill}
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="36" cy="8" r="2.2" fill={fill} />
        <path
          d="M24 8C26.5 4.5 29 4.5 31 8C29 11.5 26.5 11.5 24 8Z"
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M48 8C45.5 4.5 43 4.5 41 8C43 11.5 45.5 11.5 48 8Z"
          stroke={stroke}
          strokeWidth="1"
        />
      </svg>
      <span
        className={`h-px flex-1 ${tone === 'ivory' ? 'bg-ivory/35' : 'bg-maroon/35'}`}
      />
    </div>
  );
}

/** Corner floral filigree scroll echoing the bottom corners of the invitation card */
export function CornerFiligree({
  position,
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}) {
  const transforms: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: '',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      aria-hidden="true"
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      style={{ transform: transforms[position] }}
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M4 58V18C4 10.268 10.268 4 18 4H58"
        stroke="#7A1E1E"
        strokeWidth="1.8"
      />
      <path
        d="M10 48V20C10 14.477 14.477 10 20 10H48"
        stroke="#9C6B23"
        strokeWidth="1"
      />
      <path
        d="M14 28C14 19.5 19.5 14 28 14C24 20 20 24 14 28Z"
        stroke="#7A1E1E"
        strokeWidth="1.1"
        fill="#F3E5D8"
      />
      <path
        d="M28 14C34 14 38 17 38 21C38 23.5 35.5 25 33.5 23.5"
        stroke="#7A1E1E"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M14 28C14 34 17 38 21 38C23.5 38 25 35.5 23.5 33.5"
        stroke="#7A1E1E"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="19" cy="19" r="2.2" fill="#9C6B23" />
    </svg>
  );
}

/** Tapered maroon heading banner echoing "प्रतियोगिताएँ" and "सांस्कृतिक संध्या कार्यक्रम" */
export function RibbonBanner({
  children,
  size = 'md',
  className = '',
}: {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const paddingClass =
    size === 'sm'
      ? 'px-4 sm:px-5 py-1.5 text-xs sm:text-sm'
      : size === 'lg'
        ? 'px-6 sm:px-10 py-2 text-lg sm:text-3xl'
        : 'px-5 sm:px-8 py-1.5 sm:py-2 text-base sm:text-xl';

  return (
    <div className={`inline-flex max-w-full items-center justify-center relative ${className}`}>
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="text-gold shrink-0 -mr-1.5 relative z-10"
      >
        <path d="M8 1L15 8L8 15L1 8L8 1Z" fill="#F2B73C" stroke="#5A1010" strokeWidth="0.9" />
        <circle cx="8" cy="8" r="2.1" fill="#8B1C18" />
      </svg>
      <div
        className={`relative bg-gradient-to-b from-[#A8241E] via-[#8B1C18] to-[#5A1010] text-ivory font-display font-extrabold tracking-wide shadow-md text-center leading-snug ${paddingClass}`}
        style={{
          clipPath: 'polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%)',
        }}
      >
        {children}
      </div>
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="text-gold shrink-0 -ml-1.5 relative z-10"
      >
        <path d="M8 1L15 8L8 15L1 8L8 1Z" fill="#F2B73C" stroke="#5A1010" strokeWidth="0.9" />
        <circle cx="8" cy="8" r="2.1" fill="#8B1C18" />
      </svg>
    </div>
  );
}

/** Skewed maroon title strip echoing each individual competition header bar */
export function SkewedTitleBar({ title }: { title: string }) {
  return (
    <div
      className="bg-gradient-to-r from-[#5A1010] via-[#9B1F1B] to-[#741816] text-ivory px-4 py-2 text-sm font-extrabold tracking-tight"
      style={{
        clipPath: 'polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)',
      }}
    >
      <span className="block pr-3 truncate">{title}</span>
    </div>
  );
}

/** Crisp inline SVG decorative medallion representing each competition group */
export function CompetitionEmblem({
  group,
}: {
  group: 'कला एवं सृजन' | 'नृत्य एवं संगीत' | 'वेशभूषा एवं शैली' | 'पाककला एवं लेखन';
}) {
  return (
    <div
      aria-hidden="true"
      className="w-16 h-16 shrink-0 border border-maroon/30 bg-gradient-to-br from-brass-soft via-ivory to-maroon-soft flex items-center justify-center"
    >
      {group === 'कला एवं सृजन' && (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="10" stroke="#7A1E1E" strokeWidth="1.4" />
          <path
            d="M16 5V27M5 16H27M8.5 8.5L23.5 23.5M23.5 8.5L8.5 23.5"
            stroke="#9C6B23"
            strokeWidth="1"
          />
          <circle cx="16" cy="16" r="3.2" fill="#7A1E1E" />
        </svg>
      )}
      {group === 'नृत्य एवं संगीत' && (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path
            d="M12 22V9L24 6V19"
            stroke="#7A1E1E"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="22.5" r="3" fill="#9C6B23" />
          <circle cx="21.5" cy="19.5" r="3" fill="#7A1E1E" />
        </svg>
      )}
      {group === 'वेशभूषा एवं शैली' && (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 5L22 13L26 26H6L10 13L16 5Z"
            stroke="#7A1E1E"
            strokeWidth="1.4"
            fill="#F6F0E4"
          />
          <path d="M10 13H22M16 5V26" stroke="#9C6B23" strokeWidth="1" />
          <circle cx="16" cy="10" r="1.8" fill="#7A1E1E" />
        </svg>
      )}
      {group === 'पाककला एवं लेखन' && (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path
            d="M7 18C7 22.97 11.03 26 16 26C20.97 26 25 22.97 25 18H7Z"
            stroke="#7A1E1E"
            strokeWidth="1.5"
            fill="#F6F0E4"
          />
          <path
            d="M12 13C12 10.5 14 10 14 7.5M16.5 13C16.5 10.5 18.5 10 18.5 7.5M21 13C21 10.5 23 10 23 7.5"
            stroke="#9C6B23"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
