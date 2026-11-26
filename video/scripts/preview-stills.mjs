// Renders a few half-size stills of a composition, to check scenes without a full render.
// Usage: node scripts/preview-stills.mjs PakistanAd 150 315 490 ...
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const [id = "PakistanAd", ...frames] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id });

for (const f of frames.map(Number)) {
  const output = path.resolve(`out/preview-${id}-${String(f).padStart(4, "0")}.png`);
  await renderStill({ serveUrl, composition, frame: f, output, scale: 0.5 });
  console.log("rendered", output);
}
