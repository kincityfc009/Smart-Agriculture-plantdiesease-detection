/**
 * On-device leaf pipeline:
 * 1. Color segmentation in HSV (plus a hole-fill so mildew and dark lesions stay on the leaf)
 * 2. Feature extraction — color histogram, lesion pattern, shape, and in Full mode GLCM + HOG
 * 3. Match against the 38 New Plant Diseases Dataset classes
 */

import {
  CLASS_COUNT,
  cropLabel,
  DISEASES,
  severityFor,
  type CropId,
  type Disease,
  type SymptomKey,
} from "@/lib/catalog";

export type Mode = "fast" | "full";

export type Raster = {
  width: number;
  height: number;
  data: Uint8ClampedArray;
};

export type Features = {
  leafRatio: number;
  lesionRatio: number;
  colors: Record<SymptomKey, number>;
  spotiness: number;
  contrast: number;
  homogeneity: number;
  edgeDensity: number;
  circularity: number;
  aspect: number;
  hueHist: number[];
  hog: number[];
  dominant: SymptomKey;
};

export type Ranked = {
  disease: Disease;
  match: number;
  confidence: number;
};

export type Analysis = {
  leafFound: boolean;
  features: Features;
  segmented: Raster;
  lesions: Raster;
  ranked: Ranked[];
  observation: string;
  severity: "Low" | "Medium" | "High" | null;
  note: string | null;
  mode: Mode;
  considered: number;
};

const BG = 0;
const GREEN = 1;
const YELLOW = 2;
const BROWN = 3;
const BLACK = 4;
const WHITE = 5;
const ORANGE = 6;
const RED = 7;
const PALE = 8;

const CLASS_KEY: Record<number, SymptomKey> = {
  [GREEN]: "green",
  [YELLOW]: "yellow",
  [BROWN]: "brown",
  [BLACK]: "black",
  [WHITE]: "white",
  [ORANGE]: "orange",
  [RED]: "red",
  [PALE]: "pale",
};

export const SYMPTOM_SWATCH: { key: SymptomKey; label: string; rgb: [number, number, number] }[] = [
  { key: "green", label: "Healthy tissue", rgb: [47, 106, 69] },
  { key: "yellow", label: "Yellowing", rgb: [206, 164, 52] },
  { key: "brown", label: "Brown lesions", rgb: [132, 84, 48] },
  { key: "black", label: "Dark spots", rgb: [48, 40, 34] },
  { key: "white", label: "White film", rgb: [230, 230, 222] },
  { key: "orange", label: "Orange pustules", rgb: [214, 114, 42] },
  { key: "red", label: "Reddish lesions", rgb: [158, 56, 50] },
  { key: "pale", label: "Pale bleach", rgb: [196, 188, 122] },
];

const SWATCH = Object.fromEntries(SYMPTOM_SWATCH.map((item) => [item.key, item.rgb])) as Record<
  SymptomKey,
  [number, number, number]
>;

const STRONG = new Set([GREEN, YELLOW, BROWN, ORANGE, RED]);

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

/** HSV class for one pixel. Strong leaf colors are green, yellow, brown, orange, and red. */
export function pixelClass(r: number, g: number, b: number): number {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const value = max / 255;
  const sat = max === 0 ? 0 : delta / max;
  let hue = 0;
  if (delta > 0) {
    if (max === r) hue = ((g - b) / delta) % 6;
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }

  if (value <= 0.15 && max <= 52) return BLACK;
  if (value >= 0.82 && sat <= 0.1 && min >= 200) return WHITE;
  if (hue >= 12 && hue <= 42 && sat >= 0.48 && value >= 0.5 && r > 160 && g > 80 && r > g + 28) {
    return ORANGE;
  }
  if ((hue <= 16 || hue >= 330) && sat >= 0.35 && value >= 0.16 && r > g + 12 && r > b) return RED;
  if (
    hue >= 6 &&
    hue <= 50 &&
    sat >= 0.22 &&
    value >= 0.08 &&
    value < 0.78 &&
    r + 6 >= g &&
    g + 18 >= b &&
    r - b > 18
  ) {
    return BROWN;
  }
  if (hue >= 36 && hue <= 78 && sat >= 0.25 && value >= 0.3 && g + 30 >= r && b + 18 < Math.min(r, g)) {
    return YELLOW;
  }
  if (hue >= 70 && hue <= 170 && sat >= 0.12 && value >= 0.1 && g > r && g > b) return GREEN;
  if (hue >= 45 && hue <= 90 && sat >= 0.12 && sat <= 0.42 && value >= 0.55 && r > b + 22 && g + 12 >= r) {
    return PALE;
  }
  return BG;
}

