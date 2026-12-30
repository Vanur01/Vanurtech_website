import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "public", "images");

const jobs = [
  { in: "home/Screenshot 2026-12-26 132853.png", out: "home/cayana-home.webp", w: 1200 },
  { in: "home/Screenshot 2026-12-26 132938.png", out: "home/dwelling-home.webp", w: 1200 },
  { in: "home/Screenshot 2026-12-26 133103.png", out: "home/glassforce-home.webp", w: 1200 },
  { in: "home/Screenshot 2026-12-26 133908.png", out: "home/assetmach-home.webp", w: 1200 },
  { in: "prjtImages/prj7.png", out: "prjtImages/prj7.webp", w: 900 },
  { in: "prjtImages/prj9.png", out: "prjtImages/prj9.webp", w: 900 },
  { in: "prjtImages/prj10.png", out: "prjtImages/prj10.webp", w: 900 },
  { in: "prjtImages/prj11.png", out: "prjtImages/prj11.webp", w: 900 },
  { in: "prjtImages/prj6.png", out: "prjtImages/prj6.webp", w: 900 },
];

for (const job of jobs) {
  const input = path.join(root, job.in);
  const output = path.join(root, job.out);
  await mkdir(path.dirname(output), { recursive: true });
  const meta = await sharp(input)
    .resize({ width: job.w, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(output);
  console.log(`${job.out}: ${Math.round(meta.size / 1024)} KB`);
}