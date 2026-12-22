import type { DecodedDayFaceIndex } from './faceIndex';

export type MatchSensitivity = 'strict' | 'balanced' | 'relaxed';

export type MatchTier = 'strong' | 'good' | 'possible';

export interface DetectedSelfieFace {
  index: number;
  /** Normalized bounding box (0..1) relative to rendered preview image */
  box: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  descriptor: Float32Array;
}

export interface PhotoMatchResult {
  photoId: string;
  photoName?: string;
  distance: number;
  tier: MatchTier;
}

/**
 * Calibrated Euclidean distance thresholds for face_recognition_model (128-D).
 * Matches are always sorted strictly closest-first so real photos appear at the top.
 */
export const SENSITIVITY_THRESHOLDS: Record<MatchSensitivity, number> = {
  strict: 0.52,
  balanced: 0.62,
  relaxed: 0.70,
};

/**
 * Defaults to local `/models` static assets bundled with the app.
 * Set `VITE_FACE_MODELS_URL` to serve the exact same weights from GitHub Pages.
 */
export function getModelsBaseUrl(): string {
  const configured = import.meta.env.VITE_FACE_MODELS_URL;
  if (typeof configured === 'string' && configured.trim().length > 0) {
    return configured.trim().replace(/\/+$/, '');
  }
  return '/models';
}

type FaceApiModule = typeof import('@vladmandic/face-api');

let faceApiPromise: Promise<FaceApiModule> | null = null;
let modelsLoadPromise: Promise<FaceApiModule> | null = null;
let modelsLoaded = false;

function isLikelyMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
}

function isValidDescriptor(desc: Float32Array): boolean {
  let sumSq = 0;
  for (let i = 0; i < desc.length; i += 1) {
    const v = desc[i];
    if (!Number.isFinite(v)) return false;
    sumSq += v * v;
  }
  const norm = Math.sqrt(sumSq);
  // Standard face-api descriptors are ~unit length or slightly below/above
  return norm > 0.25 && norm < 3.0;
}

interface TfRuntime {
  env?: () => { set: (key: string, value: boolean | number | string) => void };
  setBackend?: (name: string) => Promise<boolean>;
  getBackend?: () => string | undefined;
  ready?: () => Promise<void>;
}

function getTfRuntime(faceapi: FaceApiModule): TfRuntime {
  return faceapi.tf as unknown as TfRuntime;
}

async function configureSafeBackend(faceapi: FaceApiModule, forceCpu = false): Promise<void> {
  const tf = getTfRuntime(faceapi);
  try {
    // Prevent lossy fp16 textures & packed shader bugs on mobile/integrated GPUs
    const env = tf.env?.();
    if (env) {
      env.set('WEBGL_FORCE_F16_TEXTURES', false);
      env.set('WEBGL_PACK', false);
      env.set('WEBGL_CPU_FORWARD', true);
    }
  } catch {
    // Ignore env flag errors on non-WebGL backends
  }

  // On mobile phones, deterministic Float32 CPU math guarantees identical embeddings
  // to laptop Chrome & the GitHub Actions indexer (avoids silent Adreno/Mali fp16 drift).
  if ((forceCpu || isLikelyMobileDevice()) && typeof tf.setBackend === 'function') {
    try {
      await tf.setBackend('cpu');
    } catch {
      // Keep default backend if cpu cannot be set
    }
  }

  if (typeof tf.ready === 'function') {
    await tf.ready();
  }
}

export async function loadFaceModels(
  onProgress?: (fraction: number) => void
): Promise<FaceApiModule> {
  if (!faceApiPromise) {
    faceApiPromise = import('@vladmandic/face-api');
  }

  if (modelsLoaded) {
    onProgress?.(1);
    return faceApiPromise;
  }

  if (!modelsLoadPromise) {
    modelsLoadPromise = (async () => {
      const faceapi = await faceApiPromise!;
      onProgress?.(0.1);
      await configureSafeBackend(faceapi);

      const baseUrl = getModelsBaseUrl();
      onProgress?.(0.2);

      await faceapi.nets.ssdMobilenetv1.loadFromUri(baseUrl);
      onProgress?.(0.5);

      await faceapi.nets.faceLandmark68Net.loadFromUri(baseUrl);
      onProgress?.(0.75);

      await faceapi.nets.faceRecognitionNet.loadFromUri(baseUrl);
      onProgress?.(1);

      modelsLoaded = true;
      return faceapi;
    })().catch((err) => {
      modelsLoadPromise = null;
      throw err;
    });
  }

  return modelsLoadPromise;
}

/**
 * Loads an image respecting EXIF orientation (critical for mobile camera/gallery photos)
 * and downscales onto an offscreen canvas so detection stays fast & accurate.
 */
