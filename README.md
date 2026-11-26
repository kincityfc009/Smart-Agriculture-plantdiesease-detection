# Fieldleaf

**Smart Agriculture — Plant Disease Detection**

Photograph one leaf. Fieldleaf separates it from the background, reads the color and texture of the damage, and matches what it sees to **38 disease classes across 14 crops**. The scan runs entirely in the browser. The photo is never uploaded, and you do not need an account.

Fieldleaf is a field decision aid. It is not a laboratory test, and it is not a trained neural network. Confirm a serious call with a local extension officer before you spray, pull a plant, or change how you water.

---

## What you can do with it

- **Scan a photo.** Drop a JPG, PNG, or WEBP onto the scanner, or pick a file. The longest edge is scaled to 480 pixels before analysis.
- **Name the crop, or leave it on Auto.** Choosing apple, tomato, corn, and so on drops look-alike diseases from other plants. Auto compares the leaf against all 38 classes.
- **Pick a pipeline.** Fast mode uses color, coverage, spot pattern, and leaf shape. Full pipeline also computes GLCM texture and HOG edge directions. Full is the default.
- **Set a confidence warning.** The slider starts at 60%. If the top match falls under that line, the result is flagged and you are told not to spray on that scan alone.
- **Read the diagnosis.** You get the class name, a confidence score (capped at 94%), a Low / Medium / High severity pill, a plain-language observation, and the next two runners-up.
- **See the evidence.** Three images sit above the name: the original, the segmented leaf, and a lesion map. Under that, color shares, a 12-bin hue histogram, and — in Full mode — GLCM contrast, homogeneity, and HOG bars.
- **Get field advice.** Every class carries a short summary, a “what to do” list, and a “before it comes back” list. Advice is general husbandry, not a prescription.
- **Download a report.** One PNG (900×1560) with the three images, the diagnosis, severity, observation, and the date. It is built on the device and saved through the browser download.
- **Browse the disease guide.** All 38 classes, grouped by crop, with search across the common name, the dataset label, the crop, and the summary.
- **Try a known leaf first.** Six drawn samples (healthy tomato, early blight, late blight, yellow leaf curl, squash powdery mildew, corn common rust) run through the same pipeline as a photo.
- **Use it in daylight or at night.** Light and dark themes follow the system on first visit, then stick. The choice is stored only in `localStorage` under `fieldleaf-theme`.

The page is one screen: scanner, result, how-it-works, samples, and the guide. There is a skip link to the scanner.

---

## How a scan works

Nothing leaves the browser. `analyzeAsync` in [`src/lib/vision.ts`](src/lib/vision.ts) walks four steps and reports progress in the scanner card.

### 1. Read the file

`fileToRaster` accepts only image MIME types, rejects files over **12 MB**, and rejects images smaller than **48×48**. The bitmap is drawn to a canvas and read back as RGBA pixels.

### 2. Color segmentation

Every pixel is classified in HSV into one of nine labels:

| Label | What it usually is |
|---|---|
| Green | Healthy tissue |
| Yellow | Yellowing, chlorosis |
| Brown | Brown lesions and target spots |
| Black | Very dark, dead tissue |
| White | Powdery film, bright mildew |
| Orange | Rust pustules |
| Red | Reddish lesions |
| Pale | Bleached or stippled tissue |
| Background | Soil, sky, hands, shadow — not part of the leaf |

Strong leaf colors (green, yellow, brown, orange, red) seed a mask. That mask is opened and closed morphologically, the largest connected region is kept, and holes inside it are filled. Filling matters: white mildew and dark lesions would otherwise be treated as background and punched out of the leaf.

A leaf counts as found only when the mask has **more than 500 pixels** and covers **at least 6%** of the frame. Otherwise the result is “No leaf found,” with no diagnosis and no report.

### 3. Feature extraction

On the leaf mask the scanner measures:

- **Color mix** — share of the leaf in each of the eight symptom colors.
- **Hue histogram** — 12 bins of 30° each.
- **Lesion ratio** — everything on the leaf that is not green.
- **Spot pattern** — a 28×28-pixel grid plus a count of lesion blobs. A high score means many small spots; a low score means a few large blotches.
- **Shape** — circularity of the outline, and width/height of the leaf’s bounding box.

**Full pipeline only:** a gray-level co-occurrence matrix (GLCM) supplies contrast and homogeneity, and a histogram of oriented gradients (HOG) supplies edge direction and edge density. Spot pattern is then blended slightly toward GLCM contrast. Fast mode skips this block and says so in the feature panel.