function dilate(mask: Uint8Array, width: number, height: number, radius: number): Uint8Array {
  const out = new Uint8Array(mask.length);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let on = 0;
      for (let dy = -radius; dy <= radius && !on; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= height) continue;
        const row = yy * width;
        for (let dx = -radius; dx <= radius; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= width) continue;
          if (mask[row + xx]) {
            on = 1;
            break;
          }
        }
      }
      out[y * width + x] = on;
    }
  }
  return out;
}

function erode(mask: Uint8Array, width: number, height: number, radius: number): Uint8Array {
  const out = new Uint8Array(mask.length);
  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      if (!mask[row + x]) continue;
      let keep = 1;
      for (let dy = -radius; dy <= radius && keep; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= height) {
          keep = 0;
          break;
        }
        const rrow = yy * width;
        for (let dx = -radius; dx <= radius; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= width || !mask[rrow + xx]) {
            keep = 0;
            break;
          }
        }
      }
      out[row + x] = keep;
    }
  }
  return out;
}

function largestComponent(mask: Uint8Array, width: number, height: number): Uint8Array {
  const seen = new Uint8Array(mask.length);
  const out = new Uint8Array(mask.length);
  const qx = new Int32Array(mask.length);
  const qy = new Int32Array(mask.length);
  let bestCount = 0;
  let bestMark = 0;
  const owner = new Uint16Array(mask.length);
  let mark = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const start = y * width + x;
      if (!mask[start] || seen[start]) continue;
      mark += 1;
      let qs = 0;
      let qe = 0;
      qx[qe] = x;
      qy[qe] = y;
      qe += 1;
      seen[start] = 1;
      let count = 0;
      while (qs < qe) {
        const cx = qx[qs];
        const cy = qy[qs];
        qs += 1;
        const id = cy * width + cx;
        owner[id] = mark;
        count += 1;
        if (cx > 0 && mask[id - 1] && !seen[id - 1]) {
          seen[id - 1] = 1;
          qx[qe] = cx - 1;
          qy[qe] = cy;
          qe += 1;
        }
        if (cx + 1 < width && mask[id + 1] && !seen[id + 1]) {
          seen[id + 1] = 1;
          qx[qe] = cx + 1;
          qy[qe] = cy;
          qe += 1;
        }
        if (cy > 0 && mask[id - width] && !seen[id - width]) {
          seen[id - width] = 1;
          qx[qe] = cx;
          qy[qe] = cy - 1;
          qe += 1;
        }
        if (cy + 1 < height && mask[id + width] && !seen[id + width]) {
          seen[id + width] = 1;
          qx[qe] = cx;
          qy[qe] = cy + 1;
          qe += 1;
        }
      }
      if (count > bestCount) {
        bestCount = count;
        bestMark = mark;
      }
    }
  }

  if (bestMark === 0) return out;
  for (let i = 0; i < owner.length; i++) if (owner[i] === bestMark) out[i] = 1;
  return out;
}

/** Pixels that can reach the image border without crossing the leaf barrier. */
function outsideReachable(barrier: Uint8Array, width: number, height: number): Uint8Array {
  const seen = new Uint8Array(barrier.length);
  const qx = new Int32Array(barrier.length);
  const qy = new Int32Array(barrier.length);
  let qe = 0;

  const push = (x: number, y: number) => {
    const id = y * width + x;
    if (seen[id] || barrier[id]) return;
    seen[id] = 1;
    qx[qe] = x;
    qy[qe] = y;
    qe += 1;
  };

  for (let x = 0; x < width; x++) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    push(0, y);
    push(width - 1, y);
  }

  let qs = 0;
  while (qs < qe) {
    const x = qx[qs];
    const y = qy[qs];
    qs += 1;
    if (x > 0) push(x - 1, y);
    if (x + 1 < width) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y + 1 < height) push(x, y + 1);
  }
  return seen;
}

