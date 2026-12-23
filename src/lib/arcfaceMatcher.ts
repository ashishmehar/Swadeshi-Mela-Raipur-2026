import {
  decodeScrfdOutputs,
  fuseNormalizedEmbeddings,
  l2Normalize,
  rgbaToScrfdChw,
  SCRFD_INPUT_SIZE,
  warpAlignedFaceToChw,
} from './arcfaceCore';
import type { DetectedSelfieFace } from './faceMatcher';

const MODEL_CACHE_NAME = 'swadeshi-arcface-models-v1';
const DET_MODEL_URL = '/models/arcface/det_500m.onnx';
const REC_MODEL_URL = '/models/arcface/w600k_mbf.onnx';
const ORT_WASM_PATHS = '/ort/';

type OrtModule = typeof import('onnxruntime-web/wasm');
type OrtSession = import('onnxruntime-web/wasm').InferenceSession;

let ortPromise: Promise<OrtModule> | null = null;
let sessionsLoadPromise: Promise<{ det: OrtSession; rec: OrtSession; ort: OrtModule }> | null = null;
let loadedSessions: { det: OrtSession; rec: OrtSession; ort: OrtModule } | null = null;
let idlePreloadScheduled = false;

interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
}

function shouldSkipIdlePreload(): boolean {
  if (typeof navigator === 'undefined') return true;
  const conn = (navigator as Navigator & { connection?: NetworkInfoLike }).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  const type = (conn.effectiveType || '').toLowerCase();
  return type === 'slow-2g' || type === '2g';
}

