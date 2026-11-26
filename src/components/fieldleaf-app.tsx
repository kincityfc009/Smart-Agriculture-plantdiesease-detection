import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Download,
  Leaf,
  Moon,
  ScanLine,
  Sun,
  Upload,
} from "lucide-react";
import {
  CLASS_COUNT,
  CROPS,
  DATASET_URL,
  DISEASES,
  cropLabel,
  severityCopy,
  type CropId,
  type Disease,
} from "@/lib/catalog";
import { downloadReport } from "@/lib/report";
import { SAMPLES, renderSample, type SampleId } from "@/lib/samples";
import {
  SYMPTOM_SWATCH,
  analyze,
  analyzeAsync,
  fileToRaster,
  type Analysis,
  type Mode,
  type Raster,
} from "@/lib/vision";

type Theme = "light" | "dark";

type Pack = {
  raster: Raster;
  mode: Mode;
  crop: CropId | "auto";
  label: string;
  sourceId: SampleId | "upload";
  analysis: Analysis;
  error: string | null;
};

const HUE_LABELS = ["0", "30", "60", "90", "120", "150", "180", "210", "240", "270", "300", "330"];

function initialPack(): Pack {
  const raster = renderSample("tomato-early", 400);
  const mode: Mode = "full";
  const crop: CropId = "tomato";
  return {
    raster,
    mode,
    crop,
    label: "Sample · Tomato early blight",
    sourceId: "tomato-early",
    analysis: analyze(raster, { mode, crop }),
    error: null,
  };
}