async function loadResizedCanvas(file: File, maxDimension = 720): Promise<HTMLCanvasElement> {
  // Prefer createImageBitmap with EXIF orientation honored across iOS & Android
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file, {
        imageOrientation: 'from-image',
      });
      const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
      const targetW = Math.max(1, Math.round(bitmap.width * scale));
      const targetH = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(bitmap, 0, 0, targetW, targetH);
        bitmap.close();
        return canvas;
      }
      bitmap.close();
    } catch {
      // Fall back to HTMLImageElement below
    }
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const { naturalWidth: w, naturalHeight: h } = img;
        const scale = Math.min(1, maxDimension / Math.max(w, h));
        const targetW = Math.max(1, Math.round(w * scale));
        const targetH = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Canvas context unavailable.');
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        URL.revokeObjectURL(objectUrl);
        resolve(canvas);
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not read the selected image.'));
    };
    img.src = objectUrl;
  });
}

async function runDetectionPass(faceapi: FaceApiModule, canvas: HTMLCanvasElement) {
  const options = new faceapi.SsdMobilenetv1Options({
    minConfidence: 0.38,
    maxResults: 8,
  });
  return faceapi
    .detectAllFaces(canvas, options)
    .withFaceLandmarks()
    .withFaceDescriptors();
}

export async function detectSelfieFaces(
  file: File
): Promise<{ faces: DetectedSelfieFace[]; previewDataUrl: string }> {
  const faceapi = await loadFaceModels();
  const maxDim = isLikelyMobileDevice() ? 640 : 960;
  const canvas = await loadResizedCanvas(file, maxDim);

  let detections = await runDetectionPass(faceapi, canvas);

  // If WebGL produced an empty or invalid/corrupted descriptor (NaN / bad norm),
  // automatically retry once on deterministic Float32 CPU backend.
  const hasCorrupt = detections.some((d) => !isValidDescriptor(d.descriptor));
  const currentBackend = getTfRuntime(faceapi).getBackend?.();
  if ((detections.length === 0 || hasCorrupt) && currentBackend !== 'cpu') {
    await configureSafeBackend(faceapi, true);
    detections = await runDetectionPass(faceapi, canvas);
  }

  const imgW = canvas.width;
  const imgH = canvas.height;

  const faces: DetectedSelfieFace[] = detections
    .filter((det) => isValidDescriptor(det.descriptor))
    .map((det, idx) => ({
      index: idx,
      box: {
        x: Math.max(0, det.detection.box.x / imgW),
        y: Math.max(0, det.detection.box.y / imgH),
        width: Math.min(1, det.detection.box.width / imgW),
        height: Math.min(1, det.detection.box.height / imgH),
      },
      descriptor: det.descriptor,
    }))
    // Prioritize larger foreground faces first
    .sort((a, b) => b.box.width * b.box.height - a.box.width * a.box.height)
    .map((item, idx) => ({ ...item, index: idx }));

  const previewDataUrl = canvas.toDataURL('image/jpeg', 0.85);
  return { faces, previewDataUrl };
}

function classifyTier(distance: number): MatchTier {
  if (distance <= 0.48) return 'strong';
  if (distance <= 0.58) return 'good';
  return 'possible';
}

/**
 * Matches a single selfie face descriptor against a decoded day index in <50ms.
 * Deduplicates by photo keeping each photo's best (lowest) Euclidean distance.
 */
export function matchDescriptorAgainstDay(
  descriptor: Float32Array,
  dayIndex: DecodedDayFaceIndex,
  sensitivity: MatchSensitivity
): PhotoMatchResult[] {
  const threshold = SENSITIVITY_THRESHOLDS[sensitivity];
  const thresholdSq = threshold * threshold;
  const dim = dayIndex.descriptorLength;
  const { embeddings, faceCount, facePhotoIdx, photos } = dayIndex;

  const bestDistanceByPhoto = new Map<number, number>();

  for (let f = 0; f < faceCount; f += 1) {
    const offset = f * dim;
    let sumSq = 0;
    for (let d = 0; d < dim; d += 1) {
      const diff = descriptor[d] - embeddings[offset + d];
      sumSq += diff * diff;
      if (sumSq > thresholdSq) break;
    }
    if (sumSq <= thresholdSq) {
      const dist = Math.sqrt(sumSq);
      const pIdx = facePhotoIdx[f];
      const prev = bestDistanceByPhoto.get(pIdx);
      if (prev === undefined || dist < prev) {
        bestDistanceByPhoto.set(pIdx, dist);
      }
    }
  }

  const results: PhotoMatchResult[] = [];
  bestDistanceByPhoto.forEach((distance, pIdx) => {
    const photo = photos[pIdx];
    if (!photo) return;
    results.push({
      photoId: photo.id,
      photoName: photo.name,
      distance,
      tier: classifyTier(distance),
    });
  });

  results.sort((a, b) => a.distance - b.distance);
  return results;
}
