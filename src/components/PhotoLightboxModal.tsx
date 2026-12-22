import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, ImageOff, X } from 'lucide-react';
import { getDriveThumbnailUrl, getDriveViewUrl } from '../lib/faceIndex';
import type { MatchTier, PhotoMatchResult } from '../lib/faceMatcher';
import type { Language } from './Header';

interface PhotoLightboxModalProps {
  lang: Language;
  dayNumber: number;
  matches: PhotoMatchResult[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

function getTierLabel(tier: MatchTier, lang: Language): string {
  if (tier === 'strong') return lang === 'hi' ? 'सटीक मिलान' : 'Strong match';
  if (tier === 'good') return lang === 'hi' ? 'अच्छा मिलान' : 'Good match';
  return lang === 'hi' ? 'संभावित मिलान' : 'Possible match';
}

export function PhotoLightboxModal({
  lang,
  dayNumber,
  matches,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const current = matches[activeIndex];
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < matches.length - 1;

  useEffect(() => {
    setImgFailed(false);
  }, [activeIndex, current?.photoId]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onChangeIndex(activeIndex - 1);
      } else if (e.key === 'ArrowRight' && hasNext) {
        onChangeIndex(activeIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, hasNext, hasPrev, onChangeIndex, onClose]);

  if (!current) return null;

  const highResThumb = getDriveThumbnailUrl(current.photoId, 1600);
  const driveUrl = getDriveViewUrl(current.photoId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'hi' ? 'फ़ोटो पूर्वावलोकन' : 'Photo preview'}
      className="fixed inset-0 z-50 bg-black/92 flex flex-col justify-between p-3 sm:p-6"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 text-ivory">
        <p className="text-xs sm:text-sm font-medium text-ivory/90 tabular-nums truncate">
          <span>{getTierLabel(current.tier, lang)}</span>
          <span className="mx-2 text-ivory/40" aria-hidden="true">·</span>
          <span>{lang === 'hi' ? `दिन ${dayNumber}` : `Day ${dayNumber}`}</span>
          <span className="mx-2 text-ivory/40" aria-hidden="true">·</span>
          <span>
            {activeIndex + 1} / {matches.length}
          </span>
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'hi' ? 'बंद करें' : 'Close preview'}
          className="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-white/10 hover:bg-white/20 text-ivory transition-colors cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Media Frame */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center my-3">
        {hasPrev && (
          <button
            type="button"
            onClick={() => onChangeIndex(activeIndex - 1)}
            aria-label={lang === 'hi' ? 'पिछली फ़ोटो' : 'Previous photo'}
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-sm bg-white/10 hover:bg-white/20 text-ivory transition-colors cursor-pointer mr-4 shrink-0"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <div className="relative max-w-5xl w-full h-full flex items-center justify-center overflow-hidden">
          {imgFailed ? (
            <div className="flex flex-col items-center justify-center gap-3 text-center px-6 py-12 bg-[#2B1514] border border-ivory/15 rounded-sm text-ivory max-w-md w-full">
              <ImageOff className="w-8 h-8 text-gold" aria-hidden="true" />
              <p className="text-sm font-medium text-ivory/90">
                {lang === 'hi'
                  ? 'पूर्वावलोकन लोड नहीं हो सका। आप इस फ़ोटो को सीधे Google Drive पर खोल सकते हैं।'
                  : 'Preview could not load here. You can open the full photo directly on Google Drive.'}
              </p>
            </div>
          ) : (
            <img
              src={highResThumb}
              alt={
                current.photoName ||
                (lang === 'hi'
                  ? `स्वदेशी मेला दिन ${dayNumber} फ़ोटो`
                  : `Swadeshi Mela Day ${dayNumber} photo`)
              }
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain rounded-sm"
            />
          )}
        </div>

        {hasNext && (
          <button
            type="button"
            onClick={() => onChangeIndex(activeIndex + 1)}
            aria-label={lang === 'hi' ? 'अगली फ़ोटो' : 'Next photo'}
            className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-sm bg-white/10 hover:bg-white/20 text-ivory transition-colors cursor-pointer ml-4 shrink-0"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/15">
        <div className="flex sm:hidden items-center gap-3 w-full">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => onChangeIndex(activeIndex - 1)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 text-xs font-semibold bg-white/10 text-ivory disabled:opacity-35 rounded-sm cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            {lang === 'hi' ? 'पिछली' : 'Prev'}
          </button>
          <button
            type="button"
            disabled={!hasNext}
            onClick={() => onChangeIndex(activeIndex + 1)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 text-xs font-semibold bg-white/10 text-ivory disabled:opacity-35 rounded-sm cursor-pointer"
          >
            {lang === 'hi' ? 'अगली' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p className="hidden sm:block text-xs text-ivory/65 truncate max-w-md">
          {current.photoName || ''}
        </p>

        <a
          href={driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-extrabold text-[#3A0C0C] bg-gold hover:bg-[#F7C95F] rounded-sm whitespace-nowrap shrink-0 transition-colors"
        >
          {lang === 'hi' ? 'Google Drive पर पूर्ण फ़ोटो खोलें' : 'Open Full Photo on Drive'}
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
      </div>
    </div>
  );
}