type LeafMaps = {
  classes: Uint8Array;
  leaf: Uint8Array;
  leafCount: number;
};

function classifyPixels(raster: Raster): Uint8Array {
  const { width, height, data } = raster;
  const classes = new Uint8Array(width * height);
  for (let i = 0, p = 0; i < classes.length; i++, p += 4) {
    classes[i] = pixelClass(data[p], data[p + 1], data[p + 2]);
  }
  return classes;
}

function buildLeaf(raster: Raster, classes: Uint8Array, mode: Mode): LeafMaps {
  const { width, height, data } = raster;
  const strong = new Uint8Array(classes.length);
  for (let i = 0; i < classes.length; i++) if (STRONG.has(classes[i])) strong[i] = 1;

  const radius = mode === "full" ? 2 : 1;
  const closed = erode(dilate(strong, width, height, radius), width, height, radius);
  const barrier = largestComponent(closed, width, height);
  const outside = outsideReachable(barrier, width, height);

  const leaf = new Uint8Array(classes.length);
  let leafCount = 0;
  for (let i = 0; i < classes.length; i++) {
    const insideHole = !barrier[i] && !outside[i];
    if (!barrier[i] && !insideHole) continue;
    if (insideHole && (classes[i] === BG || classes[i] === PALE)) {
      const p = i * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      if (max <= 52) classes[i] = BLACK;
      else if (min >= 200) classes[i] = WHITE;
      else if (classes[i] === BG) classes[i] = PALE;
    }
    leaf[i] = 1;
    leafCount += 1;
  }

  return { classes, leaf, leafCount };
}

function componentCount(mask: Uint8Array, width: number, height: number): number {
  const seen = new Uint8Array(mask.length);
  let count = 0;
  const qx = new Int32Array(mask.length);
  const qy = new Int32Array(mask.length);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const start = y * width + x;
      if (!mask[start] || seen[start]) continue;
      count += 1;
      let qs = 0;
      let qe = 0;
      qx[qe] = x;
      qy[qe] = y;
      qe += 1;
      seen[start] = 1;
      while (qs < qe) {
        const cx = qx[qs];
        const cy = qy[qs];
        qs += 1;
        const id = cy * width + cx;
        if (cx > 0 && mask[id - 1] && !seen[id - 1]) {
          seen[id - 1] = 1;
          qx[qe] = cx - 1;
          qy[qe] = cy;
          qe += 1;
        }
        if (cx + 1 < width && mask[id + 1] && !seen[id + 1]) {
          seen[id + 1] = 1;
          qx[qe] = cx + 1;
          qy[qe] = cy;
          qe += 1;
        }
        if (cy > 0 && mask[id - width] && !seen[id - width]) {
          seen[id - width] = 1;
          qx[qe] = cx;
          qy[qe] = cy - 1;
          qe += 1;
        }
        if (cy + 1 < height && mask[id + width] && !seen[id + width]) {
          seen[id + width] = 1;
          qx[qe] = cx;
          qy[qe] = cy + 1;
          qe += 1;
        }
      }
    }
  }
  return count;
}

