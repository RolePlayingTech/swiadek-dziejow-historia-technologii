#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PUB = path.resolve(process.cwd(), "public");

const FORBIDDEN_BOILERPLATE = [
  "vercel.svg",
  "next.svg",
  "globe.svg",
  "window.svg",
  "file.svg",
];

const EXPECTED_EPOCHS = [
  "stone",
  "ancient",
  "medieval",
  "industrial",
  "electric",
  "atomic",
  "computer",
  "internet",
  "mobile",
  "ai",
];

const EXPECTED_SLUGS = [
  "kamien-i-ogien",
  "starozytne-cywilizacje",
  "sredniowiecze-i-renesans",
  "rewolucja-przemyslowa",
  "era-elektrycznosci",
  "era-atomowa-i-kosmiczna",
  "rewolucja-komputerowa",
  "era-internetu",
  "era-mobilna-i-chmury",
  "era-ai",
];

const errors = [];

for (const bad of FORBIDDEN_BOILERPLATE) {
  if (fs.existsSync(path.join(PUB, bad))) {
    errors.push(`Forbidden boilerplate file present: public/${bad}`);
  }
}

// Verify zero .png files disguised as JPEGs anywhere in public/
function checkDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      checkDir(full);
      continue;
    }
    const buf = fs.readFileSync(full);
    if (entry.name.endsWith(".png") && !(buf[0] === 0x89 && buf[1] === 0x50)) {
      errors.push(`Mismatched binary header in PNG file: ${path.relative(PUB, full)}`);
    }
    if (entry.name.endsWith(".webp") && !(buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP")) {
      errors.push(`Invalid WebP header in: ${path.relative(PUB, full)}`);
    }
    if (entry.name.endsWith(".jpg") && !(buf[0] === 0xff && buf[1] === 0xd8)) {
      errors.push(`Invalid JPEG header in: ${path.relative(PUB, full)}`);
    }
  }
}
checkDir(PUB);

for (const id of EXPECTED_EPOCHS) {
  const p = path.join(PUB, "images/epochs", `${id}.webp`);
  if (!fs.existsSync(p)) {
    errors.push(`Missing epoch WebP: images/epochs/${id}.webp`);
  } else {
    const meta = await sharp(p).metadata();
    if (meta.format !== "webp" || (meta.width ?? 0) < 600) {
      errors.push(`Invalid epoch WebP dimensions/format for ${id}.webp: ${JSON.stringify(meta)}`);
    }
  }
}

const ogPaths = [
  "og-historia-technologii.jpg",
  "shell/og-historia-technologii.jpg",
  ...EXPECTED_SLUGS.map((s) => `images/og/${s}.jpg`),
];

for (const rel of ogPaths) {
  const p = path.join(PUB, rel);
  if (!fs.existsSync(p)) {
    errors.push(`Missing OpenGraph card: public/${rel}`);
  } else {
    const meta = await sharp(p).metadata();
    if (meta.format !== "jpeg" || meta.width !== 1200 || meta.height !== 630) {
      errors.push(
        `OpenGraph card public/${rel} must be 1200x630 JPEG, got ${meta.format} ${meta.width}x${meta.height}`
      );
    }
  }
}

if (errors.length > 0) {
  console.error(`[validate-media] FAILED (${errors.length} issues):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `[validate-media] OK (${EXPECTED_EPOCHS.length} WebP artworks + ${ogPaths.length} 1200x630 OG cards verified).`
);