### 4. Match against the catalog

[`src/lib/catalog.ts`](src/lib/catalog.ts) holds one hand-written profile per class. A profile is not a set of neural-net weights. It is a symptom target: how much of each color a typical photo of that class shows, how spotty the damage is (`spots`, from large blotches at 0 to many small spots at 1), and how much of the leaf is usually affected (`coverage`).

Scoring, for each class in the chosen crop (or all 38 on Auto):

- Color distance is weighted **×3** on that disease’s primary symptom and **×1.5** on green.
- Lesion coverage and spot pattern are folded in (about 66% color, 18% coverage, 16% spot pattern).
- A healthy profile is penalized when the leaf is heavily marked, or when orange, white, red, or black tissue is obvious.
- A disease profile is penalized when almost no lesion is visible, or when its primary symptom is missing.

Two guards then run:

- If the winner is “healthy” but at least 14% of the leaf is symptomatic, and a disease is within 0.12 match points, the disease is promoted.
- If the winner is a disease but under 7% of the leaf is symptomatic, and a healthy class is close, healthy is promoted.

Confidence is **not a calibrated probability**. It is derived from the top match and how far the second place sits behind it, then clamped to a maximum of **94%**, so the UI never prints a false 100%.

Severity comes from how much of the leaf is symptomatic, plus a small bias on fast-moving diseases:

| Symptomatic share | Severity |
|---|---|
| Under 12% | Low |
| 12% up to 30% | Medium |
| 30% or more | High |

A healthy call is always Low. Some diseases shift one step up or down via `bias`.

Two dataset gaps produce an extra note instead of a silent wrong answer:

- **Blueberry, raspberry, and soybean** only have a healthy class. A clearly sick leaf on those crops tells you to switch to Auto and ask an advisor.
- **Orange and squash** have no healthy class (citrus greening, and squash powdery mildew). A nearly clean leaf warns that a weak disease match often just means the leaf is fine.

---

## The 38 classes

Names follow the [New Plant Diseases Dataset](https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset) (a PlantVillage-style collection). Fieldleaf uses those names and symptom targets. It does **not** ship or run a model trained on that dataset.

| Crop | Classes |
|---|---|
| Apple | Apple scab · Apple black rot · Cedar apple rust · Healthy apple |
| Blueberry | Healthy blueberry |
| Cherry | Cherry powdery mildew · Healthy cherry |
| Corn | Corn gray leaf spot · Corn common rust · Northern corn leaf blight · Healthy corn |
| Grape | Grape black rot · Grape esca (black measles) · Grape leaf blight · Healthy grape |
| Orange | Citrus greening |
| Peach | Peach bacterial spot · Healthy peach |
| Bell pepper | Pepper bacterial spot · Healthy bell pepper |
| Potato | Potato early blight · Potato late blight · Healthy potato |
| Raspberry | Healthy raspberry |
| Soybean | Healthy soybean |
| Squash | Squash powdery mildew |
| Strawberry | Strawberry leaf scorch · Healthy strawberry |
| Tomato | Bacterial spot · Early blight · Late blight · Leaf mold · Septoria leaf spot · Spider mites · Target spot · Yellow leaf curl · Mosaic virus · Healthy tomato |

Tomato is the deepest set (10 classes). That is also where look-alikes hurt most: early blight, late blight, Septoria, and target spot can share brown spotting. Setting the crop removes other plants, but it cannot split two tomato diseases that look the same in a soft photo.

---

## Taking a photo that the scanner can use

The matcher sees color and pattern, not a botanist’s context. A bad photo fails before the catalog is even consulted.

- One leaf, filling most of the frame. Several leaves, a whole plant, or a fruit will not segment cleanly.
- A plain background: paper, a path, or open sky. Busy foliage behind the leaf becomes part of the mask.
- Daylight, not a yellow indoor bulb. The hue rules assume something close to daylight white balance.
- Sharp enough to see spots. Heavy blur lowers both the lesion map and the confidence score.
- The upper surface is what the samples and profiles describe. Some diseases (late blight, leaf mold) also show underneath; this scanner does not ask for the underside.

If segmentation fails, retake the photo closer, on a plainer background. Do not treat a low-confidence banner as a diagnosis.

---

## Sample leaves

The six samples in [`src/lib/samples.ts`](src/lib/samples.ts) are **drawn in code**, not photographs from the dataset. Each one is built to show a known symptom — even green, brown target spots, dark blotches, a white film, orange pustules, or a yellow curled blade — and is then passed through the same `analyze` function as an upload. They are there so you can see a full result before you have a picture from the field. A sample that matches its label does not measure accuracy on real photographs.