function textureOf(
  raster: Raster,
  leaf: Uint8Array,
): { contrast: number; homogeneity: number; edgeDensity: number; hog: number[] } {
  const { width, height, data } = raster;
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!leaf[y * width + x]) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
  const hog = [0, 0, 0, 0, 0, 0, 0, 0];
  if (maxX <= minX || maxY <= minY) {
    return { contrast: 0, homogeneity: 0, edgeDensity: 0, hog };
  }

  const size = 72;
  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const gray = new Float32Array(size * size);
  const keep = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) {
    const sy = Math.min(height - 1, minY + Math.floor(((y + 0.5) * bh) / size));
    for (let x = 0; x < size; x++) {
      const sx = Math.min(width - 1, minX + Math.floor(((x + 0.5) * bw) / size));
      const id = sy * width + sx;
      const p = id * 4;
      gray[y * size + x] = data[p] * 0.299 + data[p + 1] * 0.587 + data[p + 2] * 0.114;
      keep[y * size + x] = leaf[id];
    }
  }

  const bins = 8;
  const glcm = new Float64Array(bins * bins);
  let pairs = 0;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size - 1; x++) {
      const id = y * size + x;
      if (!keep[id] || !keep[id + 1]) continue;
      const a = Math.min(bins - 1, (gray[id] / 256) * bins) | 0;
      const b = Math.min(bins - 1, (gray[id + 1] / 256) * bins) | 0;
      glcm[a * bins + b] += 1;
      pairs += 1;
    }
  }

  let contrast = 0;
  let homogeneity = 0;
  if (pairs > 0) {
    for (let a = 0; a < bins; a++) {
      for (let b = 0; b < bins; b++) {
        const prob = glcm[a * bins + b] / pairs;
        const diff = a - b;
        contrast += diff * diff * prob;
        homogeneity += prob / (1 + diff * diff);
      }
    }
    contrast /= (bins - 1) * (bins - 1);
  }

  let magSum = 0;
  let magCount = 0;
  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      const id = y * size + x;
      if (!keep[id]) continue;
      const gx =
        -gray[id - size - 1] +
        gray[id - size + 1] -
        2 * gray[id - 1] +
        2 * gray[id + 1] -
        gray[id + size - 1] +
        gray[id + size + 1];
      const gy =
        -gray[id - size - 1] -
        2 * gray[id - size] -
        gray[id - size + 1] +
        gray[id + size - 1] +
        2 * gray[id + size] +
        gray[id + size + 1];
      const mag = Math.hypot(gx, gy);
      magSum += mag;
      magCount += 1;
      let angle = Math.atan2(gy, gx);
      if (angle < 0) angle += Math.PI;
      const bin = Math.min(7, Math.floor((angle / Math.PI) * 8));
      hog[bin] += mag;
    }
  }
  const hogSum = hog.reduce((sum, value) => sum + value, 0) || 1;
  return {
    contrast: clamp01(contrast),
    homogeneity: clamp01(homogeneity),
    edgeDensity: magCount ? clamp01(magSum / magCount / 180) : 0,
    hog: hog.map((value) => value / hogSum),
  };
}

function paintOutputs(
  raster: Raster,
  classes: Uint8Array,
  leaf: Uint8Array,
): { segmented: Raster; lesions: Raster } {
  const { width, height, data } = raster;
  const segmented = new Uint8ClampedArray(data.length);
  const lesions = new Uint8ClampedArray(data.length);
  for (let i = 0, p = 0; i < leaf.length; i++, p += 4) {
    const checker = ((i % width) >> 4) ^ ((i / width) >> 4);
    const bg = (checker & 1) === 0 ? 214 : 232;
    if (!leaf[i]) {
      segmented[p] = bg;
      segmented[p + 1] = bg;
      segmented[p + 2] = bg - 4;
      lesions[p] = bg;
      lesions[p + 1] = bg;
      lesions[p + 2] = bg - 4;
    } else {
      segmented[p] = data[p];
      segmented[p + 1] = data[p + 1];
      segmented[p + 2] = data[p + 2];
      const key = CLASS_KEY[classes[i]] ?? "pale";
      const rgb = SWATCH[key];
      lesions[p] = rgb[0];
      lesions[p + 1] = rgb[1];
      lesions[p + 2] = rgb[2];
    }
    segmented[p + 3] = 255;
    lesions[p + 3] = 255;
  }
  return {
    segmented: { width, height, data: segmented },
    lesions: { width, height, data: lesions },
  };
}

function emptyFeatures(): Features {
  return {
    leafRatio: 0,
    lesionRatio: 0,
    colors: { green: 0, yellow: 0, brown: 0, black: 0, white: 0, orange: 0, red: 0, pale: 0 },
    spotiness: 0,
    contrast: 0,
    homogeneity: 0,
    edgeDensity: 0,
    circularity: 0,
    aspect: 1,
    hueHist: new Array<number>(12).fill(0),
    hog: [],
    dominant: "green",
  };
}

