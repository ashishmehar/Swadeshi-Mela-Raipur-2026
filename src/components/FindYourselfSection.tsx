import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ImageOff,
  Loader2,
  RotateCcw,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import type { DailyAlbum } from '../data/dailyAlbums';
import {
  fetchFaceManifest,
  getCachedDayFaceIndex,
  getDriveThumbnailUrl,
  getDriveViewUrl,
  getManifestDayModel,
  loadDayFaceIndex,
  type DecodedDayFaceIndex,
  type FaceEmbeddingModel,
  type FaceIndexManifestDay,
} from '../lib/faceIndex';
import { matchArcFaceDescriptorAgainstDay } from '../lib/arcfaceCore';
import {
  detectSelfieFacesArcFace,
  loadArcFaceModels,
  scheduleArcFaceIdlePreload,
} from '../lib/arcfaceMatcher';
import {
  detectSelfieFaces,
  loadFaceModels,
  matchDescriptorAgainstDay,
  type DetectedSelfieFace,
  type MatchSensitivity,
  type MatchTier,
  type PhotoMatchResult,
} from '../lib/faceMatcher';
import { CornerFiligree, DiamondBorderStrip, FlourishDivider, RibbonBanner } from './BrochureOrnaments';
import type { Language } from './Header';
import { PhotoLightboxModal } from './PhotoLightboxModal';
import { ScrollReveal } from './ScrollReveal';
import { SelfieCameraModal } from './SelfieCameraModal';

interface FindYourselfSectionProps {
  lang: Language;
  albums: DailyAlbum[];
  expanded: boolean;
  onExpandedChange: (next: boolean) => void;
}

function getTierLabel(tier: MatchTier, lang: Language): string {
  if (tier === 'strong') return lang === 'hi' ? 'सटीक मिलान' : 'Strong match';
  if (tier === 'good') return lang === 'hi' ? 'अच्छा मिलान' : 'Good match';
  return lang === 'hi' ? 'संभावित मिलान' : 'Possible match';
}

