import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const publicDir = path.resolve("public");
const widths = [480, 768, 1200, 1920];
let count = 0;
let originalBytes = 0;
let outputBytes = 0;

async function* walk(dir) {
  for (const item of await readdir(dir, { withFileTypes: true })) {
    if (item.isDirectory() && item.name === "optimized") continue;
    const full = path.join(dir, item.name);
    if (item.isDirectory()) yield* walk(full);
    else if (item.isFile() && /\.webp$/i.test(item.name)) yield full;
  }
}

for await (const source of walk(publicDir)) {
  const rel = path.relative(publicDir, source);
  const stem = rel.replace(/\.webp$/i, "");
  originalBytes += (await stat(source)).size;
  for (const width of widths) {
    const destination = path.join(publicDir, "optimized", stem + "-w" + width + ".webp");
    await mkdir(path.dirname(destination), { recursive: true });
    await sharp(source).rotate().resize({ width, withoutEnlargement: true })
      .webp({ quality: width < 1200 ? 73 : 79, alphaQuality: 90, effort: 5 })
      .toFile(destination);
    outputBytes += (await stat(destination)).size;
    count++;
  }
}
console.log("Prepared " + count + " WebP variants (" + (originalBytes / 1e6).toFixed(2) + " MB originals -> " + (outputBytes / 1e6).toFixed(2) + " MB variants).");