const COLOR_PHRASE: Record<SymptomKey, string> = {
  green: "even green tissue",
  yellow: "yellowing",
  brown: "brown patches",
  black: "dark dead spots",
  white: "a white powdery film",
  orange: "orange pustules",
  red: "reddish lesions",
  pale: "pale stippling",
};

export function observationFor(features: Features): string {
  const pct = Math.round(features.lesionRatio * 100);
  if (pct < 6) return "The leaf surface is mostly even green, with little visible spotting.";
  const pattern =
    features.spotiness > 0.68
      ? "many small spots"
      : features.spotiness > 0.42
        ? "a mix of spots and patches"
        : "larger blotches";
  return `About ${pct}% of the leaf shows ${COLOR_PHRASE[features.dominant]}. The pattern reads as ${pattern}.`;
}

function measure(raster: Raster, maps: LeafMaps, mode: Mode): {
  features: Features;
  segmented: Raster;
  lesions: Raster;
  leafFound: boolean;
} {
  const { width, height, data } = raster;
  const { classes, leaf, leafCount } = maps;
  const painted = paintOutputs(raster, classes, leaf);
  const features = emptyFeatures();
  features.leafRatio = leafCount / (width * height);
  const leafFound = leafCount > 500 && features.leafRatio >= 0.06;
  if (!leafFound) {
    return { features, ...painted, leafFound: false };
  }

  const counts: Record<SymptomKey, number> = {
    green: 0,
    yellow: 0,
    brown: 0,
    black: 0,
    white: 0,
    orange: 0,
    red: 0,
    pale: 0,
  };
  const hueHist = new Array<number>(12).fill(0);
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  let perim = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const id = y * width + x;
      if (!leaf[id]) continue;
      const key = CLASS_KEY[classes[id]] ?? "pale";
      counts[key] += 1;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
      if (x === 0 || y === 0 || x === width - 1 || y === height - 1 || !leaf[id - 1] || !leaf[id + 1] || !leaf[id - width] || !leaf[id + width]) {
        perim += 1;
      }
      const p = id * 4;
      const r = data[p] / 255;
      const g = data[p + 1] / 255;
      const b = data[p + 2] / 255;
      const max = Math.max(r, g, b);
      const delta = max - Math.min(r, g, b);
      let hue = 0;
      if (delta > 0.001) {
        if (max === r) hue = ((g - b) / delta) % 6;
        else if (max === g) hue = (b - r) / delta + 2;
        else hue = (r - g) / delta + 4;
        hue *= 60;
        if (hue < 0) hue += 360;
      }
      hueHist[Math.min(11, Math.floor(hue / 30))] += 1;
    }
  }

  for (const key of Object.keys(counts) as SymptomKey[]) {
    features.colors[key] = counts[key] / leafCount;
  }
  const hueSum = hueHist.reduce((sum, value) => sum + value, 0) || 1;
  features.hueHist = hueHist.map((value) => value / hueSum);
  features.lesionRatio = 1 - features.colors.green;

  const lesion = new Uint8Array(leaf.length);
  for (let i = 0; i < leaf.length; i++) {
    if (leaf[i] && classes[i] !== GREEN) lesion[i] = 1;
  }

  const cell = 28;
  let partial = 0;
  let blotch = 0;
  let clean = 0;
  for (let y = 0; y < height; y += cell) {
    for (let x = 0; x < width; x += cell) {
      let leafCells = 0;
      let lesionCells = 0;
      for (let yy = y; yy < Math.min(height, y + cell); yy++) {
        for (let xx = x; xx < Math.min(width, x + cell); xx++) {
          const id = yy * width + xx;
          if (!leaf[id]) continue;
          leafCells += 1;
          if (lesion[id]) lesionCells += 1;
        }
      }
      if (leafCells < cell * 2) continue;
      const frac = lesionCells / leafCells;
      if (frac >= 0.8) blotch += 1;
      else if (frac >= 0.12) partial += 1;
      else clean += 1;
    }
  }
  const blobs = componentCount(lesion, width, height);
  const partialRatio = partial + blotch > 0 ? partial / (partial + blotch) : 0;
  const blobScore = clamp01(blobs / 14);
  features.spotiness =
    features.lesionRatio < 0.05 ? 0.18 : clamp01(partialRatio * 0.62 + blobScore * 0.38);

  const boxW = Math.max(1, maxX - minX + 1);
  const boxH = Math.max(1, maxY - minY + 1);
  features.aspect = boxW / boxH;
  features.circularity =
    perim > 0 ? clamp01((4 * Math.PI * leafCount) / (perim * perim) / 0.85) : 0;

  if (mode === "full") {
    const texture = textureOf(raster, leaf);
    features.contrast = texture.contrast;
    features.homogeneity = texture.homogeneity;
    features.edgeDensity = texture.edgeDensity;
    features.hog = texture.hog;
    features.spotiness = clamp01(features.spotiness * 0.82 + texture.contrast * 0.18);
  }

  let dominant: SymptomKey = "green";
  let best = 0;
  for (const item of SYMPTOM_SWATCH) {
    if (item.key === "green") continue;
    if (features.colors[item.key] > best) {
      best = features.colors[item.key];
      dominant = item.key;
    }
  }
  if (features.lesionRatio < 0.06 || best < 0.04) dominant = "green";
  features.dominant = dominant;

  return { features, ...painted, leafFound: true };
}

