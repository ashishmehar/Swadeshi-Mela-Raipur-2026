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
  return {
    urls: parts,
    ids,
  };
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
      const fields = encodeURIComponent(
        'nextPageToken,files(id,name,mimeType,thumbnailLink)'
      );
      const tokenParam = pageToken
        ? `&pageToken=${encodeURIComponent(pageToken)}`
        : '';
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
          images.push({
            id: f.id,
            name: f.name || '',
            thumbnailLink: f.thumbnailLink || '',
          });
        }
      }

      pageToken = data.nextPageToken || '';
    } while (pageToken);
  }

  images.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  return LIMIT > 0 ? images.slice(0, LIMIT) : images;
}

async function fetchImageBuffer(file) {
  // Prefer upgraded thumbnailLink (~1280px) to avoid downloading huge raw DSLR files
  const candidates = [];
  if (file.thumbnailLink) {
    const upgraded = file.thumbnailLink.replace(/=s\d+$/, '=s1280');
    candidates.push(upgraded);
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
        if (arrBuf.byteLength > 0) {
          return Buffer.from(arrBuf);
        }
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
}

function quantizeDescriptors(descriptors, descriptorLength = 128) {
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
    `Scanning Day ${DAY_NUMBER} — ${folderIds.length} Google Drive folder(s): ${folderIds.join(', ')}`
  );

  // Prefer native tfjs-node for fast scanning on Ubuntu runner
  try {
    resolveScannerPackage('@tensorflow/tfjs-node');
    console.log('Using @tensorflow/tfjs-node backend');
  } catch {
    console.log('Falling back to default JS TensorFlow backend');
  }

  const canvasPkg = resolveScannerPackage('canvas');
  const faceapi = resolveScannerPackage('@vladmandic/face-api');
  const { Canvas, Image, ImageData, createCanvas, loadImage } = canvasPkg;
  faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

  const modelsDir = path.resolve(process.cwd(), 'public/models');
  console.log(`Loading exact shared face models from ${modelsDir}`);
  await faceapi.nets.ssdMobilenetv1.loadFromDisk(modelsDir);
  await faceapi.nets.faceLandmark68Net.loadFromDisk(modelsDir);
  await faceapi.nets.faceRecognitionNet.loadFromDisk(modelsDir);

  const images = await listAllDriveImages(folderIds);
  console.log(`Found ${images.length} unique images across ${folderIds.length} folder(s).`);

  const photos = [];
  const facePhotoIdx = [];
  const descriptors = [];
  const options = new faceapi.SsdMobilenetv1Options({
    minConfidence: 0.35,
    maxResults: 60,
  });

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
      const maxDim = 1280;
      const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * ratio));
      const h = Math.max(1, Math.round(img.height * ratio));
      const c = createCanvas(w, h);
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);

      const detections = await faceapi
        .detectAllFaces(c, options)
        .withFaceLandmarks()
        .withFaceDescriptors();

      if (detections.length > 0) {
        const photoIndex = photos.length;
        photos.push({ id: file.id, name: file.name });
        for (const det of detections) {
          facePhotoIdx.push(photoIndex);
          descriptors.push(det.descriptor);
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

  const descriptorLength = 128;
  const { scale, embeddingsB64 } = quantizeDescriptors(descriptors, descriptorLength);

  const outDir = path.resolve(process.cwd(), 'public/face-index');
  await fs.mkdir(outDir, { recursive: true });

  const dayFilename = `day-${DAY_NUMBER}.json`;
  const dayOutPath = path.join(outDir, dayFilename);
  const indexPayload = {
    version: 1,
    dayNumber: DAY_NUMBER,
    descriptorLength,
    scale,
    photos,
    facePhotoIdx,
    embeddingsB64,
  };
  await fs.writeFile(dayOutPath, JSON.stringify(indexPayload), 'utf8');

  const manifestPath = path.join(outDir, 'manifest.json');
  let manifest = { version: 1, updatedAt: null, days: [] };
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
    driveFolderUrl: folderUrls[0] || DRIVE_INPUT,
    ...(folderUrls.length > 1 ? { driveFolderUrls: folderUrls } : {}),
    updatedAt: nowIso,
  };

  manifest.version = 1;
  manifest.updatedAt = nowIso;
  manifest.days = [
    ...manifest.days.filter((d) => d.dayNumber !== DAY_NUMBER),
    nextDayEntry,
  ].sort((a, b) => a.dayNumber - b.dayNumber);

  await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(
    `Done! Saved ${dayOutPath} (${photos.length} photos with faces, ${descriptors.length} faces indexed).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