export function FieldleafApp() {
  const [theme, setTheme] = useState<Theme>("light");
  const [pack, setPack] = useState<Pack | null>(null);
  const [threshold, setThreshold] = useState(60);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [query, setQuery] = useState("");
  const token = useRef(0);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem("fieldleaf-theme");
    if (stored === "dark" || stored === "light") setTheme(stored);
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    setPack(initialPack());
  }, []);

  function toggleTheme() {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("fieldleaf-theme", next);
      return next;
    });
  }

  async function rescan(next: {
    raster: Raster;
    mode: Mode;
    crop: CropId | "auto";
    label: string;
    sourceId: SampleId | "upload";
  }) {
    const id = ++token.current;
    setBusy(true);
    setProgress(8);
    setStep("Color segmentation");
    setPack((current) => (current ? { ...current, error: null } : current));
    try {
      const analysis = await analyzeAsync(
        next.raster,
        { mode: next.mode, crop: next.crop },
        (value, label) => {
          if (token.current !== id) return;
          setProgress(value);
          setStep(label);
        },
      );
      if (token.current !== id) return;
      setPack({ ...next, analysis, error: null });
    } catch (error) {
      if (token.current !== id) return;
      const message = error instanceof Error ? error.message : "The scan failed. Try another photo.";
      setPack((current) => (current ? { ...current, error: message } : current));
    } finally {
      if (token.current === id) setBusy(false);
    }
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    try {
      const raster = await fileToRaster(file);
      if (!pack) return;
      await rescan({
        raster,
        mode: pack.mode,
        crop: pack.crop,
        label: file.name,
        sourceId: "upload",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not open that file.";
      setPack((current) => (current ? { ...current, error: message } : current));
    }
  }

  const top = pack?.analysis.ranked[0];
  const lowConfidence = Boolean(
    pack?.analysis.leafFound && top && top.confidence * 100 < threshold,
  );

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#scanner"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to scanner
      </a>
      <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-leaf text-on-leaf">
                <Leaf className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-leaf">Fieldleaf</p>
                <p className="truncate text-sm text-muted">On-device leaf scan · {CLASS_COUNT} classes</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <nav className="hidden items-center gap-1 sm:flex" aria-label="Page">
                <HeaderLink target="how">How it works</HeaderLink>
                <HeaderLink target="samples">Samples</HeaderLink>
                <HeaderLink target="guide">Disease guide</HeaderLink>
              </nav>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-card text-ink"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
              </button>
            </div>
          </div>
          <nav className="mt-2 flex gap-1 overflow-x-auto sm:hidden" aria-label="Page sections">
            <HeaderLink target="how">How it works</HeaderLink>
            <HeaderLink target="samples">Samples</HeaderLink>
            <HeaderLink target="guide">Disease guide</HeaderLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl text-ink sm:text-5xl">
            Smart Agriculture - Plant Disease Detection
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
            Photograph a leaf. Fieldleaf separates it from the background, reads the color and texture
            of the damage, and matches it to the {CLASS_COUNT} diseases farmers meet most often.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          <section id="scanner" className="scroll-mt-24 lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <h2 className="font-display text-2xl">Scan a leaf</h2>
              <label className="mt-4 block text-sm font-semibold" htmlFor="crop">
                Crop
              </label>
              <select
                id="crop"
                className="mt-1 min-h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink"
                value={pack?.crop ?? "tomato"}
                disabled={busy || !pack}
                onChange={(event) => {
                  if (!pack) return;
                  const crop = event.target.value as CropId | "auto";
                  void rescan({ ...pack, crop });
                }}
              >
                <option value="auto">Auto — all {CLASS_COUNT} classes</option>
                {CROPS.map((crop) => (
                  <option key={crop.id} value={crop.id}>
                    {crop.label}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-sm text-muted">
                Choosing the crop drops look-alike diseases from other plants.
              </p>

              <div className="mt-4" role="radiogroup" aria-label="Scan mode">
                <p className="text-sm font-semibold">Mode</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <ModeButton
                    active={pack?.mode === "fast"}
                    disabled={busy || !pack}
                    onClick={() => pack && void rescan({ ...pack, mode: "fast" })}
                    title="Fast mode"
                    detail="Color and shape"
                  />
                  <ModeButton
                    active={pack?.mode !== "fast"}
                    disabled={busy || !pack}
                    onClick={() => pack && void rescan({ ...pack, mode: "full" })}
                    title="Full pipeline"
                    detail="GLCM + HOG"
                  />
                </div>
              </div>

              <label className="mt-4 block text-sm font-semibold" htmlFor="threshold">
                Confidence warning below {threshold}%
              </label>
              <input
                id="threshold"
                type="range"
                min={40}
                max={90}
                step={5}
                value={threshold}
                onChange={(event) => setThreshold(Number(event.target.value))}
                className="mt-2 w-full accent-leaf"
              />

              <button
                type="button"
                disabled={busy || !pack}
                onClick={() => fileRef.current?.click()}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragOver(false);
                  void onFile(event.dataTransfer.files?.[0]);
                }}
                className={
                  "mt-4 flex min-h-36 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-6 text-center " +
                  (dragOver ? "border-leaf bg-leaf-soft" : "border-line bg-paper")
                }
              >
                <Upload className="size-6 text-leaf" aria-hidden="true" />
                <span className="font-semibold">Drop a leaf photo, or browse</span>
                <span className="text-sm text-muted">JPG, PNG, or WEBP. It stays on this device.</span>
              </button>
              <input
                ref={fileRef}
                id="scan-input"
                className="sr-only"
                type="file"
                accept="image/*"
                onChange={(event) => {
                  void onFile(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />

              <ul className="mt-4 space-y-1 text-sm text-muted">
                <li>One leaf, filling most of the frame.</li>
                <li>Daylight, without flash glare.</li>
                <li>A plain background makes the mask cleaner.</li>
              </ul>
            </div>
          </section>

          <div className="min-w-0 space-y-6 lg:col-span-8">
            {busy ? (
              <div className="rounded-2xl border border-line bg-card p-4" role="status">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-semibold">{step}</span>
                  <span className="tabular-nums text-muted">{progress}%</span>
                </div>
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-leaf-soft"
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div className="h-full bg-leaf" style={{ width: `${progress}%` }} />
                </div>
              </div>
            ) : null}

            {pack?.error ? (
              <div role="alert" className="rounded-2xl border border-clay bg-clay-soft p-4">
                <p className="flex items-center gap-2 font-semibold">
                  <AlertTriangle className="size-5 text-clay" aria-hidden="true" />
                  That photo could not be scanned
                </p>
                <p className="mt-1 text-sm">{pack.error}</p>
              </div>
            ) : null}

            {pack ? (
              <Results pack={pack} lowConfidence={lowConfidence} threshold={threshold} busy={busy} />
            ) : (
              <div className="rounded-2xl border border-line bg-card p-5" role="status">
                <p className="font-semibold">Preparing a sample leaf…</p>
                <p className="mt-1 text-sm text-muted">
                  The first result is a tomato leaf with early blight, so you can see the pipeline before you upload.
                </p>
              </div>
            )}
          </div>
        </div>

        <HowItWorks />
        <SampleRow
          active={pack?.sourceId ?? "upload"}
          disabled={busy || !pack}
          onPick={(sample) => {
            if (!pack) return;
            const raster = renderSample(sample.id, 400);
            void rescan({
              raster,
              mode: pack.mode,
              crop: sample.crop,
              label: `Sample · ${sample.title}`,
              sourceId: sample.id,
            });
          }}
        />
        <Guide query={query} onQuery={setQuery} />
      </main>
    </div>
  );
}

function HeaderLink({ target, children }: { target: string; children: string }) {
  return (
    <button
      type="button"
      onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" })}
      className="min-h-11 rounded-xl px-3 text-sm font-semibold text-muted hover:text-ink"
    >
      {children}
    </button>
  );
}

function ModeButton({
  active,
  disabled,
  onClick,
  title,
  detail,
}: {
  active: boolean;
  disabled: boolean;
  onClick: () => void;
  title: string;
  detail: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      disabled={disabled}
      onClick={onClick}
      className={
        "min-h-11 rounded-xl border px-3 py-2 text-left " +
        (active ? "border-leaf bg-leaf-soft text-ink" : "border-line bg-paper text-muted")
      }
    >
      <span className="block text-sm font-semibold text-ink">{title}</span>
      <span className="block text-xs">{detail}</span>
    </button>
  );
}

function Results({
  pack,
  lowConfidence,
  threshold,
  busy,
}: {
  pack: Pack;
  lowConfidence: boolean;
  threshold: number;
  busy: boolean;
}) {
  const { analysis } = pack;
  const top = analysis.ranked[0];
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    try {
      await downloadReport({ label: pack.label, original: pack.raster, analysis });
      setSaveError(null);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Could not download the report.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded-2xl border border-line bg-card p-4 sm:p-5" aria-live="polite">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-leaf">Result · {pack.label}</p>
          <h2 className="mt-1 font-display text-2xl">What the scan sees</h2>
        </div>
        <button
          type="button"
          id="download-report"
          disabled={!analysis.leafFound || busy || saving}
          onClick={() => void save()}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-leaf px-4 font-semibold text-on-leaf disabled:opacity-50"
        >
          <Download className="size-4" aria-hidden="true" />
          {saving ? "Saving…" : "Download report"}
        </button>
      </div>
      {saveError ? (
        <p role="alert" className="mt-3 text-sm text-clay">
          {saveError}
        </p>
      ) : null}

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <RasterView raster={pack.raster} label="Original" />
        <RasterView raster={analysis.segmented} label="Segmented leaf" />
        <RasterView raster={analysis.lesions} label="Lesion map" />
      </div>

      {!analysis.leafFound || !top ? (
        <div role="alert" className="mt-5 rounded-xl border border-clay bg-clay-soft p-4">
          <p className="font-semibold">No leaf found</p>
          <p className="mt-1 text-sm">{analysis.observation}</p>
        </div>
      ) : (
        <>
          <div className="mt-5 border-t border-line pt-5">
            <p className="text-xs font-semibold tracking-wide text-muted">
              {cropLabel(top.disease.crop).toUpperCase()} · {top.disease.datasetLabel}
            </p>
            <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
              <h3 id="diagnosis-name" className="font-display text-4xl">
                {top.disease.name}
              </h3>
              <p className="text-2xl font-semibold tabular-nums text-leaf">
                {Math.round(top.confidence * 100)}%
              </p>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <SeverityPill level={analysis.severity ?? "Low"} healthy={top.disease.healthy} />
              <span className="text-sm text-muted">
                {analysis.severity ? severityCopy(analysis.severity, top.disease.healthy) : ""}
              </span>
            </div>
            <p className="mt-4 text-base">{analysis.observation}</p>
            <p className="mt-2 text-sm text-muted">{top.disease.summary}</p>
          </div>

          {lowConfidence ? (
            <div className="mt-4 flex gap-3 rounded-xl border border-clay bg-clay-soft p-4" role="status">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-clay" aria-hidden="true" />
              <p className="text-sm">
                Confidence is under your {threshold}% line. Retake the photo in daylight, fill the frame
                with one leaf, and set the crop if you know it. Do not spray on this scan alone.
              </p>
            </div>
          ) : null}

          {analysis.note ? (
            <p className="mt-4 rounded-xl bg-leaf-soft px-4 py-3 text-sm">{analysis.note}</p>
          ) : null}

          <h3 className="mt-6 font-display text-xl">Top 3</h3>
          <ol className="mt-3 space-y-3">
            {analysis.ranked.map((item, index) => (
              <li key={item.disease.id}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold">
                    {index + 1}. {item.disease.name}
                  </span>
                  <span className="tabular-nums text-muted">{Math.round(item.confidence * 100)}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-leaf-soft">
                  <div
                    className="h-full bg-leaf"
                    style={{ width: `${Math.max(4, Math.round(item.confidence * 100))}%` }}
                  />
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Advice title="What to do" items={top.disease.actions} />
            <Advice title="Before it comes back" items={top.disease.prevention} />
          </div>

          <FeaturePanel analysis={analysis} />
        </>
      )}

      <p className="mt-5 text-xs text-muted">
        Compared {analysis.considered || CLASS_COUNT} classes
        {analysis.mode === "full" ? " with the full texture pipeline." : " in fast mode."} Confirm with a
        local extension officer before you spray or pull a plant.
      </p>
    </section>
  );
}

function SeverityPill({ level, healthy }: { level: "Low" | "Medium" | "High"; healthy: boolean }) {
  const tone =
    healthy || level === "Low"
      ? "bg-leaf-soft text-leaf"
      : level === "Medium"
        ? "bg-clay-soft text-ink"
        : "bg-clay text-on-clay";
  return (
    <span className={`inline-flex min-h-8 items-center rounded-full px-3 text-sm font-semibold ${tone}`}>
      {healthy ? "Low · looks healthy" : `${level} severity`}
    </span>
  );
}

function Advice({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl bg-paper p-4">
      <h3 className="font-display text-lg">{title}</h3>
      <ol className="mt-2 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-0.5 text-leaf" aria-hidden="true">
              •
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FeaturePanel({ analysis }: { analysis: Analysis }) {
  const { features, mode } = analysis;
  const leafPct = Math.round(features.leafRatio * 100);
  const lesionPct = Math.round(features.lesionRatio * 100);
  return (
    <div className="mt-6 border-t border-line pt-5">
      <div className="flex items-center gap-2">
        <ScanLine className="size-5 text-leaf" aria-hidden="true" />
        <h3 className="font-display text-xl">Features used</h3>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
        <Stat label="Leaf in frame" value={`${leafPct}%`} />
        <Stat label="Symptomatic" value={`${lesionPct}%`} />
        <Stat label="Spot pattern" value={features.spotiness.toFixed(2)} />
        <Stat label="Shape" value={features.circularity.toFixed(2)} />
        {mode === "full" ? (
          <>
            <Stat label="GLCM contrast" value={features.contrast.toFixed(2)} />
            <Stat label="Homogeneity" value={features.homogeneity.toFixed(2)} />
            <Stat label="HOG edges" value={features.edgeDensity.toFixed(2)} />
            <Stat label="Aspect" value={features.aspect.toFixed(2)} />
          </>
        ) : null}
      </dl>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold">Color on the leaf</h4>
          <ul className="mt-2 space-y-2">
            {SYMPTOM_SWATCH.map((item) => (
              <li key={item.key} className="text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <span
                      className="size-3 shrink-0 rounded-sm border border-line"
                      style={{ backgroundColor: rgbCss(item.rgb) }}
                      aria-hidden="true"
                    />
                    {item.label}
                  </span>
                  <span className="tabular-nums text-muted">
                    {Math.round(features.colors[item.key] * 100)}%
                  </span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-leaf-soft">
                  <div
                    className="h-full"
                    style={{
                      width: `${Math.round(features.colors[item.key] * 100)}%`,
                      backgroundColor: rgbCss(item.rgb),
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Hue histogram</h4>
          <BarRow values={features.hueHist} labels={HUE_LABELS} tone="bg-leaf" />
          {mode === "full" && features.hog.length > 0 ? (
            <div className="mt-4">
              <h4 className="text-sm font-semibold">HOG edge directions</h4>
              <BarRow values={features.hog} tone="bg-clay" />
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted">
              Fast mode skips GLCM texture and HOG edges. Switch to Full pipeline to see them.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function BarRow({
  values,
  labels,
  tone,
}: {
  values: number[];
  labels?: string[];
  tone: "bg-leaf" | "bg-clay";
}) {
  const max = Math.max(...values, 0.001);
  return (
    <div className="mt-3 flex h-28 items-end gap-1">
      {values.map((value, index) => (
        <div key={labels?.[index] ?? index} className="flex h-full min-w-0 flex-1 flex-col justify-end">
          <div
            className={`w-full rounded-sm ${tone}`}
            style={{ height: `${Math.max(6, Math.round((value / max) * 100))}%` }}
          />
          {labels ? (
            <span className="mt-1 truncate text-center text-xs text-muted">{labels[index]}</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-paper px-3 py-2">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

function rgbCss(rgb: [number, number, number]): string {
  return `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`;
}

function rasterToPng(raster: Raster): string {
  const canvas = document.createElement("canvas");
  canvas.width = raster.width;
  canvas.height = raster.height;
  const context = canvas.getContext("2d");
  if (!context) return "";
  context.putImageData(new ImageData(new Uint8ClampedArray(raster.data), raster.width, raster.height), 0, 0);
  return canvas.toDataURL("image/png");
}

function RasterView({ raster, label }: { raster: Raster; label: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    setSrc(rasterToPng(raster));
  }, [raster]);
  return (
    <figure className="min-w-0">
      {src ? (
        <img src={src} alt={label} className="h-auto w-full rounded-xl border border-line bg-paper" />
      ) : (
        <div className="aspect-square w-full rounded-xl border border-line bg-paper" role="img" aria-label={label} />
      )}
      <figcaption className="mt-2 text-sm text-muted">{label}</figcaption>
    </figure>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Color segmentation",
      body: "The leaf is separated from soil, sky, and hands in HSV color space. Enclosed holes — white mildew, dark dead spots — are filled back onto the leaf.",
    },
    {
      title: "Feature extraction",
      body: "A color histogram, lesion coverage, and spot pattern are measured. Full pipeline also computes GLCM texture, HOG edge directions, and the leaf outline.",
    },
    {
      title: "Classification",
      body: `Those measurements are matched to the ${CLASS_COUNT} classes of the New Plant Diseases Dataset. You get the top three, a confidence score, and plain-language field advice.`,
    },
  ];
  return (
    <section id="how" className="scroll-mt-24 mt-12">
      <h2 className="font-display text-3xl">How it works</h2>
      <p className="mt-2 max-w-2xl text-muted">
        Nothing is uploaded. The scan runs in your browser, so you can use it at the edge of the field
        once the page is open.
      </p>
      <ol className="mt-5 grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl border border-line bg-card p-4">
            <span className="flex size-9 items-center justify-center rounded-full bg-leaf text-sm font-semibold text-on-leaf">
              {index + 1}
            </span>
            <h3 className="mt-3 font-display text-xl">{step.title}</h3>
            <p className="mt-2 text-sm text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-muted">
        Class names follow the{" "}
        <a className="font-semibold text-leaf underline" href={DATASET_URL} target="_blank" rel="noreferrer">
          New Plant Diseases Dataset
        </a>
        . This is a decision aid, not a lab test.
      </p>
    </section>
  );
}

function SampleRow({
  active,
  disabled,
  onPick,
}: {
  active: SampleId | "upload";
  disabled: boolean;
  onPick: (sample: (typeof SAMPLES)[number]) => void;
}) {
  return (
    <section id="samples" className="scroll-mt-24 mt-12">
      <h2 className="font-display text-3xl">Sample leaves</h2>
      <p className="mt-2 text-muted">
        These are drawn examples of known symptoms. Open one to run the same pipeline you would on a photo.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {SAMPLES.map((sample) => (
          <SampleCard
            key={sample.id}
            sample={sample}
            active={active === sample.id}
            disabled={disabled}
            onPick={() => onPick(sample)}
          />
        ))}
      </div>
    </section>
  );
}

function SampleCard({
  sample,
  active,
  disabled,
  onPick,
}: {
  sample: (typeof SAMPLES)[number];
  active: boolean;
  disabled: boolean;
  onPick: () => void;
}) {
  const raster = useMemo(() => renderSample(sample.id, 220), [sample.id]);
  const [src, setSrc] = useState("");
  useEffect(() => {
    setSrc(rasterToPng(raster));
  }, [raster]);
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onPick}
      className={
        "overflow-hidden rounded-2xl border bg-card text-left disabled:opacity-60 " +
        (active ? "border-leaf ring-2 ring-leaf" : "border-line")
      }
    >
      {src ? (
        <img src={src} alt="" className="aspect-square w-full" />
      ) : (
        <span className="block aspect-square w-full bg-paper" />
      )}
      <span className="block px-3 py-3">
        <span className="block text-sm font-semibold">{sample.title}</span>
        <span className="block text-xs text-muted">{sample.expect}</span>
      </span>
    </button>
  );
}

function Guide({ query, onQuery }: { query: string; onQuery: (value: string) => void }) {
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return null;
    return DISEASES.filter((entry) =>
      `${entry.name} ${entry.datasetLabel} ${cropLabel(entry.crop)} ${entry.summary}`.toLowerCase().includes(needle),
    );
  }, [query]);

  const grouped = useMemo(() => {
    return CROPS.map((crop) => ({
      ...crop,
      diseases: DISEASES.filter((entry) => entry.crop === crop.id),
    }));
  }, []);

  return (
    <section id="guide" className="scroll-mt-24 mt-12 mb-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 font-display text-3xl">
            <BookOpen className="size-6 text-leaf" aria-hidden="true" />
            Disease guide
          </h2>
          <p className="mt-2 text-muted">All {CLASS_COUNT} classes, in plain language.</p>
        </div>
      </div>
      <label className="mt-4 block text-sm font-semibold" htmlFor="guide-search">
        Search the guide
      </label>
      <input
        id="guide-search"
        value={query}
        onChange={(event) => onQuery(event.target.value)}
        placeholder="Try blight, mildew, tomato…"
        className="mt-1 min-h-11 w-full rounded-xl border border-line bg-card px-3 text-ink placeholder:text-muted"
      />
      {filtered ? (
        filtered.length === 0 ? (
          <p className="mt-4 text-sm text-muted">No class matches that search.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {filtered.map((entry) => (
              <li key={entry.id}>
                <GuideCard entry={entry} />
              </li>
            ))}
          </ul>
        )
      ) : (
        <div className="mt-4 space-y-3">
          {grouped.map((group) => (
            <details key={group.id} className="rounded-2xl border border-line bg-card px-4 py-3">
              <summary className="min-h-11 cursor-pointer list-none font-semibold">
                {group.label}
                <span className="ml-2 text-sm font-normal text-muted">
                  {group.diseases.length} {group.diseases.length === 1 ? "class" : "classes"}
                </span>
              </summary>
              <div className="mt-3 space-y-3">
                {group.diseases.map((entry) => (
                  <GuideCard key={entry.id} entry={entry} />
                ))}
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}

function GuideCard({ entry }: { entry: Disease }) {
  return (
    <article className="rounded-xl bg-paper p-3">
      <h3 className="font-display text-lg">{entry.name}</h3>
      <p className="text-xs text-muted">{entry.datasetLabel}</p>
      <p className="mt-2 text-sm">{entry.summary}</p>
    </article>
  );
}