function matchScore(features: Features, entry: Disease): number {
  const keys: SymptomKey[] = ["green", "yellow", "brown", "black", "white", "orange", "red", "pale"];
  let weighted = 0;
  let weightSum = 0;
  for (const key of keys) {
    const weight = key === entry.primary ? 3 : key === "green" ? 1.5 : 1;
    weighted += weight * Math.abs(features.colors[key] - entry.profile[key]);
    weightSum += weight;
  }
  const colorSim = 1 - Math.min(1, weighted / weightSum);
  const coverage = 1 - clamp01(Math.abs(features.lesionRatio - entry.profile.coverage) / 0.5);
  const spots = 1 - Math.abs(features.spotiness - entry.profile.spots);
  let score = colorSim * 0.66 + coverage * 0.18 + spots * 0.16;

  if (entry.healthy) {
    const distinctive =
      features.colors.orange + features.colors.white + features.colors.red + features.colors.black;
    const over = clamp01((features.lesionRatio - 0.04) / 0.22);
    score *= 0.5 + 0.5 * (1 - over);
    if (distinctive > 0.035) score *= 0.62;
    score = score * 0.72 + features.colors.green * 0.28;
  } else {
    const gate = clamp01((features.lesionRatio - 0.025) / 0.07);
    score *= 0.4 + 0.6 * gate;
    const expected = entry.profile[entry.primary];
    const seen = features.colors[entry.primary];
    if (entry.primary !== "green" && expected > 0.08 && seen < expected * 0.35) score *= 0.58;
  }
  return clamp01(score);
}

function applyGuard(
  scored: { disease: Disease; match: number }[],
  features: Features,
): { disease: Disease; match: number }[] {
  const list = scored.slice();
  if (list.length === 0) return list;
  const top = list[0];
  if (top.disease.healthy && features.lesionRatio >= 0.14) {
    const alt = list.findIndex((item) => !item.disease.healthy);
    if (alt > 0 && top.match - list[alt].match < 0.12) {
      const [item] = list.splice(alt, 1);
      list.unshift(item);
    }
  } else if (!top.disease.healthy && features.lesionRatio < 0.07) {
    const alt = list.findIndex((item) => item.disease.healthy);
    if (alt > 0 && list[alt].match + 0.05 >= top.match) {
      const [item] = list.splice(alt, 1);
      list.unshift(item);
    }
  }
  return list;
}

