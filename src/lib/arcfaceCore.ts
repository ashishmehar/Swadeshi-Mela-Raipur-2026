import type { DecodedDayFaceIndex } from './faceIndex';
import type { MatchSensitivity, MatchTier, PhotoMatchResult } from './faceMatcher';

/**
 * Calibrated cosine similarity thresholds for InsightFace w600k_mbf (512-D L2-normalized).
 * Higher is more similar (range: -1..1). Unrelated faces typically score < 0.18.
 */
export const ARCFACE_SIMILARITY_THRESHOLDS: Record<MatchSensitivity, number> = {
  strict: 0.44,
  balanced: 0.35,
  relaxed: 0.28,
};

export interface ScrfdFaceDetection {
  score: number;
  bbox: [number, number, number, number]; // x1, y1, x2, y2 in original image coords
  kps: Array<[number, number]>; // 5 points: left_eye, right_eye, nose, mouth_l, mouth_r
}

/** Official InsightFace 112x112 canonical 5-point alignment template */
export const ARCFACE_TEMPLATE_112: ReadonlyArray<readonly [number, number]> = [
  [38.2946, 51.6963],
  [73.5318, 51.5014],
  [56.0252, 71.7366],
  [41.5493, 92.3655],
  [70.7299, 92.2041],
];

/** Exact output tensor names verified against buffalo_sc/det_500m.onnx */
export const SCRFD_STRIDE_SPECS = [
  { stride: 8, scoreKey: '443', bboxKey: '446', kpsKey: '449' },
  { stride: 16, scoreKey: '468', bboxKey: '471', kpsKey: '474' },
  { stride: 32, scoreKey: '493', bboxKey: '496', kpsKey: '499' },
] as const;

export const SCRFD_NUM_ANCHORS = 2;
export const SCRFD_INPUT_SIZE = 640;
export const ARCFACE_INPUT_SIZE = 112;

/** Convert RGBA pixel buffer (width x height) to NCHW Float32 RGB normalized (x - 127.5) / 128.0 */
export function rgbaToScrfdChw(
  rgba: Uint8ClampedArray,
  width: number,
  height: number
): Float32Array {
  const planeSize = width * height;
  const out = new Float32Array(3 * planeSize);
  for (let i = 0; i < planeSize; i += 1) {
    const p = i * 4;
    out[i] = (rgba[p] - 127.5) / 128.0;
    out[planeSize + i] = (rgba[p + 1] - 127.5) / 128.0;
    out[2 * planeSize + i] = (rgba[p + 2] - 127.5) / 128.0;
  }
  return out;
}

function iou(a: [number, number, number, number], b: [number, number, number, number]): number {
  const xx1 = Math.max(a[0], b[0]);
  const yy1 = Math.max(a[1], b[1]);
  const xx2 = Math.min(a[2], b[2]);
  const yy2 = Math.min(a[3], b[3]);
  const w = Math.max(0, xx2 - xx1);
  const h = Math.max(0, yy2 - yy1);
  const inter = w * h;
  if (inter <= 0) return 0;
  const areaA = Math.max(0, a[2] - a[0]) * Math.max(0, a[3] - a[1]);
  const areaB = Math.max(0, b[2] - b[0]) * Math.max(0, b[3] - b[1]);
  const union = areaA + areaB - inter;
  return union > 0 ? inter / union : 0;
}

export function nmsDetections(
  detections: ScrfdFaceDetection[],
  iouThreshold = 0.4,
  maxResults = 60
): ScrfdFaceDetection[] {
  const sorted = [...detections].sort((a, b) => b.score - a.score);
  const keep: ScrfdFaceDetection[] = [];
  for (const det of sorted) {
    let suppressed = false;
    for (const kept of keep) {
      if (iou(det.bbox, kept.bbox) > iouThreshold) {
        suppressed = true;
        break;
      }
    }
    if (!suppressed) {
      keep.push(det);
      if (keep.length >= maxResults) break;
    }
  }
  return keep;
}

