export type FaceEmbeddingModel = 'face-api' | 'arcface-buffalo-sc';

export interface FaceIndexManifestDay {
  dayNumber: number;
  labelHi: string;
  labelEn: string;
  dateLabel: string;
  photoCount: number;
  faceCount: number;
  indexUrl: string;
  model?: FaceEmbeddingModel;
  driveFolderUrl?: string;
  driveFolderUrls?: string[];
  updatedAt: string;
}

export interface FaceIndexManifest {
  version: number;
  updatedAt: string | null;
  days: FaceIndexManifestDay[];
}

export interface CompactFaceIndexFile {
  version: number;
  dayNumber: number;
  model?: FaceEmbeddingModel;
  descriptorLength: number;
  /** Uniform scale used to quantize Float32 descriptors into Int8 */
  scale: number;
  /** Parallel arrays of photo Drive IDs and optional short names */
  photos: Array<{
    id: string;
    name?: string;
  }>;
  /** Photo index for every detected face (length === faceCount) */
  facePhotoIdx: number[];
  /** Base64-encoded Int8 bytes (length === faceCount * descriptorLength) */
  embeddingsB64: string;
}

export interface DecodedDayFaceIndex {
  dayNumber: number;
  model: FaceEmbeddingModel;
  descriptorLength: number;
  photos: Array<{
    id: string;
    name?: string;
  }>;
  facePhotoIdx: Uint32Array;
  faceCount: number;
  /** Contiguous Float32Array of length faceCount * descriptorLength */
  embeddings: Float32Array;
}

export function getManifestDayModel(day: FaceIndexManifestDay | null | undefined): FaceEmbeddingModel {
  return day?.model === 'arcface-buffalo-sc' ? 'arcface-buffalo-sc' : 'face-api';
}

const MANIFEST_URL = '/face-index/manifest.json';
const dayIndexCache = new Map<number, DecodedDayFaceIndex>();
const inFlightDayPromises = new Map<number, Promise<DecodedDayFaceIndex>>();

export function getCachedDayFaceIndex(dayNumber: number): DecodedDayFaceIndex | null {
  return dayIndexCache.get(dayNumber) ?? null;
}

export function getDriveThumbnailUrl(fileId: string, width = 640): string {
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w${width}`;
}

export function getDriveViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/view`;
}

function decodeBase64ToInt8(b64: string): Int8Array {
  const binary = atob(b64);
  const bytes = new Int8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    // Convert unsigned byte 0..255 back into signed Int8 -128..127
    const val = binary.charCodeAt(i);
    bytes[i] = val > 127 ? val - 256 : val;
  }
  return bytes;
}

export async function fetchFaceManifest(): Promise<FaceIndexManifest> {
  const res = await fetch(MANIFEST_URL, { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error('Could not load indexed days manifest.');
  }
  const data = (await res.json()) as Partial<FaceIndexManifest>;
  const days = Array.isArray(data.days) ? data.days : [];
  return {
    version: typeof data.version === 'number' ? data.version : 1,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : null,
    days: [...days].sort((a, b) => a.dayNumber - b.dayNumber),
  };
}

export async function loadDayFaceIndex(
  day: FaceIndexManifestDay
): Promise<DecodedDayFaceIndex> {
  const cached = dayIndexCache.get(day.dayNumber);
  if (cached) return cached;

  const existing = inFlightDayPromises.get(day.dayNumber);
  if (existing) return existing;

  const promise = (async () => {
    const res = await fetch(day.indexUrl, { cache: 'default' });
    if (!res.ok) {
      throw new Error(`Could not load face index for Day ${day.dayNumber}.`);
    }

    const raw = (await res.json()) as CompactFaceIndexFile;
    const descriptorLength = raw.descriptorLength || 128;
    const scale = raw.scale || 1;
    const int8 = decodeBase64ToInt8(raw.embeddingsB64 || '');
    const faceCount = Math.min(
      raw.facePhotoIdx.length,
      Math.floor(int8.length / descriptorLength)
    );

    const embeddings = new Float32Array(faceCount * descriptorLength);
    for (let i = 0; i < embeddings.length; i += 1) {
      embeddings[i] = int8[i] * scale;
    }

    const decoded: DecodedDayFaceIndex = {
      dayNumber: raw.dayNumber,
      model:
        raw.model === 'arcface-buffalo-sc' || descriptorLength === 512
          ? 'arcface-buffalo-sc'
          : 'face-api',
      descriptorLength,
      photos: raw.photos,
      facePhotoIdx: Uint32Array.from(raw.facePhotoIdx.slice(0, faceCount)),
      faceCount,
      embeddings,
    };

    dayIndexCache.set(day.dayNumber, decoded);
    return decoded;
  })();

  inFlightDayPromises.set(day.dayNumber, promise);
  try {
    return await promise;
  } finally {
    inFlightDayPromises.delete(day.dayNumber);
  }
}
