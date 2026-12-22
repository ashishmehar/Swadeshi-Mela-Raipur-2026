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

export const SENSITIVITY_THRESHOLDS: Record<MatchSensitivity, number> = {
  strict: 0.48,
  balanced: 0.56,
  relaxed: 0.64,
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
let modelsLoaded = false;

export async function loadFaceModels(
  onProgress?: (fraction: number) => void
): Promise<FaceApiModule> {
  if (!faceApiPromise) {
    faceApiPromise = import('@vladmandic/face-api');
  }
  const faceapi = await faceApiPromise;

  if (modelsLoaded) {
    onProgress?.(1);
    return faceapi;
  }

  const baseUrl = getModelsBaseUrl();
  onProgress?.(0.15);

  await faceapi.nets.ssdMobilenetv1.loadFromUri(baseUrl);
  onProgress?.(0.5);

  await faceapi.nets.faceLandmark68Net.loadFromUri(baseUrl);
  onProgress?.(0.72);

  await faceapi.nets.faceRecognitionNet.loadFromUri(baseUrl);
  onProgress?.(1);

  modelsLoaded = true;
  return faceapi;
}

/**
 * Downscales large mobile camera images onto an offscreen canvas so face
 * detection stays fast and avoids mobile browser memory spikes.
 */
function loadResizedCanvas(file: File, maxDimension = 960): Promise<HTMLCanvasElement> {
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

export async function detectSelfieFaces(
  file: File
): Promise<{ faces: DetectedSelfieFace[]; previewDataUrl: string }> {
  const faceapi = await loadFaceModels();
  const canvas = await loadResizedCanvas(file, 960);
  const options = new faceapi.SsdMobilenetv1Options({
    minConfidence: 0.45,
    maxResults: 8,
  });

  const detections = await faceapi
    .detectAllFaces(canvas, options)
    .withFaceLandmarks()
    .withFaceDescriptors();

  const imgW = canvas.width;
  const imgH = canvas.height;

  const faces: DetectedSelfieFace[] = detections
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
  if (distance <= 0.46) return 'strong';
  if (distance <= 0.56) return 'good';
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
  const dim = dayIndex.descriptorLength;
  const { embeddings, faceCount, facePhotoIdx, photos } = dayIndex;

  const bestDistanceByPhoto = new Map<number, number>();

  for (let f = 0; f < faceCount; f += 1) {
    const offset = f * dim;
    let sumSq = 0;
    for (let d = 0; d < dim; d += 1) {
      const diff = descriptor[d] - embeddings[offset + d];
      sumSq += diff * diff;
      // Early exit once partial squared distance exceeds threshold squared
      if (sumSq > threshold * threshold) break;
    }
    if (sumSq <= threshold * threshold) {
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
