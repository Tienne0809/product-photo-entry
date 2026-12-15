import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic entry program: writes a product photo prompt formula
// plus one filled example to /output/entry.txt, falling back to
// ./output/entry.txt when /output is not writable (local runs).
// No input, no network, no randomness.
const entry = `FORMULA: [product+material/color], [angle], on [surface/background], [light: source+direction+softness], [lens+f-stop], [palette+style/mood], rule-of-thirds, negative space for copy, grounded soft shadow, sharp label focus, true color; no text, hands, watermark, distortion, clutter.
EXAMPLE: Matte-black ceramic mug, 45-degree hero angle, on wet slate, soft window light from left, 85mm f/2.8, charcoal-and-amber premium minimal style, rule-of-thirds, copy space right, grounded soft shadow, steam wisp, sharp logo focus, true color; no text, hands, watermark, distortion.`;

function writeTo(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
}

try {
  writeTo("/output");
} catch {
  writeTo(join(process.cwd(), "output"));
}
