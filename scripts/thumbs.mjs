// Makes the small picture shown on each closed project from the full one: npm run thumbs
import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const pictures = join(import.meta.dirname, "..", "public", "projects");
const thumbs = join(pictures, "thumbs");
await mkdir(thumbs, { recursive: true });
for (const file of (await readdir(pictures)).filter((name) => name.endsWith(".webp"))) {
  // Shown at up to 480px wide, so 800px stays sharp on phones and high-resolution screens
  await sharp(join(pictures, file)).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(thumbs, file));
}
