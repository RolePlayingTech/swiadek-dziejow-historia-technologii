#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const DIST = path.resolve(process.cwd(), "dist");

const SLUGS = [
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

const EPOCH_IDS = [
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

if (!fs.existsSync(path.join(DIST, "index.html"))) {
  console.error("[postbuild-verify] Missing dist/index.html");
  process.exit(1);
}

// Create directory index copies (dist/<slug>/index.html) alongside dist/<slug>.html
// so both /historia-technologii/<slug> and /historia-technologii/<slug>/ resolve cleanly
for (const slug of SLUGS) {
  const flatHtml = path.join(DIST, `${slug}.html`);
  if (!fs.existsSync(flatHtml)) {
    console.error(`[postbuild-verify] Missing epoch HTML: dist/${slug}.html`);
    process.exit(1);
  }
  const dirIndex = path.join(DIST, slug, "index.html");
  fs.mkdirSync(path.dirname(dirIndex), { recursive: true });
  fs.copyFileSync(flatHtml, dirIndex);
}

// Verify hub index.html
const indexHtml = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
for (const id of EPOCH_IDS) {
  if (!indexHtml.includes(`id="epoch-${id}"`)) {
    console.error(`[postbuild-verify] Hub missing anchor id="epoch-${id}"`);
    process.exit(1);
  }
}
for (const token of [
  "https://swiadek-dziejow.pl/historia-technologii",
  "wa_DRu7oiXMoXiW117JsnANN4fb",
  "CollectionPage",
  "Marian Rejewski",
  "Jan Czochralski",
  "Ignacy Łukasiewicz",
  "Maria Skłodowska-Curie",
  "Drzewo Zależności Wynalazków",
  "Quiz Inżyniera Dziejów",
]) {
  if (!indexHtml.includes(token)) {
    console.error(`[postbuild-verify] Hub HTML missing required token: ${token}`);
    process.exit(1);
  }
}

// Verify 404.html contract
const html404 = fs.readFileSync(path.join(DIST, "404.html"), "utf8");
if (!html404.includes("noindex")) {
  console.error("[postbuild-verify] 404.html missing noindex meta tag");
  process.exit(1);
}
if (html404.includes('rel="canonical"')) {
  console.error("[postbuild-verify] 404.html must NOT contain rel=\"canonical\"");
  process.exit(1);
}
if (html404.includes("wa_DRu7oiXMoXiW117JsnANN4fb")) {
  console.error("[postbuild-verify] 404.html must NOT load Mumro analytics script");
  process.exit(1);
}

// Verify sitemap.xml
const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
if (!sitemap.includes("<loc>https://swiadek-dziejow.pl/historia-technologii</loc>")) {
  console.error("[postbuild-verify] sitemap.xml missing hub URL");
  process.exit(1);
}
for (const slug of SLUGS) {
  if (!sitemap.includes(`<loc>https://swiadek-dziejow.pl/historia-technologii/${slug}</loc>`)) {
    console.error(`[postbuild-verify] sitemap.xml missing epoch URL: ${slug}`);
    process.exit(1);
  }
}

// Measure JS & CSS bundle weight in dist/_astro/
const astroDir = path.join(DIST, "_astro");
let rawJs = 0,
  gzJs = 0,
  rawCss = 0,
  gzCss = 0;

if (fs.existsSync(astroDir)) {
  for (const f of fs.readdirSync(astroDir)) {
    const buf = fs.readFileSync(path.join(astroDir, f));
    const gz = zlib.gzipSync(buf, { level: 6 }).length;
    if (f.endsWith(".js")) {
      rawJs += buf.length;
      gzJs += gz;
    } else if (f.endsWith(".css")) {
      rawCss += buf.length;
      gzCss += gz;
    }
  }
}

if (gzJs > 50 * 1024) {
  console.error(`[postbuild-verify] Gzipped JS (${gzJs} B) exceeds 50 KB budget!`);
  process.exit(1);
}

console.log(
  `[postbuild-verify] OK | Pages: 12 (hub + 10 epochs + 404) + sitemap.xml | JS: ${rawJs} B raw (${gzJs} B gzip) | CSS: ${rawCss} B raw (${gzCss} B gzip)`
);