export function decodeScrfdOutputs(
  outputs: Record<string, Float32Array>,
  detScale: number,
  inputSize = SCRFD_INPUT_SIZE,
  scoreThreshold = 0.35,
  iouThreshold = 0.4,
  maxResults = 60
): ScrfdFaceDetection[] {
  const candidates: ScrfdFaceDetection[] = [];

  for (const spec of SCRFD_STRIDE_SPECS) {
    const scores = outputs[spec.scoreKey];
    const bboxes = outputs[spec.bboxKey];
    const kpsAll = outputs[spec.kpsKey];
    if (!scores || !bboxes || !kpsAll) continue;

    const stride = spec.stride;
    const gridW = Math.floor(inputSize / stride);
    const gridH = Math.floor(inputSize / stride);

    let idx = 0;
    for (let row = 0; row < gridH; row += 1) {
      const cy = row * stride;
      for (let col = 0; col < gridW; col += 1) {
        const cx = col * stride;
        for (let a = 0; a < SCRFD_NUM_ANCHORS; a += 1) {
          const score = scores[idx];
          if (score >= scoreThreshold) {
            const bOff = idx * 4;
            const x1 = (cx - bboxes[bOff] * stride) / detScale;
            const y1 = (cy - bboxes[bOff + 1] * stride) / detScale;
            const x2 = (cx + bboxes[bOff + 2] * stride) / detScale;
            const y2 = (cy + bboxes[bOff + 3] * stride) / detScale;

            const kOff = idx * 10;
            const kps: Array<[number, number]> = [
              [(cx + kpsAll[kOff] * stride) / detScale, (cy + kpsAll[kOff + 1] * stride) / detScale],
              [(cx + kpsAll[kOff + 2] * stride) / detScale, (cy + kpsAll[kOff + 3] * stride) / detScale],
              [(cx + kpsAll[kOff + 4] * stride) / detScale, (cy + kpsAll[kOff + 5] * stride) / detScale],
              [(cx + kpsAll[kOff + 6] * stride) / detScale, (cy + kpsAll[kOff + 7] * stride) / detScale],
              [(cx + kpsAll[kOff + 8] * stride) / detScale, (cy + kpsAll[kOff + 9] * stride) / detScale],
            ];

            candidates.push({
              score,
              bbox: [x1, y1, x2, y2],
              kps,
            });
          }
          idx += 1;
        }
      }
    }
  }

  return nmsDetections(candidates, iouThreshold, maxResults);
}

/**
 * Closed-form 2D similarity transform (Umeyama 4-DoF: scale + rotation + translation)
 * mapping src 5-point landmarks -> dst 112x112 canonical ArcFace template.
 * Returns [a, b, tx, ty] such that:
 *   dx = a * sx - b * sy + tx
 *   dy = b * sx + a * sy + ty
 */
export function fitSimilarityTransform(
  src: ReadonlyArray<readonly [number, number]>,
  dst: ReadonlyArray<readonly [number, number]> = ARCFACE_TEMPLATE_112
): [number, number, number, number] {
  const n = src.length;
  let meanSx = 0;
  let meanSy = 0;
  let meanDx = 0;
  let meanDy = 0;

  for (let i = 0; i < n; i += 1) {
    meanSx += src[i][0];
    meanSy += src[i][1];
    meanDx += dst[i][0];
    meanDy += dst[i][1];
  }
  meanSx /= n;
  meanSy /= n;
  meanDx /= n;
  meanDy /= n;

  let denom = 0;
  let numA = 0;
  let numB = 0;

  for (let i = 0; i < n; i += 1) {
    const sx = src[i][0] - meanSx;
    const sy = src[i][1] - meanSy;
    const dx = dst[i][0] - meanDx;
    const dy = dst[i][1] - meanDy;
    denom += sx * sx + sy * sy;
    numA += sx * dx + sy * dy;
    numB += sx * dy - sy * dx;
  }

  if (denom < 1e-8) {
    return [1, 0, meanDx - meanSx, meanDy - meanSy];
  }

  const a = numA / denom;
  const b = numB / denom;
  const tx = meanDx - (a * meanSx - b * meanSy);
  const ty = meanDy - (b * meanSx + a * meanSy);
  return [a, b, tx, ty];
}

/**
 * Bilinearly warp a 5-point-aligned 112x112 RGB patch directly into NCHW Float32 tensor
 * normalized with (pixel - 127.5) / 127.5. Optionally mirrors horizontally for flip-TTA.
 */