function MatchTile({
  match,
  dayNumber,
  lang,
  index,
  onOpen,
}: {
  match: PhotoMatchResult;
  dayNumber: number;
  lang: Language;
  index: number;
  onOpen: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const thumbUrl = getDriveThumbnailUrl(match.photoId, 640);
  const driveUrl = getDriveViewUrl(match.photoId);

  return (
    <article
      className="card-enter group flex flex-col bg-ivory border border-linen rounded-sm overflow-hidden transition-colors hover:border-maroon/50"
      style={{ animationDelay: `${Math.min(index * 45, 360)}ms` }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="relative aspect-[4/3] w-full bg-parchment overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-maroon"
      >
        {!loaded && !failed && (
          <div
            aria-hidden="true"
            className="fy-shimmer absolute inset-0 bg-gradient-to-br from-parchment to-linen/65"
          />
        )}

        {failed ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-3 text-center bg-gradient-to-br from-parchment to-brass-soft/70 text-maroon">
            <ImageOff className="w-6 h-6 opacity-80" aria-hidden="true" />
            <span className="text-[11px] font-semibold leading-snug">
              {lang === 'hi' ? 'Drive पर देखें' : 'View on Drive'}
            </span>
          </div>
        ) : (
          <img
            src={thumbUrl}
            alt={
              match.photoName ||
              (lang === 'hi' ? `दिन ${dayNumber} फ़ोटो` : `Day ${dayNumber} photo`)
            }
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-[opacity,transform] duration-300 group-hover:scale-[1.03] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </button>

      <div className="px-3 py-2.5 flex items-center justify-between gap-2 text-xs">
        <span className="text-muted truncate tabular-nums">
          <strong className="font-semibold text-ink">
            {getTierLabel(match.tier, lang)}
          </strong>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>{lang === 'hi' ? `दिन ${dayNumber}` : `Day ${dayNumber}`}</span>
        </span>

        <a
          href={driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={lang === 'hi' ? 'Google Drive पर खोलें' : 'Open on Google Drive'}
          className="inline-flex items-center gap-1 font-semibold text-maroon hover:text-maroon-deep whitespace-nowrap shrink-0"
        >
          <span>{lang === 'hi' ? 'Drive' : 'Drive'}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function MatchSkeletonGrid() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
    >
      {Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          className="bg-ivory border border-linen rounded-sm overflow-hidden"
        >
          <div className="fy-shimmer aspect-[4/3] w-full bg-parchment" />
          <div className="px-3 py-2.5 flex items-center justify-between gap-2">
            <div className="fy-shimmer h-3 w-20 bg-linen/70 rounded-sm" />
            <div className="fy-shimmer h-3 w-10 bg-linen/60 rounded-sm" />
          </div>
        </div>
      ))}
    </div>
  );
}

const SENSITIVITY_OPTIONS: Array<{
  id: MatchSensitivity;
  hi: string;
  en: string;
}> = [
  { id: 'strict', hi: 'सटीक', en: 'Strict' },
  { id: 'balanced', hi: 'संतुलित', en: 'Balanced' },
  { id: 'relaxed', hi: 'अधिक परिणाम', en: 'More Matches' },
];

function AnimatedPhotoCount({ target, durationMs = 780 }: { target: number; durationMs?: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (target <= 0) {
      setDisplay(0);
      return;
    }
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(target * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return <span className="tabular-nums">{display.toLocaleString()}</span>;
}

export function FindYourselfSection({
  lang,
  albums,
  expanded,
  onExpandedChange,
}: FindYourselfSectionProps) {

  const [manifestLoading, setManifestLoading] = useState(false);
  const [manifestError, setManifestError] = useState('');
  const [indexedDays, setIndexedDays] = useState<FaceIndexManifestDay[]>([]);

  const [modelStatusByEngine, setModelStatusByEngine] = useState<
    Record<FaceEmbeddingModel, 'idle' | 'loading' | 'ready' | 'error'>
  >({
    'face-api': 'idle',
    'arcface-buffalo-sc': 'idle',
  });
  const [modelProgressByEngine, setModelProgressByEngine] = useState<
    Record<FaceEmbeddingModel, number>
  >({
    'face-api': 0,
    'arcface-buffalo-sc': 0,
  });

  const [selectedDayNum, setSelectedDayNum] = useState<number | null>(null);
  const [dayLoading, setDayLoading] = useState(false);
  const [dayErrorNum, setDayErrorNum] = useState<number | null>(null);
  const [decodedDays, setDecodedDays] = useState<Record<number, DecodedDayFaceIndex>>({});
  const [bgFetchingDayNum, setBgFetchingDayNum] = useState<number | null>(null);

  const [selfieScanning, setSelfieScanning] = useState(false);
  const [selfieError, setSelfieError] = useState('');
  const [selfiePreview, setSelfiePreview] = useState<string>('');
  const [selfieFacesByModel, setSelfieFacesByModel] = useState<
    Record<FaceEmbeddingModel, DetectedSelfieFace[]>
  >({
    'face-api': [],
    'arcface-buffalo-sc': [],
  });
  const [activeFaceIdx, setActiveFaceIdx] = useState<number>(0);

  const [sensitivity, setSensitivity] = useState<MatchSensitivity>('relaxed');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [fetchingMatches, setFetchingMatches] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const selfieFileRef = useRef<File | null>(null);
  const tempPreviewUrlRef = useRef<string | null>(null);
  const fetchTimerRef = useRef<number | null>(null);
  const manifestFetchedRef = useRef(false);
  const activeDayReqRef = useRef(0);
  const lastAnimatedFaceKeyRef = useRef('');
  const scanGenRef = useRef(0);

  const triggerFetchingBeat = useCallback((durationMs = 520) => {
    setFetchingMatches(true);
    if (fetchTimerRef.current !== null) {
      window.clearTimeout(fetchTimerRef.current);
    }
    fetchTimerRef.current = window.setTimeout(() => {
      setFetchingMatches(false);
      fetchTimerRef.current = null;
    }, durationMs);
  }, []);

  useEffect(() => {
    return () => {
      if (tempPreviewUrlRef.current) {
        URL.revokeObjectURL(tempPreviewUrlRef.current);
      }
      if (fetchTimerRef.current !== null) {
        window.clearTimeout(fetchTimerRef.current);
      }
    };
  }, []);

  // Quietly peek at manifest.json during browser idle time and pre-cache ArcFace models if any day uses ArcFace
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    const checkAndPreload = () => {
      void fetchFaceManifest()
        .then((manifest) => {
          if (manifest.days.some((d) => d.model === 'arcface-buffalo-sc')) {
            scheduleArcFaceIdlePreload();
          }
        })
        .catch(() => {
          // Ignore idle peek failures
        });
    };
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(checkAndPreload, { timeout: 3500 });
    } else {
      const t = window.setTimeout(checkAndPreload, 2500);
      return () => window.clearTimeout(t);
    }
  }, []);

  const unindexedDays = useMemo(() => {
    const indexedSet = new Set(indexedDays.map((d) => d.dayNumber));
    return albums.filter((a) => !indexedSet.has(a.dayNumber));
  }, [albums, indexedDays]);

  const totalIndexedPhotos = useMemo(
    () => indexedDays.reduce((sum, day) => sum + (day.photoCount || 0), 0),
    [indexedDays]
  );

  const activeDayMeta = useMemo(
    () => indexedDays.find((d) => d.dayNumber === selectedDayNum) ?? null,
    [indexedDays, selectedDayNum]
  );

  const activePhotoCount = activeDayMeta?.photoCount || totalIndexedPhotos;

  const dayIndex = selectedDayNum !== null ? (decodedDays[selectedDayNum] ?? null) : null;
  const activeEngine: FaceEmbeddingModel = dayIndex?.model ?? getManifestDayModel(activeDayMeta);
  const modelStatus = modelStatusByEngine[activeEngine];
  const modelProgress = modelProgressByEngine[activeEngine];

  const selfieFaces = selfieFacesByModel[activeEngine];
  const hasAnySelfie =
    selfieFacesByModel['arcface-buffalo-sc'].length > 0 ||
    selfieFacesByModel['face-api'].length > 0;
  const activeFace = selfieFaces[activeFaceIdx] ?? selfieFaces[0] ?? null;

  const matchOneDay = useCallback(
    (idx: DecodedDayFaceIndex, face: DetectedSelfieFace): PhotoMatchResult[] => {
      if (idx.model === 'arcface-buffalo-sc') {
        return matchArcFaceDescriptorAgainstDay(face.descriptor, idx, sensitivity);
      }
      return matchDescriptorAgainstDay(face.descriptor, idx, sensitivity);
    },
    [sensitivity]
  );

  // Match ONLY the currently selected day in the foreground
  const matches = useMemo(() => {
    if (!activeFace || !dayIndex) return [];
    return matchOneDay(dayIndex, activeFace);
  }, [activeFace, dayIndex, matchOneDay]);

  // Fast counts for every day that has already finished loading (selected + background days)
  const matchCountsByDay = useMemo(() => {
    const counts: Record<number, number> = {};
    if (!hasAnySelfie) return counts;
    for (const day of indexedDays) {
      const idx = decodedDays[day.dayNumber];
      if (!idx) continue;
      const engineFaces = selfieFacesByModel[idx.model];
      const engineFace = engineFaces[activeFaceIdx] ?? engineFaces[0] ?? null;
      if (!engineFace) continue;
      counts[day.dayNumber] =
        day.dayNumber === selectedDayNum && idx.model === activeEngine
          ? matches.length
          : matchOneDay(idx, engineFace).length;
    }
    return counts;
  }, [
    hasAnySelfie,
    indexedDays,
    decodedDays,
    selfieFacesByModel,
    activeFaceIdx,
    selectedDayNum,
    activeEngine,
    matches.length,
    matchOneDay,
  ]);

  const otherDaysWithMatches = useMemo(() => {
    if (!hasAnySelfie) return [];
    return indexedDays
      .filter(
        (day) =>
          day.dayNumber !== selectedDayNum && (matchCountsByDay[day.dayNumber] ?? 0) > 0
      )
      .map((day) => ({ day, count: matchCountsByDay[day.dayNumber] }));
  }, [hasAnySelfie, indexedDays, selectedDayNum, matchCountsByDay]);

  const dayError =
    dayErrorNum !== null
      ? lang === 'hi'
        ? `दिन ${dayErrorNum} का फ़ेस इंडेक्स लोड नहीं हो सका। कृपया पुनः प्रयास करें।`
        : `Could not load Day ${dayErrorNum} face index. Please try again.`
      : '';

  const loadDay = useCallback(async (day: FaceIndexManifestDay) => {
    const reqId = activeDayReqRef.current + 1;
    activeDayReqRef.current = reqId;
    setSelectedDayNum(day.dayNumber);
    setDayErrorNum(null);
    setLightboxIndex(null);

    const cached = getCachedDayFaceIndex(day.dayNumber);
    if (cached) {
      setDayLoading(false);
      setDecodedDays((prev) =>
        prev[day.dayNumber] ? prev : { ...prev, [day.dayNumber]: cached }
      );
      return;
    }

    setDayLoading(true);
    try {
      const decoded = await loadDayFaceIndex(day);
      if (activeDayReqRef.current !== reqId) return;
      setDecodedDays((prev) =>
        prev[day.dayNumber] ? prev : { ...prev, [day.dayNumber]: decoded }
      );
    } catch {
      if (activeDayReqRef.current !== reqId) return;
      setDayErrorNum(day.dayNumber);
    } finally {
      if (activeDayReqRef.current === reqId) {
        setDayLoading(false);
      }
    }
  }, []);

  // Lazy-fetch manifest ONCE when user expands Find Yourself (never re-fetch on day switch)
  useEffect(() => {
    if (!expanded || manifestFetchedRef.current) return;

    let cancelled = false;
    manifestFetchedRef.current = true;
    setManifestLoading(true);
    setManifestError('');

    fetchFaceManifest()
      .then((manifest) => {
        if (cancelled) return;
        setIndexedDays(manifest.days);
        if (manifest.days.length > 0) {
          void loadDay(manifest.days[0]);
        }
      })
      .catch(() => {
        if (cancelled) return;
        manifestFetchedRef.current = false;
        setManifestError(
          lang === 'hi'
            ? 'खोज सूची लोड नहीं हो सकी। कृपया कुछ देर बाद पुनः प्रयास करें।'
            : 'Could not load indexed days right now. Please try again shortly.'
        );
      })
      .finally(() => {
        if (!cancelled) setManifestLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [expanded, lang, loadDay]);

  // Lazy-load the matching engine required by the currently selected day (and warm ArcFace if present)
  useEffect(() => {
    if (!expanded || indexedDays.length === 0) return;
    if (modelStatusByEngine[activeEngine] !== 'idle') return;

    let cancelled = false;
    setModelStatusByEngine((prev) => ({ ...prev, [activeEngine]: 'loading' }));
    setModelProgressByEngine((prev) => ({ ...prev, [activeEngine]: 0.1 }));

    const loader =
      activeEngine === 'arcface-buffalo-sc' ? loadArcFaceModels : loadFaceModels;

    loader((fraction) => {
      if (!cancelled) {
        setModelProgressByEngine((prev) => ({ ...prev, [activeEngine]: fraction }));
      }
    })
      .then(() => {
        if (!cancelled) {
          setModelStatusByEngine((prev) => ({ ...prev, [activeEngine]: 'ready' }));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setModelStatusByEngine((prev) => ({ ...prev, [activeEngine]: 'error' }));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [expanded, indexedDays.length, activeEngine, modelStatusByEngine]);

  const runDetectionForEngine = useCallback(
    async (file: File, engine: FaceEmbeddingModel) => {
      if (engine === 'arcface-buffalo-sc') {
        return await detectSelfieFacesArcFace(file);
      }
      return await detectSelfieFaces(file);
    },
    []
  );

  // If user switches between a legacy face-api day and an upgraded ArcFace day with an active selfie,
  // transparently encode the same photo with the target day's engine without asking to re-upload.
  useEffect(() => {
    const file = selfieFileRef.current;
    if (!file || selfieScanning || !hasAnySelfie) return;
    if (selfieFacesByModel[activeEngine].length > 0) return;

    const myGen = scanGenRef.current;
    let cancelled = false;
    setSelfieScanning(true);
    setSelfieError('');

    runDetectionForEngine(file, activeEngine)
      .then(({ faces }) => {
        if (cancelled || scanGenRef.current !== myGen) return;
        setModelStatusByEngine((prev) => ({ ...prev, [activeEngine]: 'ready' }));
        setSelfieFacesByModel((prev) => ({ ...prev, [activeEngine]: faces }));
        if (faces.length === 0) {
          setSelfieError(
            lang === 'hi'
              ? 'इस फ़ोटो में कोई स्पष्ट चेहरा नहीं मिला। कृपया रोशनी में सामने देखकर ली गई साफ़ फ़ोटो चुनें।'
              : 'No clear face was detected. Please upload a brighter, front-facing solo photo.'
          );
        }
      })
      .catch(() => {
        if (cancelled || scanGenRef.current !== myGen) return;
        setSelfieError(
          lang === 'hi'
            ? 'फ़ोटो स्कैन करने में समस्या आई। कृपया दूसरी फ़ोटो आज़माएँ।'
            : 'Could not scan this photo. Please try a different image.'
        );
      })
      .finally(() => {
        if (!cancelled && scanGenRef.current === myGen) {
          setSelfieScanning(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeEngine, hasAnySelfie, selfieFacesByModel, selfieScanning, lang, runDetectionForEngine]);

  const processSelfieFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setSelfieError(
        lang === 'hi'
          ? 'कृपया एक मान्य फ़ोटो (JPG/PNG) चुनें।'
          : 'Please select a valid image file (JPG or PNG).'
      );
      return;
    }

    const myGen = scanGenRef.current + 1;
    scanGenRef.current = myGen;
    selfieFileRef.current = file;

    // Show the uploaded/captured selfie immediately so the golden biometric scan animation plays right away
    if (tempPreviewUrlRef.current) {
      URL.revokeObjectURL(tempPreviewUrlRef.current);
    }
    const instantUrl = URL.createObjectURL(file);
    tempPreviewUrlRef.current = instantUrl;

    setSelfiePreview(instantUrl);
    setSelfieScanning(true);
    setSelfieError('');
    setSelfieFacesByModel({ 'face-api': [], 'arcface-buffalo-sc': [] });
    setActiveFaceIdx(0);
    setLightboxIndex(null);

    try {
      const targetEngine = activeEngine;
      const { faces, previewDataUrl } = await runDetectionForEngine(file, targetEngine);
      if (scanGenRef.current !== myGen) return;

      setSelfiePreview(previewDataUrl);
      if (tempPreviewUrlRef.current === instantUrl) {
        URL.revokeObjectURL(instantUrl);
        tempPreviewUrlRef.current = null;
      }
      setModelStatusByEngine((prev) => ({ ...prev, [targetEngine]: 'ready' }));
      if (faces.length === 0) {
        setSelfieError(
          lang === 'hi'
            ? 'इस फ़ोटो में कोई स्पष्ट चेहरा नहीं मिला। कृपया रोशनी में सामने देखकर ली गई साफ़ फ़ोटो चुनें।'
            : 'No clear face was detected. Please upload a brighter, front-facing solo photo.'
        );
      } else {
        setSelfieFacesByModel((prev) => ({ ...prev, [targetEngine]: faces }));
        setActiveFaceIdx(0);
      }
    } catch {
      if (scanGenRef.current !== myGen) return;
      setSelfieError(
        lang === 'hi'
          ? 'फ़ोटो स्कैन करने में समस्या आई। कृपया दूसरी फ़ोटो आज़माएँ।'
          : 'Could not scan this photo. Please try a different image.'
      );
    } finally {
      if (scanGenRef.current === myGen) {
        setSelfieScanning(false);
      }
      // Reset input so re-selecting the same photo triggers change again
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSelfieChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processSelfieFile(file);
  };

  const handleCameraCapture = (file: File) => {
    setCameraOpen(false);
    void processSelfieFile(file);
  };

  const resetSelfie = () => {
    scanGenRef.current += 1;
    selfieFileRef.current = null;
    if (tempPreviewUrlRef.current) {
      URL.revokeObjectURL(tempPreviewUrlRef.current);
      tempPreviewUrlRef.current = null;
    }
    if (fetchTimerRef.current !== null) {
      window.clearTimeout(fetchTimerRef.current);
      fetchTimerRef.current = null;
    }
    setFetchingMatches(false);
    setBgFetchingDayNum(null);
    lastAnimatedFaceKeyRef.current = '';
    setSelfiePreview('');
    setSelfieFacesByModel({ 'face-api': [], 'arcface-buffalo-sc': [] });
    setActiveFaceIdx(0);
    setSelfieError('');
    setLightboxIndex(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Trigger a smooth Ashish AI fetching animation when a new selfie/face is scanned (instant switch for cached days)
  const activeFaceKey = activeFace ? `${activeFace.index}-${activeFace.box.x.toFixed(3)}` : '';
  useEffect(() => {
    if (!activeFaceKey || !dayIndex) return;
    if (lastAnimatedFaceKeyRef.current === activeFaceKey) return;
    lastAnimatedFaceKeyRef.current = activeFaceKey;
    triggerFetchingBeat(920);
  }, [activeFaceKey, dayIndex, triggerFetchingBeat]);

  // After the selected day is scanned and visible, silently prefetch remaining days in the background
  const hasVisibleSelectedDay = Boolean(
    activeFace && dayIndex && !selfieScanning && !dayLoading && !fetchingMatches
  );
  const missingBgDayNumbersKey = useMemo(() => {
    if (!hasVisibleSelectedDay) return '';
    return indexedDays
      .filter((day) => day.dayNumber !== selectedDayNum && !decodedDays[day.dayNumber])
      .map((day) => day.dayNumber)
      .join(',');
  }, [hasVisibleSelectedDay, indexedDays, selectedDayNum, decodedDays]);

  useEffect(() => {
    if (!hasVisibleSelectedDay || !missingBgDayNumbersKey) {
      setBgFetchingDayNum(null);
      return;
    }

    const pendingDayNums = missingBgDayNumbersKey.split(',').map(Number);
    const pendingDays = pendingDayNums
      .map((num) => indexedDays.find((d) => d.dayNumber === num))
      .filter((d): d is FaceIndexManifestDay => Boolean(d));

    if (pendingDays.length === 0) {
      setBgFetchingDayNum(null);
      return;
    }

    let cancelled = false;

    const runBackgroundPrefetch = async () => {
      for (const day of pendingDays) {
        if (cancelled) return;
        setBgFetchingDayNum(day.dayNumber);
        // Yield briefly so the visible results & Drive thumbnails paint smoothly
        await new Promise((resolve) => window.setTimeout(resolve, 120));
        if (cancelled) return;
        try {
          const decoded = await loadDayFaceIndex(day);
          if (cancelled) return;
          setDecodedDays((prev) =>
            prev[day.dayNumber] ? prev : { ...prev, [day.dayNumber]: decoded }
          );
        } catch {
          // Silently skip failed background day; user can retry by clicking that tab
        }
      }
      if (!cancelled) {
        setBgFetchingDayNum(null);
      }
    };

    void runBackgroundPrefetch();

    return () => {
      cancelled = true;
    };
  }, [hasVisibleSelectedDay, missingBgDayNumbersKey, indexedDays]);

  return (
    <section
      id="find-yourself"
      className="py-8 sm:py-12 lg:py-16 bg-ivory border-b border-linen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="relative bg-parchment/60 border-2 border-gold/75 rounded-sm overflow-hidden">
            <DiamondBorderStrip />

            <div className="relative px-4 sm:px-8 lg:px-10 py-6 sm:py-8">
              <CornerFiligree
                position="tr"
                className="hidden sm:block absolute top-1.5 right-1.5 w-10 h-10 opacity-30"
              />

              {/* Inviting Collapsed / Toggle Header */}
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass tracking-wide">
                    <Sparkles className="w-3.5 h-3.5 text-maroon shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'hi'
                        ? 'आशीष मेहर द्वारा निर्मित फ़ेस रिकॉग्निशन · निःशुल्क एवं निजी'
                        : 'Face Recognition by Ashish Mehar · Free & Private'}
                    </span>
                  </p>
                  <div className="mt-2">
                    <RibbonBanner size="md">
                      {lang === 'hi' ? 'अपनी फ़ोटो खोजें' : 'Find Yourself'}
                    </RibbonBanner>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed">
                    {lang === 'hi'
                      ? 'अपनी एक सेल्फ़ी चुनें और आशीष AI बॉट आपके फ़ोन पर ही तुरंत आपकी सभी मेला फ़ोटो ढूंढ देगा। आपकी सेल्फ़ी कहीं अपलोड नहीं होती।'
                      : 'Upload or snap a selfie and let Ashish AI Bot privately find your mela photos right on your phone—your selfie is never uploaded or stored.'}
                  </p>
                </div>

                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => onExpandedChange(!expanded)}
                  className="btn-gold-shimmer w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-extrabold text-[#3A0C0C] bg-gold hover:bg-[#F7C95F] active:scale-[0.98] transition-all rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ScanFace className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {expanded
                    ? lang === 'hi'
                      ? 'फ़ेस फ़ाइंडर बंद करें'
                      : 'Hide Face Finder'
                    : lang === 'hi'
                      ? 'अपनी फ़ोटो खोजना शुरू करें'
                      : 'Open Face Finder'}
                  {expanded ? (
                    <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Expanded Workspace */}
              {expanded && (
                <div className="relative z-10 mt-6 pt-6 border-t border-linen space-y-6">
                  {/* Loading / Empty / Error States for Manifest */}
                  {manifestLoading && (
                    <div className="flex items-center gap-2.5 text-sm text-muted py-4">
                      <Loader2 className="w-4 h-4 animate-spin text-maroon shrink-0" />
                      <span>
                        {lang === 'hi'
                          ? 'उपलब्ध दिनों की सूची लोड हो रही है...'
                          : 'Loading searchable days...'}
                      </span>
                    </div>
                  )}

                  {manifestError && (
                    <p className="text-sm font-medium text-maroon py-3">
                      {manifestError}
                    </p>
                  )}

                  {!manifestLoading && !manifestError && indexedDays.length === 0 && (
                    <div className="bg-ivory border border-linen rounded-sm px-5 py-6 text-center space-y-2.5">
                      <ScanFace className="w-8 h-8 text-maroon mx-auto opacity-80" aria-hidden="true" />
                      <h3 className="font-display text-lg sm:text-xl text-maroon">
                        {lang === 'hi'
                          ? 'फ़ोटो खोज इंडेक्स अभी तैयार हो रहा है'
                          : 'Face search index is being prepared'}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted max-w-xl mx-auto leading-relaxed">
                        {lang === 'hi'
                          ? 'जैसे ही प्रत्येक दिन के फ़ोटो फ़ोल्डर स्कैन हो जाएंगे, वे दिन यहाँ खोज के लिए तुरंत दिखने लगेंगे। तब तक ऊपर दी गई दैनिक फ़ोटो गैलरी में सभी तस्वीरें देखें।'
                          : 'As soon as each day folder finishes indexing, it will appear right here for instant selfie search. In the meantime, browse all albums in the Daily Photo Gallery above.'}
                      </p>
                    </div>
                  )}

                  {/* Active Search Controls once at least 1 day is indexed */}
                  {!manifestLoading && indexedDays.length > 0 && (
                    <>
                      {/* Step 1: Day Selector */}
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-bold text-ink">
                            {lang === 'hi' ? '1. दिन चुनें' : '1. Choose a Day'}
                          </p>
                          {activeDayMeta && (
                            <p className="text-xs text-muted tabular-nums">
                              <span>
                                {activeDayMeta.photoCount.toLocaleString()}{' '}
                                {lang === 'hi' ? 'फ़ोटो' : 'photos'}
                              </span>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span>
                                {activeDayMeta.faceCount.toLocaleString()}{' '}
                                {lang === 'hi' ? 'चेहरे' : 'faces'}
                              </span>
                              {activeDayMeta.dateLabel && (
                                <>
                                  <span className="mx-1.5" aria-hidden="true">·</span>
                                  <span>{activeDayMeta.dateLabel}</span>
                                </>
                              )}
                            </p>
                          )}
                        </div>

                        <div
                          role="tablist"
                          aria-label={lang === 'hi' ? 'खोज के लिए दिन चुनें' : 'Select day to search'}
                          className="flex flex-wrap items-center gap-2"
                        >
                          {indexedDays.map((day) => {
                            const active = selectedDayNum === day.dayNumber;
                            const count = activeFace ? matchCountsByDay[day.dayNumber] : undefined;
                            const isBgLoading = bgFetchingDayNum === day.dayNumber && !active;
                            return (
                              <button
                                key={day.dayNumber}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => void loadDay(day)}
                                className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                  active
                                    ? 'bg-maroon text-ivory border-maroon'
                                    : 'bg-ivory text-ink border-linen hover:border-maroon/50 hover:text-maroon'
                                }`}
                              >
                                <span>{lang === 'hi' ? `दिन ${day.dayNumber}` : `Day ${day.dayNumber}`}</span>
                                {isBgLoading && (
                                  <Loader2
                                    className="w-3 h-3 animate-spin text-maroon/80 shrink-0"
                                    aria-hidden="true"
                                  />
                                )}
                                {count !== undefined && (
                                  <span
                                    className={`px-1.5 py-0.5 text-[10px] leading-none font-bold rounded-sm tabular-nums ${
                                      active
                                        ? 'bg-gold text-[#3A0C0C]'
                                        : count > 0
                                          ? 'bg-maroon/10 text-maroon'
                                          : 'bg-parchment text-muted'
                                    }`}
                                  >
                                    {count}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {bgFetchingDayNum !== null && (
                          <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                            <Loader2 className="w-3 h-3 animate-spin text-maroon/80 shrink-0" aria-hidden="true" />
                            <span>
                              {lang === 'hi'
                                ? `अन्य दिन पृष्ठभूमि में तैयार हो रहे हैं (दिन ${bgFetchingDayNum})...`
                                : `Checking other days in the background (Day ${bgFetchingDayNum})...`}
                            </span>
                          </p>
                        )}

                        {unindexedDays.length > 0 && (
                          <p className="text-xs text-muted">
                            {lang === 'hi'
                              ? `शीघ्र उपलब्ध: ${unindexedDays.map((d) => `दिन ${d.dayNumber}`).join(' · ')}`
                              : `Indexing soon: ${unindexedDays.map((d) => `Day ${d.dayNumber}`).join(' · ')}`}
                          </p>
                        )}

                        {dayLoading && (
                          <p className="inline-flex items-center gap-2 text-xs text-muted">
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-maroon" />
                            <span>
                              {lang === 'hi'
                                ? `दिन ${selectedDayNum} की फ़ोटो सूची लोड हो रही है...`
                                : `Loading Day ${selectedDayNum} index...`}
                            </span>
                          </p>
                        )}

                        {dayError && (
                          <p className="text-xs font-medium text-maroon">{dayError}</p>
                        )}
                      </div>

                      <FlourishDivider />

                      {/* Step 2: One-time model load notice + Selfie upload */}
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-bold text-ink">
                            {lang === 'hi'
                              ? '2. अपनी सेल्फ़ी या साफ़ फ़ोटो चुनें'
                              : '2. Upload or Snap a Clear Selfie'}
                          </p>
                          <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                            <ShieldCheck className="w-3.5 h-3.5 text-maroon shrink-0" aria-hidden="true" />
                            <span>
                              {lang === 'hi'
                                ? 'केवल आपके फ़ोन पर प्रोसेस — कहीं अपलोड नहीं'
                                : 'Runs on your device — never uploaded'}
                            </span>
                          </p>
                        </div>

                        {modelStatus === 'loading' && (
                          <div className="space-y-1.5">
                            <p className="text-xs text-muted">
                              {lang === 'hi'
                                ? 'फ़ेस खोज इंजन तैयार हो रहा है (केवल पहली बार डाउनलोड — आगे तुरंत खुलेगा)...'
                                : 'Preparing face finder — cached on your device after this one-time download...'}
                            </p>
                            <div className="w-full h-1.5 bg-linen rounded-sm overflow-hidden">
                              <div
                                className="h-full bg-maroon transition-transform duration-300 origin-left"
                                style={{ transform: `scaleX(${Math.max(0.1, modelProgress)})` }}
                              />
                            </div>
                          </div>
                        )}

                        {modelStatus === 'error' && (
                          <div className="flex flex-wrap items-center justify-between gap-3 py-2 text-xs text-maroon">
                            <span>
                              {lang === 'hi'
                                ? 'फ़ेस खोज मॉडल लोड नहीं हो सका। कृपया इंटरनेट जांचकर पुनः प्रयास करें।'
                                : 'Could not load the face search model. Please check your connection and retry.'}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setModelStatusByEngine((prev) => ({
                                  ...prev,
                                  [activeEngine]: 'idle',
                                }))
                              }
                              className="px-3 py-2 min-h-[40px] font-bold bg-ivory border border-maroon/40 rounded-sm hover:bg-brass-soft cursor-pointer"
                            >
                              {lang === 'hi' ? 'पुनः प्रयास करें' : 'Retry'}
                            </button>
                          </div>
                        )}

                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleSelfieChange}
                          className="sr-only"
                          id="find-yourself-upload"
                        />

                        {!selfiePreview ? (
                          <div className="bg-ivory border border-dashed border-maroon/45 rounded-sm p-5 sm:p-7 space-y-4 text-center">
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                              <button
                                type="button"
                                disabled={selfieScanning}
                                onClick={() => setCameraOpen(true)}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-extrabold text-ivory bg-maroon hover:bg-maroon-deep active:scale-[0.98] disabled:opacity-60 rounded-sm whitespace-nowrap transition-colors cursor-pointer"
                              >
                                <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
                                {lang === 'hi' ? 'अभी सेल्फ़ी लें' : 'Take Selfie Now'}
                              </button>

                              <label
                                htmlFor="find-yourself-upload"
                                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-bold text-maroon bg-parchment hover:bg-brass-soft border border-maroon/40 rounded-sm whitespace-nowrap transition-colors ${
                                  modelStatus === 'loading'
                                    ? 'opacity-65 cursor-wait'
                                    : 'cursor-pointer'
                                }`}
                              >
                                <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
                                {lang === 'hi' ? 'गैलरी से फ़ोटो चुनें' : 'Upload from Gallery'}
                              </label>
                            </div>
                            <p className="text-xs text-muted">
                              {lang === 'hi'
                                ? 'अच्छे परिणाम के लिए सामने से ली गई, साफ़ एवं रोशनी वाली फ़ोटो चुनें।'
                                : 'For best results, take or upload a bright, front-facing solo photo.'}
                            </p>
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row items-start gap-5 bg-ivory border border-linen rounded-sm p-4">
                            <div className="relative w-full sm:w-44 shrink-0 bg-parchment rounded-sm overflow-hidden">
                              <img
                                src={selfiePreview}
                                alt={lang === 'hi' ? 'अपलोड की गई सेल्फ़ी' : 'Uploaded selfie'}
                                className={`w-full h-auto block transition-opacity duration-300 ${
                                  selfieScanning ? 'opacity-90' : 'opacity-100'
                                }`}
                              />

                              {selfieScanning && (
                                <div aria-hidden="true" className="absolute inset-0 bg-[#2C0909]/25">
                                  <div className="fy-scan-grid" />
                                  <div className="fy-scan-beam" />
                                  <span className="fy-reticle-corner absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-gold" />
                                  <span className="fy-reticle-corner absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-gold" />
                                  <span className="fy-reticle-corner absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-gold" />
                                  <span className="fy-reticle-corner absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-gold" />
                                </div>
                              )}

                              {!selfieScanning &&
                                selfieFaces.length === 1 &&
                                activeFace && (
                                  <div
                                    aria-hidden="true"
                                    className="fy-face-lock absolute pointer-events-none"
                                    style={{
                                      left: `${activeFace.box.x * 100}%`,
                                      top: `${activeFace.box.y * 100}%`,
                                      width: `${activeFace.box.width * 100}%`,
                                      height: `${activeFace.box.height * 100}%`,
                                    }}
                                  >
                                    <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gold shadow-sm" />
                                    <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-gold shadow-sm" />
                                    <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-gold shadow-sm" />
                                    <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gold shadow-sm" />
                                  </div>
                                )}

                              {selfieFaces.length > 1 &&
                                selfieFaces.map((face) => {
                                  const isSelected = face.index === activeFaceIdx;
                                  return (
                                    <button
                                      key={face.index}
                                      type="button"
                                      onClick={() => setActiveFaceIdx(face.index)}
                                      aria-label={
                                        lang === 'hi'
                                          ? `चेहरा ${face.index + 1} चुनें`
                                          : `Select face ${face.index + 1}`
                                      }
                                      className={`fy-face-lock absolute border-2 transition-all cursor-pointer ${
                                        isSelected
                                          ? 'border-gold shadow-[0_0_0_2px_rgba(139,28,24,0.88)] scale-[1.01]'
                                          : 'border-ivory/80 hover:border-gold'
                                      }`}
                                      style={{
                                        left: `${face.box.x * 100}%`,
                                        top: `${face.box.y * 100}%`,
                                        width: `${face.box.width * 100}%`,
                                        height: `${face.box.height * 100}%`,
                                      }}
                                    >
                                      <span className="absolute -top-5 left-0 px-1.5 py-0.5 text-[10px] font-bold bg-maroon text-ivory leading-none tabular-nums">
                                        {face.index + 1}
                                      </span>
                                    </button>
                                  );
                                })}
                            </div>

                            <div className="flex-1 space-y-3">
                              {selfieScanning ? (
                                <div className="space-y-2.5">
                                  <div className="inline-flex items-center gap-2.5">
                                    <span className="relative w-7 h-7 rounded-full bg-maroon text-gold inline-flex items-center justify-center shrink-0">
                                      <span className="fy-pulse-ring" aria-hidden="true" />
                                      <ScanFace className="w-4 h-4 relative z-10" aria-hidden="true" />
                                    </span>
                                    <p className="text-sm font-bold text-maroon">
                                      {lang === 'hi'
                                        ? 'आशीष AI बॉट आपका चेहरा स्कैन कर रहा है...'
                                        : 'Ashish AI Bot is scanning your face...'}
                                    </p>
                                  </div>
                                  <div className="w-full max-w-xs h-1.5 bg-linen rounded-sm overflow-hidden">
                                    <div className="fy-progress-bar bg-gradient-to-r from-maroon via-gold to-maroon" />
                                  </div>
                                  <p className="text-xs text-muted tabular-nums">
                                    {activePhotoCount > 0
                                      ? lang === 'hi'
                                        ? `${activePhotoCount.toLocaleString()} फ़ोटो में मिलान की तैयारी · सीधे आपके फ़ोन पर`
                                        : `Preparing to match across ${activePhotoCount.toLocaleString()} photos · privately on your device`
                                      : lang === 'hi'
                                        ? 'बस कुछ क्षण — मिलान सीधे आपके फ़ोन पर हो रहा है'
                                        : 'Just a moment — scanning safely on your device'}
                                  </p>
                                </div>
                              ) : selfieFaces.length > 1 ? (
                                <div className="space-y-2">
                                  <p className="text-sm font-bold text-ink">
                                    {lang === 'hi'
                                      ? `${selfieFaces.length} चेहरे मिले — जिस व्यक्ति को खोजना है उस पर टैप करें`
                                      : `${selfieFaces.length} faces detected — tap which person to search`}
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {selfieFaces.map((face) => (
                                      <button
                                        key={face.index}
                                        type="button"
                                        onClick={() => setActiveFaceIdx(face.index)}
                                        className={`px-3 py-1.5 min-h-[38px] text-xs font-bold rounded-sm border cursor-pointer tabular-nums ${
                                          face.index === activeFaceIdx
                                            ? 'bg-maroon text-ivory border-maroon'
                                            : 'bg-parchment text-ink border-linen hover:border-maroon/50'
                                        }`}
                                      >
                                        {lang === 'hi'
                                          ? `चेहरा ${face.index + 1}`
                                          : `Face ${face.index + 1}`}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              ) : selfieFaces.length === 1 ? (
                                <p className="text-sm font-bold text-ink">
                                  {lang === 'hi'
                                    ? 'चेहरा पहचान लिया गया — नीचे मिलान देखें'
                                    : 'Face detected — see your matching photos below'}
                                </p>
                              ) : null}

                              {selfieError && (
                                <p className="text-xs sm:text-sm font-medium text-maroon">
                                  {selfieError}
                                </p>
                              )}

                              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                <button
                                  type="button"
                                  onClick={() => setCameraOpen(true)}
                                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-bold text-ivory bg-maroon hover:bg-maroon-deep rounded-sm whitespace-nowrap cursor-pointer"
                                >
                                  <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  {lang === 'hi' ? 'नई सेल्फ़ी लें' : 'Take Selfie'}
                                </button>
                                <label
                                  htmlFor="find-yourself-upload"
                                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-bold text-maroon bg-parchment hover:bg-brass-soft border border-maroon/35 rounded-sm whitespace-nowrap cursor-pointer"
                                >
                                  <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  {lang === 'hi' ? 'दूसरी फ़ोटो चुनें' : 'Change Photo'}
                                </label>
                                <button
                                  type="button"
                                  onClick={resetSelfie}
                                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-bold text-ink bg-ivory hover:bg-brass-soft border border-linen rounded-sm whitespace-nowrap cursor-pointer"
                                >
                                  <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  {lang === 'hi' ? 'हटाएँ' : 'Clear'}
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Step 3: Ashish AI Fetching Radar Card & Skeleton Grid */}
                      {activeFace && (dayLoading || fetchingMatches) && (
                        <>
                          <FlourishDivider />
                          <div className="space-y-4">
                            <div className="bg-ivory border border-gold/70 rounded-sm p-4 sm:p-6 space-y-4">
                              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                                <div className="relative w-12 h-12 rounded-full bg-maroon text-gold inline-flex items-center justify-center shrink-0">
                                  <span className="fy-pulse-ring" aria-hidden="true" />
                                  <ScanFace className="w-6 h-6 relative z-10" aria-hidden="true" />
                                </div>

                                <div className="flex-1 min-w-0 space-y-1">
                                  <p className="text-[11px] font-bold tracking-wider uppercase text-brass">
                                    {lang === 'hi'
                                      ? 'फ़ेस रिकॉग्निशन · आशीष मेहर'
                                      : 'Face Recognition by Ashish Mehar'}
                                  </p>
                                  <h3 className="font-display text-lg sm:text-2xl text-maroon leading-snug">
                                    {lang === 'hi' ? (
                                      <>
                                        आशीष AI बॉट <AnimatedPhotoCount target={activePhotoCount} /> फ़ोटो में आपकी तस्वीरें खोज रहा है...
                                      </>
                                    ) : (
                                      <>
                                        Ashish AI Bot is fetching your images from <AnimatedPhotoCount target={activePhotoCount} /> photos...
                                      </>
                                    )}
                                  </h3>
                                  <p className="text-xs text-muted tabular-nums">
                                    {activeDayMeta
                                      ? lang === 'hi'
                                        ? `दिन ${selectedDayNum ?? ''} · ${activeDayMeta.faceCount.toLocaleString()} स्कैन किए गए चेहरों से मिलान जारी`
                                        : `Day ${selectedDayNum ?? ''} · Matching against ${activeDayMeta.faceCount.toLocaleString()} indexed faces`
                                      : lang === 'hi'
                                        ? 'कृपया थोड़ी देर प्रतीक्षा करें...'
                                        : 'Fetching your matching photos...'}
                                  </p>
                                </div>
                              </div>

                              <div className="w-full h-1.5 bg-linen rounded-sm overflow-hidden">
                                <div className="fy-progress-bar bg-gradient-to-r from-maroon via-gold to-maroon" />
                              </div>

                              <div className="grid grid-cols-3 gap-2 pt-0.5 text-[11px] sm:text-xs font-semibold">
                                <div className="inline-flex items-center gap-1.5 text-maroon">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-maroon shrink-0" aria-hidden="true" />
                                  <span className="truncate">
                                    {lang === 'hi' ? 'चेहरा लॉक' : 'Face locked'}
                                  </span>
                                </div>
                                <div className="inline-flex items-center justify-center gap-1.5 text-ink">
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-maroon shrink-0" aria-hidden="true" />
                                  <span className="truncate tabular-nums">
                                    {lang === 'hi'
                                      ? `${activePhotoCount.toLocaleString()} फ़ोटो स्कैन`
                                      : `Scanning ${activePhotoCount.toLocaleString()}`}
                                  </span>
                                </div>
                                <div className="inline-flex items-center justify-end gap-1.5 text-muted">
                                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span className="truncate">
                                    {lang === 'hi' ? 'सटीक क्रम' : 'Best match order'}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <MatchSkeletonGrid />
                          </div>
                        </>
                      )}

                      {activeFace && dayIndex && !dayLoading && !fetchingMatches && (
                        <>
                          <FlourishDivider />
                          <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div>
                                <h3 className="font-display text-xl sm:text-2xl text-maroon">
                                  {lang === 'hi'
                                    ? `मिलती-जुलती फ़ोटो (${matches.length})`
                                    : `Matching Photos (${matches.length})`}
                                </h3>
                                <p className="text-xs text-muted mt-0.5 tabular-nums">
                                  {lang === 'hi'
                                    ? `दिन ${dayIndex.dayNumber} · ${activePhotoCount.toLocaleString()} फ़ोटो में से खोजी गई · आशीष मेहर AI`
                                    : `Day ${dayIndex.dayNumber} · Searched ${activePhotoCount.toLocaleString()} photos · Face Recognition by Ashish Mehar`}
                                </p>
                              </div>

                              <div
                                role="tablist"
                                aria-label={lang === 'hi' ? 'मिलान स्तर' : 'Match sensitivity'}
                                className="inline-flex items-center p-1 bg-ivory border border-linen rounded-sm self-start sm:self-auto"
                              >
                                {SENSITIVITY_OPTIONS.map((opt) => {
                                  const active = sensitivity === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      role="tab"
                                      aria-selected={active}
                                      onClick={() => setSensitivity(opt.id)}
                                      className={`px-3 py-1.5 min-h-[38px] text-xs font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                        active
                                          ? 'bg-maroon text-ivory'
                                          : 'text-muted hover:text-maroon'
                                      }`}
                                    >
                                      {lang === 'hi' ? opt.hi : opt.en}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {matches.length === 0 ? (
                              <div className="bg-ivory border border-linen rounded-sm px-5 py-8 text-center space-y-3">
                                <p className="text-sm font-bold text-ink">
                                  {lang === 'hi'
                                    ? 'इस स्तर पर कोई फ़ोटो नहीं मिली।'
                                    : 'No matching photos found at this setting.'}
                                </p>
                                <p className="text-xs sm:text-sm text-muted max-w-lg mx-auto">
                                  {sensitivity !== 'relaxed'
                                    ? lang === 'hi'
                                      ? 'मंच की रोशनी या साइड एंगल वाली फ़ोटो देखने के लिए "अधिक परिणाम" चुनें या दूसरा दिन जांचें।'
                                      : 'Try switching to "More Matches" to catch stage-lighting or side-angle photos, or pick another day.'
                                    : lang === 'hi'
                                      ? 'कृपया दूसरा दिन चुनकर देखें या सामने से ली गई साफ़ फ़ोटो आज़माएँ।'
                                      : 'Try picking another day or uploading a brighter, front-facing selfie.'}
                                </p>
                                {otherDaysWithMatches.length > 0 && (
                                  <div className="pt-1 flex flex-wrap items-center justify-center gap-2">
                                    <span className="text-xs font-semibold text-maroon">
                                      {lang === 'hi' ? 'इन दिनों में फ़ोटो मिलीं:' : 'Found matches in:'}
                                    </span>
                                    {otherDaysWithMatches.map(({ day, count }) => (
                                      <button
                                        key={day.dayNumber}
                                        type="button"
                                        onClick={() => void loadDay(day)}
                                        className="px-3 py-1.5 min-h-[36px] text-xs font-bold text-ivory bg-maroon hover:bg-maroon-deep rounded-sm tabular-nums cursor-pointer"
                                      >
                                        {lang === 'hi'
                                          ? `दिन ${day.dayNumber} (${count})`
                                          : `Day ${day.dayNumber} (${count})`}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                                {matches.map((match, idx) => (
                                  <MatchTile
                                    key={`${dayIndex.dayNumber}-${sensitivity}-${match.photoId}`}
                                    match={match}
                                    dayNumber={dayIndex.dayNumber}
                                    lang={lang}
                                    index={idx}
                                    onOpen={() => setLightboxIndex(idx)}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </>
                  )}

                  <div className="pt-4 border-t border-linen/80 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-muted">
                    <p className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-maroon/75 shrink-0" aria-hidden="true" />
                      <span>
                        {lang === 'hi'
                          ? 'फ़ेस रिकॉग्निशन सिस्टम: '
                          : 'Face Recognition System built by '}
                        <strong className="font-semibold text-ink">
                          {lang === 'hi' ? 'आशीष मेहर (Ashish AI Bot)' : 'Ashish Mehar (Ashish AI Bot)'}
                        </strong>
                      </span>
                    </p>
                    <a
                      href="mailto:me@ashishmehar.in"
                      className="font-semibold text-maroon hover:text-maroon-deep transition-colors"
                    >
                      me@ashishmehar.in
                    </a>
                  </div>
                </div>
              )}
            </div>

            <DiamondBorderStrip />
          </div>
        </ScrollReveal>
      </div>

      {cameraOpen && (
        <SelfieCameraModal
          lang={lang}
          onCapture={handleCameraCapture}
          onClose={() => setCameraOpen(false)}
          onFallbackUpload={() => fileInputRef.current?.click()}
        />
      )}

      {lightboxIndex !== null && dayIndex && (
        <PhotoLightboxModal
          lang={lang}
          dayNumber={dayIndex.dayNumber}
          matches={matches}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </section>
  );
}
