import { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, Check, RefreshCw, RotateCcw, Upload, X } from 'lucide-react';
import type { Language } from './Header';

interface SelfieCameraModalProps {
  lang: Language;
  onCapture: (file: File) => void;
  onClose: () => void;
  onFallbackUpload: () => void;
}

export function SelfieCameraModal({
  lang,
  onCapture,
  onClose,
  onFallbackUpload,
}: SelfieCameraModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [status, setStatus] = useState<'starting' | 'live' | 'captured' | 'error'>('starting');
  const [errorMsg, setErrorMsg] = useState('');
  const [capturedUrl, setCapturedUrl] = useState('');
  const [capturedBlob, setCapturedBlob] = useState<Blob | null>(null);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(
    async (mode: 'user' | 'environment') => {
      stopStream();
      setStatus('starting');
      setErrorMsg('');

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setStatus('error');
        setErrorMsg(
          lang === 'hi'
            ? 'इस ब्राउज़र में लाइव कैमरा उपलब्ध नहीं है। आप नीचे से सीधे फ़ोटो अपलोड कर सकते हैं।'
            : 'Live camera is not available in this browser. You can upload a photo directly below.'
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: mode },
            width: { ideal: 960 },
            height: { ideal: 960 },
          },
          audio: false,
        });

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setStatus('live');
      } catch (err) {
        setStatus('error');
        const isDenied =
          err instanceof DOMException &&
          (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError');
        setErrorMsg(
          isDenied
            ? lang === 'hi'
              ? 'कैमरा अनुमति बंद है। ब्राउज़र में कैमरा अनुमति दें या नीचे से फ़ोटो चुनें।'
              : 'Camera permission was denied. Please allow camera access or upload a photo below.'
            : lang === 'hi'
              ? 'कैमरा शुरू नहीं हो सका। कृपया नीचे से गैलरी फ़ोटो चुनें।'
              : 'Could not start the camera. Please choose a photo from your gallery below.'
        );
      }
    },
    [lang, stopStream]
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    void startCamera(facingMode);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      stopStream();
    };
  }, [facingMode, onClose, startCamera, stopStream]);

  useEffect(() => {
    return () => {
      if (capturedUrl) URL.revokeObjectURL(capturedUrl);
    };
  }, [capturedUrl]);

  const handleSnap = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Save natural upright orientation (mirror front camera to match the preview)
    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        if (capturedUrl) URL.revokeObjectURL(capturedUrl);
        const url = URL.createObjectURL(blob);
        setCapturedBlob(blob);
        setCapturedUrl(url);
        setStatus('captured');
        stopStream();
      },
      'image/jpeg',
      0.92
    );
  };

  const handleRetake = () => {
    if (capturedUrl) {
      URL.revokeObjectURL(capturedUrl);
      setCapturedUrl('');
    }
    setCapturedBlob(null);
    void startCamera(facingMode);
  };

  const handleUseSelfie = () => {
    if (!capturedBlob) return;
    const file = new File([capturedBlob], `selfie-${Date.now()}.jpg`, {
      type: 'image/jpeg',
    });
    stopStream();
    onCapture(file);
  };

  const handleSwitchCamera = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'hi' ? 'सेल्फ़ी कैमरा' : 'Selfie camera'}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-3 sm:p-6"
    >
      <div className="relative w-full max-w-lg bg-ivory text-ink border-2 border-gold rounded-sm overflow-hidden shadow-xl flex flex-col">
        {/* Header */}
        <div className="px-4 py-3 bg-maroon text-ivory flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Camera className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
            <h3 className="font-display font-bold text-base sm:text-lg truncate">
              {lang === 'hi' ? 'सेल्फ़ी लें' : 'Take a Selfie'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'hi' ? 'बंद करें' : 'Close camera'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-black/20 hover:bg-black/35 text-ivory transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Camera Viewport */}
        <div className="relative aspect-[3/4] sm:aspect-[4/3] w-full bg-[#1C0B0B] overflow-hidden flex items-center justify-center">
          {status === 'captured' && capturedUrl ? (
            <img
              src={capturedUrl}
              alt={lang === 'hi' ? 'कैप्चर की गई सेल्फ़ी' : 'Captured selfie'}
              className="w-full h-full object-cover"
            />
          ) : status === 'error' ? (
            <div className="px-6 py-10 text-center space-y-4 text-ivory max-w-sm">
              <Camera className="w-10 h-10 text-gold mx-auto opacity-85" aria-hidden="true" />
              <p className="text-sm font-medium leading-relaxed text-ivory/90">
                {errorMsg}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onFallbackUpload();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-extrabold text-[#3A0C0C] bg-gold hover:bg-[#F7C95F] rounded-sm cursor-pointer"
              >
                <Upload className="w-4 h-4 shrink-0" />
                {lang === 'hi' ? 'गैलरी से फ़ोटो चुनें' : 'Upload from Gallery'}
              </button>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className={`w-full h-full object-cover transition-opacity duration-200 ${
                  status === 'live' ? 'opacity-100' : 'opacity-0'
                } ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
              />

              {/* Clean Oval Face Framing Guide */}
              {status === 'live' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center p-8"
                >
                  <div className="w-48 h-60 sm:w-52 sm:h-64 rounded-full border-2 border-dashed border-gold/85 shadow-[0_0_0_9999px_rgba(0,0,0,0.28)]" />
                </div>
              )}

              {status === 'starting' && (
                <p className="absolute text-sm font-medium text-ivory/85 px-4 text-center">
                  {lang === 'hi' ? 'कैमरा शुरू हो रहा है...' : 'Starting camera...'}
                </p>
              )}
            </>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-4 py-3.5 bg-parchment border-t border-linen flex flex-col gap-2.5">
          {status === 'captured' ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleRetake}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] text-sm font-bold text-ink bg-ivory hover:bg-brass-soft border border-maroon/30 rounded-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                {lang === 'hi' ? 'फिर से लें' : 'Retake'}
              </button>
              <button
                type="button"
                onClick={handleUseSelfie}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] text-sm font-extrabold text-[#3A0C0C] bg-gold hover:bg-[#F7C95F] rounded-sm cursor-pointer"
              >
                <Check className="w-4 h-4 shrink-0" />
                {lang === 'hi' ? 'इस सेल्फ़ी से खोजें' : 'Use Selfie'}
              </button>
            </div>
          ) : status === 'live' ? (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSwitchCamera}
                aria-label={lang === 'hi' ? 'कैमरा बदलें' : 'Switch camera'}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 min-h-[48px] text-xs font-bold text-ink bg-ivory hover:bg-brass-soft border border-linen rounded-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">
                  {lang === 'hi' ? 'कैमरा बदलें' : 'Switch'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleSnap}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-sm font-extrabold text-ivory bg-maroon hover:bg-maroon-deep active:scale-[0.98] rounded-sm cursor-pointer whitespace-nowrap"
              >
                <Camera className="w-4 h-4 shrink-0" />
                {lang === 'hi' ? 'फ़ोटो खींचें' : 'Capture Photo'}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onFallbackUpload();
                }}
                aria-label={lang === 'hi' ? 'गैलरी से चुनें' : 'Choose from gallery'}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 min-h-[48px] text-xs font-bold text-ink bg-ivory hover:bg-brass-soft border border-linen rounded-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <Upload className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">
                  {lang === 'hi' ? 'गैलरी' : 'Gallery'}
                </span>
              </button>
            </div>
          ) : null}

          <p className="text-[11px] text-muted text-center">
            {lang === 'hi'
              ? 'चेहरा बीच के घेरे में रखें · फ़ोटो केवल आपके फ़ोन पर प्रोसेस होती है।'
              : 'Center your face inside the oval · Processed locally, never uploaded.'}
          </p>
        </div>
      </div>
    </div>
  );
}
