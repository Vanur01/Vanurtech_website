import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const uiDir = path.join(root, "src", "components", "ui");

const expected = {
  "comet-card.tsx": ["CometCard"],
  "timeline.tsx": ["Timeline"],
  "sparkles.tsx": ["SparklesCore"],
  "hero-parallax.tsx": ["HeroParallax", "Header", "ProductCard"],
  "3d-marquee.tsx": ["ThreeDMarquee"],
  "animated-testimonials.tsx": ["AnimatedTestimonials"],
};

let failed = false;
for (const [file, exports] of Object.entries(expected)) {
  const full = path.join(uiDir, file);
  const src = fs.readFileSync(full, "utf8");
  for (const name of exports) {
    const re = new RegExp(`export\\s+(const|function)\\s+${name}\\b`);
    if (!re.test(src)) {
      console.error(`MISSING export ${name} in ${file}`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log("UI exports OK");