function diagnose(
  measured: ReturnType<typeof measure>,
  crop: CropId | "auto",
  mode: Mode,
): Analysis {
  if (!measured.leafFound) {
    return {
      leafFound: false,
      features: measured.features,
      segmented: measured.segmented,
      lesions: measured.lesions,
      ranked: [],
      observation: "No clear leaf was found. Use a closer photo of one leaf on a plain background.",
      severity: null,
      note: null,
      mode,
      considered: 0,
    };
  }

  const pool = DISEASES.filter((entry) => crop === "auto" || entry.crop === crop);
  const scored = pool
    .map((entry) => ({ disease: entry, match: matchScore(measured.features, entry) }))
    .sort((a, b) => b.match - a.match);
  const guarded = applyGuard(scored, measured.features);
  const top = guarded[0];
  const second = guarded[1];
  const margin = second ? top.match - second.match : 0;
  const separation = second
    ? Math.min(0.12, Math.max(0, margin) * 1.15)
    : Math.min(0.08, Math.max(0, top.match - 0.7) * 0.45);
  const confidence = clamp01(Math.min(0.94, 0.5 + (top.match - 0.58) * 0.62 + separation));
  const ranked = guarded.slice(0, 3).map((item, index) => ({
    disease: item.disease,
    match: item.match,
    confidence: index === 0 ? confidence : confidence * (item.match / (top.match || 1)),
  }));

  let note: string | null = null;
  if (crop !== "auto" && pool.length === 1 && pool[0].healthy && measured.features.lesionRatio > 0.12) {
    note = `${cropLabel(crop)} only has a healthy class in this ${CLASS_COUNT}-class set, but this leaf shows symptoms. Try Auto, and ask a local advisor before you spray.`;
  } else if (crop !== "auto" && pool.every((entry) => !entry.healthy) && measured.features.lesionRatio < 0.08) {
    note = `${cropLabel(crop)} has no healthy class in this dataset. A weak match often means the leaf is fine — confirm before you treat.`;
  }

  return {
    leafFound: true,
    features: measured.features,
    segmented: measured.segmented,
    lesions: measured.lesions,
    ranked,
    observation: observationFor(measured.features),
    severity: severityFor(top.disease, measured.features.lesionRatio),
    note,
    mode,
    considered: pool.length,
  };
}

export function analyze(raster: Raster, options: { mode: Mode; crop: CropId | "auto" }): Analysis {
  const classes = classifyPixels(raster);
  const maps = buildLeaf(raster, classes, options.mode);
  const measured = measure(raster, maps, options.mode);
  return diagnose(measured, options.crop, options.mode);
}

function yieldFrame(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 16));
}

export async function analyzeAsync(
  raster: Raster,
  options: { mode: Mode; crop: CropId | "auto" },
  onProgress: (progress: number, step: string) => void,
): Promise<Analysis> {
  onProgress(12, "Color segmentation");
  await yieldFrame();
  const classes = classifyPixels(raster);
  onProgress(40, "Color segmentation");
  await yieldFrame();
  const maps = buildLeaf(raster, classes, options.mode);
  onProgress(64, options.mode === "full" ? "Feature extraction — color, GLCM, HOG" : "Feature extraction — color and shape");
  await yieldFrame();
  const measured = measure(raster, maps, options.mode);
  onProgress(86, "Classification");
  await yieldFrame();
  const result = diagnose(measured, options.crop, options.mode);
  onProgress(100, "Done");
  return result;
}

export async function fileToRaster(file: File): Promise<Raster> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please upload a photo — JPG, PNG, or WEBP.");
  }
  if (file.size > 12 * 1024 * 1024) {
    throw new Error("That image is over 12 MB. Try a smaller photo.");
  }
  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Could not read that image. Try a different JPG or PNG."));
      element.src = url;
    });
    if (image.width < 48 || image.height < 48) {
      throw new Error("That image is too small. Use a closer photo of the leaf.");
    }
    const maxEdge = 480;
    const scale = Math.min(1, maxEdge / Math.max(image.width, image.height));
    const width = Math.max(1, Math.round(image.width * scale));
    const height = Math.max(1, Math.round(image.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("This browser could not start image processing.");
    context.drawImage(image, 0, 0, width, height);
    const pixels = context.getImageData(0, 0, width, height);
    return { width, height, data: pixels.data };
  } finally {
    URL.revokeObjectURL(url);
  }
}