async function fetchModelBufferCached(url: string): Promise<ArrayBuffer> {
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(MODEL_CACHE_NAME);
      const hit = await cache.match(url);
      if (hit && hit.ok) {
        return await hit.arrayBuffer();
      }
      const res = await fetch(url, { cache: 'default' });
      if (!res.ok) {
        throw new Error(`Failed to fetch ${url} (${res.status})`);
      }
      await cache.put(url, res.clone());
      return await res.arrayBuffer();
    } catch {
      // Fall back to direct fetch if Cache API is blocked (e.g. private iframe)
    }
  }

  const res = await fetch(url, { cache: 'default' });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url} (${res.status})`);
  }
  return await res.arrayBuffer();
}

export async function loadArcFaceModels(
  onProgress?: (fraction: number) => void
): Promise<{ det: OrtSession; rec: OrtSession; ort: OrtModule }> {
  if (loadedSessions) {
    onProgress?.(1);
    return loadedSessions;
  }

  if (!sessionsLoadPromise) {
    sessionsLoadPromise = (async () => {
      onProgress?.(0.08);
      if (!ortPromise) {
        ortPromise = import('onnxruntime-web/wasm');
      }
      const ort = await ortPromise;
      ort.env.wasm.wasmPaths = ORT_WASM_PATHS;
      ort.env.wasm.simd = true;
      // Single-threaded WASM avoids requiring COOP/COEP headers so Drive thumbnails keep loading
      ort.env.wasm.numThreads = 1;
      onProgress?.(0.18);

      const [detBuf, recBuf] = await Promise.all([
        fetchModelBufferCached(DET_MODEL_URL).then((buf) => {
          onProgress?.(0.45);
          return buf;
        }),
        fetchModelBufferCached(REC_MODEL_URL).then((buf) => {
          onProgress?.(0.75);
          return buf;
        }),
      ]);

      const [det, rec] = await Promise.all([
        ort.InferenceSession.create(detBuf, { executionProviders: ['wasm'] }),
        ort.InferenceSession.create(recBuf, { executionProviders: ['wasm'] }),
      ]);

      onProgress?.(1);
      loadedSessions = { det, rec, ort };
      return loadedSessions;
    })().catch((err) => {
      sessionsLoadPromise = null;
      throw err;
    });
  }

  return sessionsLoadPromise;
}

/**
 * Quietly warms the persistent Cache API with ArcFace model files during browser idle time
 * (skips users on Data Saver / 2G). Never blocks first paint.
 */
export function scheduleArcFaceIdlePreload(): void {
  if (idlePreloadScheduled || loadedSessions || shouldSkipIdlePreload()) return;
  idlePreloadScheduled = true;

  const start = () => {
    void Promise.all([
      fetchModelBufferCached(DET_MODEL_URL),
      fetchModelBufferCached(REC_MODEL_URL),
    ]).catch(() => {
      idlePreloadScheduled = false;
    });
  };

  if (typeof window === 'undefined') return;
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(start, { timeout: 4000 });
  } else {
    window.setTimeout(start, 2500);
  }
}

async function loadExifAwareCanvas(file: File, maxDimension = 960): Promise<HTMLCanvasElement> {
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
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (ctx) {
        ctx.drawImage(bitmap, 0, 0, targetW, targetH);
        bitmap.close();
        return canvas;
      }
      bitmap.close();
    } catch {
      // Fallback below
    }
  }

  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, maxDimension / Math.max(img.naturalWidth, img.naturalHeight));
        const targetW = Math.max(1, Math.round(img.naturalWidth * scale));
        const targetH = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) throw new Error('Canvas context unavailable.');
        ctx.drawImage(img, 0, 0, targetW, targetH);
        URL.revokeObjectURL(url);
        resolve(canvas);
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read the selected image.'));
    };
    img.src = url;
  });
}

export async function detectSelfieFacesArcFace(
  file: File
): Promise<{ faces: DetectedSelfieFace[]; previewDataUrl: string }> {
  const { det, rec, ort } = await loadArcFaceModels();
  const srcCanvas = await loadExifAwareCanvas(file, 960);
  const srcW = srcCanvas.width;
  const srcH = srcCanvas.height;
  const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
  if (!srcCtx) {
    throw new Error('Canvas context unavailable.');
  }
  const srcRgba = srcCtx.getImageData(0, 0, srcW, srcH).data;

  // Aspect-ratio-preserving resize placed at top-left on 640x640 black canvas (InsightFace standard)
  const detCanvas = document.createElement('canvas');
  detCanvas.width = SCRFD_INPUT_SIZE;
  detCanvas.height = SCRFD_INPUT_SIZE;
  const detCtx = detCanvas.getContext('2d', { willReadFrequently: true });
  if (!detCtx) {
    throw new Error('Canvas context unavailable.');
  }
  detCtx.fillStyle = '#000000';
  detCtx.fillRect(0, 0, SCRFD_INPUT_SIZE, SCRFD_INPUT_SIZE);
  const detScale = Math.min(SCRFD_INPUT_SIZE / srcW, SCRFD_INPUT_SIZE / srcH);
  const drawW = Math.round(srcW * detScale);
  const drawH = Math.round(srcH * detScale);
  detCtx.drawImage(srcCanvas, 0, 0, drawW, drawH);

  const detRgba = detCtx.getImageData(0, 0, SCRFD_INPUT_SIZE, SCRFD_INPUT_SIZE).data;
  const detInput = rgbaToScrfdChw(detRgba, SCRFD_INPUT_SIZE, SCRFD_INPUT_SIZE);
  const detTensor = new ort.Tensor('float32', detInput, [1, 3, SCRFD_INPUT_SIZE, SCRFD_INPUT_SIZE]);
  const detFeeds: Record<string, import('onnxruntime-web/wasm').Tensor> = {
    [det.inputNames[0]]: detTensor,
  };
  const rawDetOutputs = await det.run(detFeeds);
  const detOutputMap: Record<string, Float32Array> = {};
  for (const name of det.outputNames) {
    const tensor = rawDetOutputs[name];
    if (tensor && tensor.data instanceof Float32Array) {
      detOutputMap[name] = tensor.data;
    }
  }

  const detected = decodeScrfdOutputs(detOutputMap, detScale, SCRFD_INPUT_SIZE, 0.35, 0.4, 8);
  const recInputName = rec.inputNames[0];
  const recOutputName = rec.outputNames[0];

  const faces: DetectedSelfieFace[] = [];
  for (const item of detected) {
    // Test-time horizontal flip fusion boosts recall on asymmetric stage lighting & side angles
    const aligned = warpAlignedFaceToChw(srcRgba, srcW, srcH, item.kps, false);
    const alignedFlip = warpAlignedFaceToChw(srcRgba, srcW, srcH, item.kps, true);

    const outA = await rec.run({
      [recInputName]: new ort.Tensor('float32', aligned, [1, 3, 112, 112]),
    });
    const outB = await rec.run({
      [recInputName]: new ort.Tensor('float32', alignedFlip, [1, 3, 112, 112]),
    });

    const vecA = outA[recOutputName]?.data;
    const vecB = outB[recOutputName]?.data;
    if (!(vecA instanceof Float32Array) || !(vecB instanceof Float32Array)) continue;

    const fused = fuseNormalizedEmbeddings(l2Normalize(vecA), l2Normalize(vecB));
    const [x1, y1, x2, y2] = item.bbox;
    faces.push({
      index: faces.length,
      box: {
        x: Math.max(0, x1 / srcW),
        y: Math.max(0, y1 / srcH),
        width: Math.min(1, Math.max(0, x2 - x1) / srcW),
        height: Math.min(1, Math.max(0, y2 - y1) / srcH),
      },
      descriptor: fused,
    });
  }

  // Prioritize larger foreground faces first
  faces.sort((a, b) => b.box.width * b.box.height - a.box.width * a.box.height);
  const ordered = faces.map((f, idx) => ({ ...f, index: idx }));
  const previewDataUrl = srcCanvas.toDataURL('image/jpeg', 0.85);
  return { faces: ordered, previewDataUrl };
}