---

## The report

`downloadReport` in [`src/lib/report.ts`](src/lib/report.ts) paints a single PNG:

- Green header: “Fieldleaf scan report” and the app title.
- The source label (file name, or “Sample · …”) and the local date and time.
- Original, segmented leaf, and lesion map.
- Crop, diagnosis, confidence, severity line, and the written observation.
- If no leaf was found, that fact is what the sheet says — it does not invent a disease.

The image is generated with a canvas in the page. Closing the tab loses it unless you already downloaded it. Reports are not stored on a server.

---

## Disease guide

The guide at the bottom of the page lists every class, grouped in `<details>` by crop. Search matches the common name, the original dataset folder name (for example `Tomato___Early_blight`), the crop, and the summary. Each card includes the summary plus the action and prevention lines from the catalog.

---

## Project layout

The product code is small. Everything the scanner does lives in these files:

| Path | Role |
|---|---|
| [`src/components/fieldleaf-app.tsx`](src/components/fieldleaf-app.tsx) | The page: scanner, results, samples, guide, theme |
| [`src/lib/vision.ts`](src/lib/vision.ts) | Segmentation, features, matching, image loading |
| [`src/lib/catalog.ts`](src/lib/catalog.ts) | 14 crops, 38 class profiles, severity copy |
| [`src/lib/samples.ts`](src/lib/samples.ts) | Six drawn sample leaves |
| [`src/lib/report.ts`](src/lib/report.ts) | PNG report |
| [`src/styles.css`](src/styles.css) | Theme tokens and base layout |
| [`src/routes/index.tsx`](src/routes/index.tsx) | Home route, renders `FieldleafApp` |
| [`src/routes/__root.tsx`](src/routes/__root.tsx) | Document head, title, fonts |

UI type is Fraunces for headings and Outfit for text, loaded from Google Fonts. Icons are from Lucide.

---

## Stack

- [React 19](https://react.dev/)
- [TanStack Start](https://tanstack.com/start) and TanStack Router
- [Vite](https://vite.dev/)
- TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)

The scan itself has no backend. Classification does not call an API.

---

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

The dev server listens on port **8080**. Open [http://localhost:8080](http://localhost:8080).

Production build:

```bash
npm run build
```

---

## Privacy

- Photos are decoded and measured in the tab. They are not sent to a server by the scanner.
- The report PNG is created locally and only leaves the machine if you download or share that file yourself.
- The only value Fieldleaf writes is the theme (`light` or `dark`) in `localStorage`.
- There is no account, no scan history, and no cloud model.

---

## Limits — read this before you trust a result

- **It is a symptom matcher, not a diagnosis.** Two diseases with the same colors and a similar spot pattern will score close together. The top-three list is there because the winner is often not unique.
- **Confidence is a ranking hint.** 80% means “this profile fit better than the others, with some separation.” It does not mean an 80% chance the lab would agree.
- **The profiles were written to the dataset’s class list.** They describe typical color and coverage. They were not fit by training on the Kaggle images, and this repository does not report an accuracy, precision, or recall number.
- **Lighting, variety, and camera white balance move hues** across the hand-tuned HSV gates. A leaf that looks right to you can still be segmented badly.
- **Symptoms that are not color** — wilting, holes from insects, stem cankers, root rot, fruit lesions — are outside what the mask measures. Yellow leaf curl is represented as yellowing plus a curled outline in the sample; a real photo of curl can look like ordinary yellowing.
- **Coverage gaps in the 38-class set are real.** Three crops are healthy-only. Two crops have no healthy class. See the notes in “How a scan works.”
- **Advice is educational.** Chemical names, doses, and legal spray rules differ by country and change over time. The action lines deliberately stay general.
- **Samples are illustrations.** Do not quote a sample run as accuracy.

---

## Dataset

Class names and the set of 38 labels follow the public **New Plant Diseases Dataset**:

[https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset](https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset)

That collection is itself organized like the well-known PlantVillage leaf images. Fieldleaf does not redistribute those images. If you train your own model on the dataset, follow the license attached to it on Kaggle.

---

## Suggested GitHub description

> On-device leaf scanner. Photograph a leaf and Fieldleaf matches color and texture to 38 diseases across 14 crops, then writes a treatment report — the photo never leaves the browser.

Suggested topics: `agriculture` `plant-disease` `computer-vision` `react` `typescript`
