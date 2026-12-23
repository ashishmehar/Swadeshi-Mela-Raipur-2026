import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

// Allow loading scanning deps from /tmp/face-scanner in GitHub Actions without touching root package.json
function resolveScannerPackage(name) {
  const extraDir = process.env.SCANNER_NODE_MODULES;
  if (extraDir) {
    return require(path.join(extraDir, name));
  }
  return require(name);
}

const API_KEY = (process.env.GOOGLE_DRIVE_API_KEY || '').trim();
const DAY_NUMBER = Number(process.env.DAY_NUMBER || '');
const DRIVE_INPUT = (process.env.DRIVE_FOLDER_URL || '').trim();
const LABEL_HI = (process.env.LABEL_HI || '').trim();
const LABEL_EN = (process.env.LABEL_EN || '').trim();
const DATE_LABEL = (process.env.DATE_LABEL || '').trim();
const LIMIT = process.env.SCAN_LIMIT ? Number(process.env.SCAN_LIMIT) : 0;

const MODEL_ID = 'arcface-buffalo-sc';
const DESCRIPTOR_LENGTH = 512;
const SCRFD_INPUT_SIZE = 640;
const ARCFACE_INPUT_SIZE = 112;
const SCRFD_NUM_ANCHORS = 2;

const ARCFACE_TEMPLATE_112 = [
  [38.2946, 51.6963],
  [73.5318, 51.5014],
  [56.0252, 71.7366],
  [41.5493, 92.3655],
  [70.7299, 92.2041],
];

const SCRFD_STRIDE_SPECS = [
  { stride: 8, scoreKey: '443', bboxKey: '446', kpsKey: '449' },
  { stride: 16, scoreKey: '468', bboxKey: '471', kpsKey: '474' },
  { stride: 32, scoreKey: '493', bboxKey: '496', kpsKey: '499' },
];

if (!API_KEY) {
  console.error('Error: GOOGLE_DRIVE_API_KEY secret is missing.');
  process.exit(1);
}
if (!Number.isInteger(DAY_NUMBER) || DAY_NUMBER < 1) {
  console.error('Error: DAY_NUMBER must be a positive integer.');
  process.exit(1);
}
if (!DRIVE_INPUT) {
  console.error('Error: DRIVE_FOLDER_URL is required.');
  process.exit(1);
}

function extractFolderIds(input) {
  const parts = input
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const ids = [];
  const seen = new Set();
  for (const part of parts) {
    let id = '';
    const match = part.match(/\/folders\/([a-zA-Z0-9_-]+)/);
    if (match?.[1]) {
      id = match[1];
    } else {
      const idMatch = part.match(/[?&]id=([a-zA-Z0-9_-]+)/);
      if (idMatch?.[1]) {
        id = idMatch[1];
      } else if (/^[a-zA-Z0-9_-]{15,}$/.test(part)) {
        id = part;
      }
    }
    if (!id) {
      throw new Error(`Could not extract a Google Drive folder ID from: ${part}`);
    }
    if (!seen.has(id)) {
      seen.add(id);
      ids.push(id);
    }
  }
  return { urls: parts, ids };
}

function rgbaToScrfdChw(rgba, width, height) {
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

function iou(a, b) {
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

function nmsDetections(detections, iouThreshold = 0.4, maxResults = 60) {
  const sorted = [...detections].sort((a, b) => b.score - a.score);
  const keep = [];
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

function decodeScrfdOutputs(outputs, detScale, scoreThreshold = 0.35, maxResults = 60) {
  const candidates = [];
  for (const spec of SCRFD_STRIDE_SPECS) {
    const scores = outputs[spec.scoreKey];
    const bboxes = outputs[spec.bboxKey];
    const kpsAll = outputs[spec.kpsKey];
    if (!scores || !bboxes || !kpsAll) continue;

    const stride = spec.stride;
    const gridW = Math.floor(SCRFD_INPUT_SIZE / stride);
    const gridH = Math.floor(SCRFD_INPUT_SIZE / stride);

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
            const kps = [
              [(cx + kpsAll[kOff] * stride) / detScale, (cy + kpsAll[kOff + 1] * stride) / detScale],
              [(cx + kpsAll[kOff + 2] * stride) / detScale, (cy + kpsAll[kOff + 3] * stride) / detScale],
              [(cx + kpsAll[kOff + 4] * stride) / detScale, (cy + kpsAll[kOff + 5] * stride) / detScale],
              [(cx + kpsAll[kOff + 6] * stride) / detScale, (cy + kpsAll[kOff + 7] * stride) / detScale],
              [(cx + kpsAll[kOff + 8] * stride) / detScale, (cy + kpsAll[kOff + 9] * stride) / detScale],
            ];
            candidates.push({ score, bbox: [x1, y1, x2, y2], kps });
          }
          idx += 1;
        }
      }
    }
  }
  return nmsDetections(candidates, 0.4, maxResults);
}