export function warpAlignedFaceToChw(
  srcRgba: Uint8ClampedArray,
  srcW: number,
  srcH: number,
  landmarks: ReadonlyArray<readonly [number, number]>,
  mirror = false
): Float32Array {
  const [a, b, tx, ty] = fitSimilarityTransform(landmarks, ARCFACE_TEMPLATE_112);
  const det = a * a + b * b;
  const invA = det > 1e-12 ? a / det : 1;
  const invB = det > 1e-12 ? b / det : 0;

  const size = ARCFACE_INPUT_SIZE;
  const plane = size * size;
  const out = new Float32Array(3 * plane);

  for (let dy = 0; dy < size; dy += 1) {
    const rowOff = dy * size;
    for (let dx = 0; dx < size; dx += 1) {
      const sampleDx = mirror ? size - 1 - dx : dx;
      const u = sampleDx - tx;
      const v = dy - ty;
      // Inverse of [a -b; b a]: (1/det) * [a b; -b a]
      const sx = invA * u + invB * v;
      const sy = -invB * u + invA * v;

      let r = 0;
      let g = 0;
      let bl = 0;

      if (sx >= 0 && sy >= 0 && sx <= srcW - 1 && sy <= srcH - 1) {
        const x0 = Math.floor(sx);
        const y0 = Math.floor(sy);
        const x1 = Math.min(srcW - 1, x0 + 1);
        const y1 = Math.min(srcH - 1, y0 + 1);
        const fx = sx - x0;
        const fy = sy - y0;

        const w00 = (1 - fx) * (1 - fy);
        const w10 = fx * (1 - fy);
        const w01 = (1 - fx) * fy;
        const w11 = fx * fy;

        const p00 = (y0 * srcW + x0) * 4;
        const p10 = (y0 * srcW + x1) * 4;
        const p01 = (y1 * srcW + x0) * 4;
        const p11 = (y1 * srcW + x1) * 4;

        r = srcRgba[p00] * w00 + srcRgba[p10] * w10 + srcRgba[p01] * w01 + srcRgba[p11] * w11;
        g = srcRgba[p00 + 1] * w00 + srcRgba[p10 + 1] * w10 + srcRgba[p01 + 1] * w01 + srcRgba[p11 + 1] * w11;
        bl = srcRgba[p00 + 2] * w00 + srcRgba[p10 + 2] * w10 + srcRgba[p01 + 2] * w01 + srcRgba[p11 + 2] * w11;
      }

      const oIdx = rowOff + dx;
      out[oIdx] = (r - 127.5) / 127.5;
      out[plane + oIdx] = (g - 127.5) / 127.5;
      out[2 * plane + oIdx] = (bl - 127.5) / 127.5;
    }
  }

  return out;
}

export function l2Normalize(vec: ArrayLike<number>): Float32Array {
  const out = new Float32Array(vec.length);
  let sumSq = 0;
  for (let i = 0; i < vec.length; i += 1) {
    sumSq += vec[i] * vec[i];
  }
  const norm = Math.sqrt(sumSq);
  if (norm > 1e-8) {
    for (let i = 0; i < vec.length; i += 1) {
      out[i] = vec[i] / norm;
    }
  }
  return out;
}

export function fuseNormalizedEmbeddings(a: Float32Array, b: Float32Array): Float32Array {
  const sum = new Float32Array(a.length);
  for (let i = 0; i < a.length; i += 1) {
    sum[i] = a[i] + b[i];
  }
  return l2Normalize(sum);
}

function classifyArcFaceTier(similarity: number): MatchTier {
  if (similarity >= 0.44) return 'strong';
  if (similarity >= 0.35) return 'good';
  return 'possible';
}

/**
 * High-speed cosine similarity matcher for L2-normalized 512-D ArcFace embeddings.
 * Deduplicates by photo keeping each photo's highest similarity score, sorted best-first.
 */
export function matchArcFaceDescriptorAgainstDay(
  descriptor: Float32Array,
  dayIndex: DecodedDayFaceIndex,
  sensitivity: MatchSensitivity
): PhotoMatchResult[] {
  const threshold = ARCFACE_SIMILARITY_THRESHOLDS[sensitivity];
  const dim = dayIndex.descriptorLength;
  const { embeddings, faceCount, facePhotoIdx, photos } = dayIndex;

  const query = l2Normalize(descriptor);
  const bestSimByPhoto = new Map<number, number>();

  for (let f = 0; f < faceCount; f += 1) {
    const offset = f * dim;
    let dot = 0;
    let normSq = 0;
    for (let d = 0; d < dim; d += 1) {
      const v = embeddings[offset + d];
      dot += query[d] * v;
      normSq += v * v;
    }
    const norm = Math.sqrt(normSq);
    if (norm < 1e-6) continue;
    const sim = dot / norm;
    if (sim >= threshold) {
      const pIdx = facePhotoIdx[f];
      const prev = bestSimByPhoto.get(pIdx);
      if (prev === undefined || sim > prev) {
        bestSimByPhoto.set(pIdx, sim);
      }
    }
  }

  const results: PhotoMatchResult[] = [];
  bestSimByPhoto.forEach((sim, pIdx) => {
    const photo = photos[pIdx];
    if (!photo) return;
    results.push({
      photoId: photo.id,
      photoName: photo.name,
      // Store cosine distance (1 - sim) so sorting ascending / UI fields remain uniform
      distance: 1 - sim,
      tier: classifyArcFaceTier(sim),
    });
  });

  results.sort((a, b) => a.distance - b.distance);
  return results;
}
