/**
 * Drawn sample leaves. Same pipeline as a photo upload — useful when
 * you want to see a known disease before you have a picture from the field.
 */

import type { CropId } from "@/lib/catalog";
import type { Raster } from "@/lib/vision";

export type SampleId =
  | "tomato-healthy"
  | "tomato-early"
  | "tomato-late"
  | "tomato-curl"
  | "squash-mildew"
  | "corn-rust";

export type SampleSpec = {
  id: SampleId;
  title: string;
  expect: string;
  crop: CropId;
  diseaseId: string;
};

export const SAMPLES: SampleSpec[] = [
  {
    id: "tomato-healthy",
    title: "Healthy tomato",
    expect: "Healthy tomato",
    crop: "tomato",
    diseaseId: "tomato-healthy",
  },
  {
    id: "tomato-early",
    title: "Tomato early blight",
    expect: "Brown target spots",
    crop: "tomato",
    diseaseId: "tomato-early-blight",
  },
  {
    id: "tomato-late",
    title: "Tomato late blight",
    expect: "Dark blotches",
    crop: "tomato",
    diseaseId: "tomato-late-blight",
  },
  {
    id: "squash-mildew",
    title: "Squash powdery mildew",
    expect: "White film",
    crop: "squash",
    diseaseId: "squash-powdery-mildew",
  },
  {
    id: "corn-rust",
    title: "Corn common rust",
    expect: "Orange pustules",
    crop: "corn",
    diseaseId: "corn-common-rust",
  },
  {
    id: "tomato-curl",
    title: "Yellow leaf curl",
    expect: "Yellow, curled",
    crop: "tomato",
    diseaseId: "tomato-yellow-leaf-curl",
  },
];

function hash(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function insideLeaf(nx: number, ny: number, curl: number): boolean {
  const bulge = Math.sin(((ny + 1) / 2) * Math.PI);
  let half = 0.52 * Math.pow(Math.max(0, bulge), 0.7);
  half *= 0.97 + 0.03 * Math.sin(ny * 46);
  const shift = curl * ny * 0.28;
  const inBlade = Math.abs(nx - shift) <= half && ny > -0.96 && ny < 0.9;
  const inStem = Math.abs(nx) <= 0.035 && ny >= 0.78 && ny <= 1;
  return inBlade || inStem;
}

function setPixel(data: Uint8ClampedArray, index: number, r: number, g: number, b: number) {
  data[index] = Math.max(0, Math.min(255, r));
  data[index + 1] = Math.max(0, Math.min(255, g));
  data[index + 2] = Math.max(0, Math.min(255, b));
  data[index + 3] = 255;
}

type Rgb = [number, number, number];

function paintDisease(id: SampleId, nx: number, ny: number, base: Rgb): Rgb {
  if (id === "tomato-early") {
    const spots: [number, number, number][] = [
      [-0.14, -0.2, 0.1],
      [0.16, 0.04, 0.09],
      [-0.02, 0.26, 0.11],
      [0.2, -0.28, 0.08],
      [-0.22, 0.06, 0.085],
      [0.04, -0.04, 0.07],
      [0.18, 0.24, 0.09],
      [-0.16, -0.4, 0.07],
      [0.0, 0.42, 0.075],
    ];
    for (const [sx, sy, rad] of spots) {
      const dist = Math.hypot(nx - sx, ny - sy);
      if (dist < rad * 1.22 && dist >= rad) return [198, 176, 64];
      if (dist < rad) {
        const ring = Math.sin(dist * 90);
        return ring > 0 ? [120, 70, 36] : [74, 44, 28];
      }
    }
  }

  if (id === "tomato-late") {
    const blobs: [number, number, number, number][] = [
      [0.0, 0.02, 0.36, 0.3],
      [0.14, 0.28, 0.22, 0.24],
      [-0.2, -0.22, 0.2, 0.18],
    ];
    for (const [sx, sy, rx, ry] of blobs) {
      const dist = Math.hypot((nx - sx) / rx, (ny - sy) / ry);
      if (dist < 1) {
        if (dist < 0.58) return [30, 24, 20];
        if (dist < 0.82) return [72, 42, 28];
        return [118, 74, 42];
      }
    }
  }

  if (id === "squash-mildew") {
    const patches: [number, number, number][] = [
      [-0.08, -0.12, 0.16],
      [0.14, 0.08, 0.13],
      [-0.12, 0.22, 0.11],
      [0.06, -0.32, 0.09],
      [0.18, 0.28, 0.08],
    ];
    for (const [sx, sy, rad] of patches) {
      if (Math.hypot(nx - sx, ny - sy) < rad) return [232, 234, 226];
    }
  }

  if (id === "corn-rust") {
    for (let row = -4; row <= 4; row++) {
      for (let col = -2; col <= 2; col++) {
        if ((row + col) % 2 !== 0) continue;
        const sx = col * 0.15;
        const sy = row * 0.11;
        if (Math.hypot(nx - sx, ny - sy) < 0.05) return [214, 118, 34];
      }
    }
  }

  if (id === "tomato-curl") {
    const wash = 0.55 + 0.25 * Math.sin(nx * 8 + ny * 3);
    return [
      base[0] * (1 - wash) + 206 * wash,
      base[1] * (1 - wash) + 188 * wash,
      base[2] * (1 - wash) + 72 * wash,
    ];
  }

  return base;
}

export function renderSample(id: SampleId, size = 360): Raster {
  const data = new Uint8ClampedArray(size * size * 4);
  const curl = id === "tomato-curl" ? 1 : 0;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x / (size - 1)) * 2 - 1;
      const ny = (y / (size - 1)) * 2 - 1;
      const index = (y * size + x) * 4;
      const n = hash(x, y);
      if (!insideLeaf(nx, ny, curl)) {
        const bg = 168 + n * 10;
        setPixel(data, index, bg - 6, bg + 2, bg + 12);
        continue;
      }
      let r = 52 + n * 26;
      let g = 118 + n * 34;
      let b = 50 + n * 16;
      const vein = Math.exp(-Math.abs(nx - curl * ny * 0.28) * 26);
      if (vein > 0.45) {
        r -= 12;
        g -= 24;
        b -= 8;
      }
      if (ny > 0.86 && Math.abs(nx) < 0.04) {
        r = 78;
        g = 96;
        b = 42;
      }
      const painted = paintDisease(id, nx, ny, [r, g, b]);
      setPixel(data, index, painted[0], painted[1], painted[2]);
    }
  }
  return { width: size, height: size, data };
}