function fitSimilarityTransform(src, dst = ARCFACE_TEMPLATE_112) {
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

  if (denom < 1e-8) return [1, 0, meanDx - meanSx, meanDy - meanSy];
  const a = numA / denom;
  const b = numB / denom;
  return [a, b, meanDx - (a * meanSx - b * meanSy), meanDy - (b * meanSx + a * meanSy)];
}

function warpAlignedFaceToChw(srcRgba, srcW, srcH, landmarks) {
  const [a, b, tx, ty] = fitSimilarityTransform(landmarks);
  const det = a * a + b * b;
  const invA = det > 1e-12 ? a / det : 1;
  const invB = det > 1e-12 ? b / det : 0;

  const size = ARCFACE_INPUT_SIZE;
  const plane = size * size;
  const out = new Float32Array(3 * plane);

  for (let dy = 0; dy < size; dy += 1) {
    const rowOff = dy * size;
    for (let dx = 0; dx < size; dx += 1) {
      const u = dx - tx;
      const v = dy - ty;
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

function l2Normalize(vec) {
  const out = new Float32Array(vec.length);
  let sumSq = 0;
  for (let i = 0; i < vec.length; i += 1) sumSq += vec[i] * vec[i];
  const norm = Math.sqrt(sumSq);
  if (norm > 1e-8) {
    for (let i = 0; i < vec.length; i += 1) out[i] = vec[i] / norm;
  }
  return out;
}

async function listAllDriveImages(rootFolderIds) {
  const images = [];
  const queue = Array.isArray(rootFolderIds) ? [...rootFolderIds] : [rootFolderIds];
  const visited = new Set();
  const seenFileIds = new Set();

  while (queue.length > 0) {
    const folderId = queue.shift();
    if (!folderId || visited.has(folderId)) continue;
    visited.add(folderId);

    let pageToken = '';
    do {
      const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
      const fields = encodeURIComponent('nextPageToken,files(id,name,mimeType,thumbnailLink)');
      const tokenParam = pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '';
      const url = `https://www.googleapis.com/drive/v3/files?q=${q}&pageSize=1000&fields=${fields}&supportsAllDrives=true&includeItemsFromAllDrives=true${tokenParam}&key=${encodeURIComponent(
        API_KEY
      )}`;

      const res = await fetch(url);
      if (!res.ok) {
        const body = await res.text();
        throw new Error(`Drive API list failed (${res.status}): ${body.slice(0, 300)}`);
      }
      const data = await res.json();
      const files = Array.isArray(data.files) ? data.files : [];

      for (const f of files) {
        if (f.mimeType === 'application/vnd.google-apps.folder') {
          queue.push(f.id);
        } else if (
          typeof f.mimeType === 'string' &&
          f.mimeType.startsWith('image/') &&
          !seenFileIds.has(f.id)
        ) {
          seenFileIds.add(f.id);
          images.push({ id: f.id, name: f.name || '', thumbnailLink: f.thumbnailLink || '' });
        }
      }

      pageToken = data.nextPageToken || '';
    } while (pageToken);
  }

  images.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  return LIMIT > 0 ? images.slice(0, LIMIT) : images;
}

async function fetchImageBuffer(file) {
  const candidates = [];
  if (file.thumbnailLink) {
    // Higher 1600px preview sharpens small crowd & stage faces
    candidates.push(file.thumbnailLink.replace(/=s\d+$/, '=s1600'));
  }
  candidates.push(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(
      file.id
    )}?alt=media&key=${encodeURIComponent(API_KEY)}`
  );

  for (const url of candidates) {
    try {
      const res = await fetch(url, { redirect: 'follow' });
      if (res.ok) {
        const arrBuf = await res.arrayBuffer();
        if (arrBuf.byteLength > 0) return Buffer.from(arrBuf);
      }
    } catch {
      // Try fallback candidate
    }
  }
  return null;
}

function quantizeDescriptors(descriptors, descriptorLength = DESCRIPTOR_LENGTH) {
  let maxAbs = 0;
  for (const desc of descriptors) {
    for (let i = 0; i < descriptorLength; i += 1) {
      const abs = Math.abs(desc[i]);
      if (abs > maxAbs) maxAbs = abs;
    }
  }
  const scale = maxAbs > 0 ? maxAbs / 127 : 1;
  const int8 = new Int8Array(descriptors.length * descriptorLength);

  descriptors.forEach((desc, faceIdx) => {
    const offset = faceIdx * descriptorLength;
    for (let i = 0; i < descriptorLength; i += 1) {
      const q = Math.round(desc[i] / scale);
      int8[offset + i] = Math.max(-127, Math.min(127, q));
    }
  });

  const embeddingsB64 = Buffer.from(
    int8.buffer,
    int8.byteOffset,
    int8.byteLength
  ).toString('base64');

  return { scale, embeddingsB64 };
}

async function main() {
  const { urls: folderUrls, ids: folderIds } = extractFolderIds(DRIVE_INPUT);
  console.log(
    `Scanning Day ${DAY_NUMBER} with InsightFace ArcFace (buffalo_sc) — ${folderIds.length} folder(s): ${folderIds.join(', ')}`
  );

  const ort = resolveScannerPackage('onnxruntime-node');
  const { createCanvas, loadImage } = resolveScannerPackage('canvas');

  const modelsDir = path.resolve(process.cwd(), 'public/models/arcface');
  const detPath = path.join(modelsDir, 'det_500m.onnx');
  const recPath = path.join(modelsDir, 'w600k_mbf.onnx');

  console.log(`Loading exact shared ONNX models from ${modelsDir}`);
  const detSession = await ort.InferenceSession.create(detPath);
  const recSession = await ort.InferenceSession.create(recPath);
  const detInputName = detSession.inputNames[0];
  const recInputName = recSession.inputNames[0];
  const recOutputName = recSession.outputNames[0];

  const images = await listAllDriveImages(folderIds);
  console.log(`Found ${images.length} unique images across ${folderIds.length} folder(s).`);

  const photos = [];
  const facePhotoIdx = [];
  const descriptors = [];

  const detCanvas = createCanvas(SCRFD_INPUT_SIZE, SCRFD_INPUT_SIZE);
  const detCtx = detCanvas.getContext('2d');

  let processed = 0;
  let failed = 0;

  for (const file of images) {
    processed += 1;
    try {
      const buf = await fetchImageBuffer(file);
      if (!buf) {
        failed += 1;
        continue;
      }

      const img = await loadImage(buf);
      const maxDim = 1600;
      const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
      const srcW = Math.max(1, Math.round(img.width * ratio));
      const srcH = Math.max(1, Math.round(img.height * ratio));
      const srcCanvas = createCanvas(srcW, srcH);
      const srcCtx = srcCanvas.getContext('2d');
      srcCtx.drawImage(img, 0, 0, srcW, srcH);
      const srcRgba = srcCtx.getImageData(0, 0, srcW, srcH).data;

      // Top-left padded 640x640 RGB CHW tensor matching InsightFace exactly
      detCtx.fillStyle = '#000000';
      detCtx.fillRect(0, 0, SCRFD_INPUT_SIZE, SCRFD_INPUT_SIZE);
      const detScale = Math.min(SCRFD_INPUT_SIZE / srcW, SCRFD_INPUT_SIZE / srcH);
      const drawW = Math.round(srcW * detScale);
      const drawH = Math.round(srcH * detScale);
      detCtx.drawImage(srcCanvas, 0, 0, drawW, drawH);

      const detRgba = detCtx.getImageData(0, 0, SCRFD_INPUT_SIZE, SCRFD_INPUT_SIZE).data;
      const detInput = rgbaToScrfdChw(detRgba, SCRFD_INPUT_SIZE, SCRFD_INPUT_SIZE);
      const detOut = await detSession.run({
        [detInputName]: new ort.Tensor('float32', detInput, [1, 3, SCRFD_INPUT_SIZE, SCRFD_INPUT_SIZE]),
      });

      const detMap = {};
      for (const name of detSession.outputNames) {
        if (detOut[name]?.data) detMap[name] = detOut[name].data;
      }

      const faces = decodeScrfdOutputs(detMap, detScale, 0.35, 60);
      if (faces.length > 0) {
        const photoIndex = photos.length;
        const added = [];
        for (const face of faces) {
          const aligned = warpAlignedFaceToChw(srcRgba, srcW, srcH, face.kps);
          const recOut = await recSession.run({
            [recInputName]: new ort.Tensor('float32', aligned, [1, 3, ARCFACE_INPUT_SIZE, ARCFACE_INPUT_SIZE]),
          });
          const vec = recOut[recOutputName]?.data;
          if (vec && vec.length === DESCRIPTOR_LENGTH) {
            added.push(l2Normalize(vec));
          }
        }
        if (added.length > 0) {
          photos.push({ id: file.id, name: file.name });
          for (const d of added) {
            facePhotoIdx.push(photoIndex);
            descriptors.push(d);
          }
        }
      }
    } catch (err) {
      failed += 1;
      console.warn(`Skipped ${file.name} (${file.id}): ${err.message}`);
    }

    if (processed % 25 === 0 || processed === images.length) {
      console.log(
        `Progress: ${processed}/${images.length} scanned · ${photos.length} photos with faces · ${descriptors.length} faces · ${failed} skipped`
      );
    }
  }

  const { scale, embeddingsB64 } = quantizeDescriptors(descriptors, DESCRIPTOR_LENGTH);

  const outDir = path.resolve(process.cwd(), 'public/face-index');
  await fs.mkdir(outDir, { recursive: true });

  const dayFilename = `day-${DAY_NUMBER}.json`;
  const dayOutPath = path.join(outDir, dayFilename);
  const indexPayload = {
    version: 2,
    model: MODEL_ID,
    dayNumber: DAY_NUMBER,
    descriptorLength: DESCRIPTOR_LENGTH,
    scale,
    photos,
    facePhotoIdx,
    embeddingsB64,
  };
  await fs.writeFile(dayOutPath, JSON.stringify(indexPayload), 'utf8');

  const manifestPath = path.join(outDir, 'manifest.json');
  let manifest = { version: 2, updatedAt: null, days: [] };
  try {
    const existing = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
    if (existing && Array.isArray(existing.days)) {
      manifest = existing;
    }
  } catch {
    // Initialize fresh manifest
  }

  const nowIso = new Date().toISOString();
  const nextDayEntry = {
    dayNumber: DAY_NUMBER,
    labelHi: LABEL_HI || `दिन ${DAY_NUMBER}`,
    labelEn: LABEL_EN || `Day ${DAY_NUMBER}`,
    dateLabel: DATE_LABEL || '',
    photoCount: images.length,
    faceCount: descriptors.length,
    indexUrl: `/face-index/${dayFilename}`,
    model: MODEL_ID,
    driveFolderUrl: folderUrls[0] || DRIVE_INPUT,
    ...(folderUrls.length > 1 ? { driveFolderUrls: folderUrls } : {}),
    updatedAt: nowIso,
  };

  manifest.version = 2;
  manifest.updatedAt = nowIso;
  manifest.days = [
    ...manifest.days.filter((d) => d.dayNumber !== DAY_NUMBER),
    nextDayEntry,
  ].sort((a, b) => a.dayNumber - b.dayNumber);

  await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(
    `Done! Saved ${dayOutPath} (${photos.length} photos with faces, ${descriptors.length} 512-D ArcFace embeddings).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
