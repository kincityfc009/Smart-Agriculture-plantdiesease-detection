import { cropLabel, severityCopy } from "@/lib/catalog";
import type { Analysis, Raster } from "@/lib/vision";

function blit(
  context: CanvasRenderingContext2D,
  raster: Raster,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const canvas = document.createElement("canvas");
  canvas.width = raster.width;
  canvas.height = raster.height;
  const source = canvas.getContext("2d");
  if (!source) return;
  source.putImageData(new ImageData(new Uint8ClampedArray(raster.data), raster.width, raster.height), 0, 0);
  context.drawImage(canvas, x, y, width, height);
}

export async function downloadReport(input: {
  label: string;
  original: Raster;
  analysis: Analysis;
}): Promise<void> {
  const { analysis, original, label } = input;
  const top = analysis.ranked[0];
  const width = 900;
  const height = 1560;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not build the report image.");

  context.fillStyle = "#f3efe6";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#1e6b42";
  context.fillRect(0, 0, width, 108);
  context.fillStyle = "#f4faf6";
  context.font = "600 28px Georgia, serif";
  context.fillText("Fieldleaf scan report", 40, 48);
  context.font = "16px Outfit, sans-serif";
  context.fillText("Smart Agriculture - Plant Disease Detection", 40, 78);

  context.fillStyle = "#1a2118";
  context.font = "14px Outfit, sans-serif";
  const when = new Date().toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
  context.fillText(`${label}  ·  ${when}`, 40, 146);

  const frames = [
    { raster: original, caption: "Original" },
    { raster: analysis.segmented, caption: "Segmented leaf" },
    { raster: analysis.lesions, caption: "Lesion map" },
  ];
  frames.forEach((frame, index) => {
    const x = 40 + index * 280;
    context.fillStyle = "#fffcf6";
    context.fillRect(x, 176, 260, 200);
    blit(context, frame.raster, x + 10, 186, 240, 160);
    context.fillStyle = "#5c675e";
    context.font = "14px Outfit, sans-serif";
    context.fillText(frame.caption, x, 400);
  });

  let y = 450;
  if (!analysis.leafFound || !top) {
    context.fillStyle = "#1a2118";
    context.font = "600 28px Georgia, serif";
    context.fillText("No leaf found", 40, y);
    wrap(context, analysis.observation, 40, y + 28, 820, 22, "16px Outfit, sans-serif", "#1a2118");
  } else {
    context.fillStyle = "#5c675e";
    context.font = "14px Outfit, sans-serif";
    context.fillText(cropLabel(top.disease.crop).toUpperCase(), 40, y);
    context.fillStyle = "#1a2118";
    context.font = "600 36px Georgia, serif";
    context.fillText(top.disease.name, 40, y + 40);
    context.font = "16px Outfit, sans-serif";
    context.fillStyle = "#1e6b42";
    const confidence = `${Math.round(top.confidence * 100)}% confidence`;
    const severity = analysis.severity ? `${analysis.severity} severity` : "";
    context.fillText(`${confidence}   ·   ${severity}`, 40, y + 72);
    context.fillStyle = "#1a2118";
    y = wrap(context, analysis.observation, 40, y + 104, 820, 24, "16px Outfit, sans-serif", "#1a2118");
    y = wrap(context, top.disease.summary, 40, y + 8, 820, 24, "16px Outfit, sans-serif", "#1a2118");

    y += 28;
    context.font = "600 18px Georgia, serif";
    context.fillText("What to do", 40, y);
    y += 28;
    context.font = "16px Outfit, sans-serif";
    for (const action of top.disease.actions) {
      y = wrap(context, `•  ${action}`, 40, y, 820, 24, "16px Outfit, sans-serif", "#1a2118");
      y += 6;
    }
    y += 16;
    context.font = "600 18px Georgia, serif";
    context.fillText("Before it comes back", 40, y);
    y += 28;
    for (const tip of top.disease.prevention) {
      y = wrap(context, `•  ${tip}`, 40, y, 820, 24, "16px Outfit, sans-serif", "#1a2118");
      y += 6;
    }
    if (analysis.severity) {
      y += 8;
      y = wrap(
        context,
        severityCopy(analysis.severity, top.disease.healthy),
        40,
        y,
        820,
        22,
        "15px Outfit, sans-serif",
        "#5c675e",
      );
    }
  }

  wrap(
    context,
    "Decision support only. Confirm with a local extension officer before you spray or remove plants. Classes follow the 38 labels in the New Plant Diseases Dataset.",
    40,
    1460,
    820,
    20,
    "13px Outfit, sans-serif",
    "#5c675e",
  );

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Could not save the report.");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "fieldleaf-report.png";
  link.click();
  URL.revokeObjectURL(url);
}

function wrap(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  font: string,
  color: string,
): number {
  context.font = font;
  context.fillStyle = color;
  const words = text.split(" ");
  let line = "";
  let cursor = y;
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (context.measureText(trial).width > maxWidth && line) {
      context.fillText(line, x, cursor);
      line = word;
      cursor += lineHeight;
    } else {
      line = trial;
    }
  }
  if (line) {
    context.fillText(line, x, cursor);
    cursor += lineHeight;
  }
  return cursor;
}
