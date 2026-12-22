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
  "https://swiadek-dziejow.pl/assets/hero_bg-social.jpg",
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

// Verify SEO lengths, Polish en-dashes, Organization logo and factual invariants across all 12 built HTML files
const ALL_HTML_FILES = ["index.html", "404.html", ...SLUGS.map((s) => `${s}.html`)];
for (const rel of ALL_HTML_FILES) {
  const html = fs.readFileSync(path.join(DIST, rel), "utf8");
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    console.error(`[postbuild-verify] Missing <title> in dist/${rel}`);
    process.exit(1);
  }
  const titleText = titleMatch[1].trim();
  if (titleText.length > 65) {
    console.error(
      `[postbuild-verify] <title> too long (${titleText.length} > 65) in dist/${rel}: "${titleText}"`
    );
    process.exit(1);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!descMatch) {
    console.error(`[postbuild-verify] Missing meta description in dist/${rel}`);
    process.exit(1);
  }
  const descText = descMatch[1].trim();
  if (descText.length > 160) {
    console.error(
      `[postbuild-verify] Meta description too long (${descText.length} > 160) in dist/${rel}: "${descText}"`
    );
    process.exit(1);
  }

  if (html.includes("\u2014")) {
    console.error(`[postbuild-verify] Found disallowed em-dash (\u2014) in dist/${rel}`);
    process.exit(1);
  }
  for (const forbidden of ["stutonowe", "Brzezinski", "Staniewski", " płk. Gwido Langera", " płk.\u00A0Gwido Langera"]) {
    if (html.includes(forbidden)) {
      console.error(`[postbuild-verify] Found forbidden factual regression "${forbidden}" in dist/${rel}`);
      process.exit(1);
    }
  }
}

const medievalHtml = fs.readFileSync(path.join(DIST, "sredniowiecze-i-renesans.html"), "utf8");
if (!medievalHtml.includes("/artykuly-historyczne/jan-gutenberg-rewolucja-druku-ruchoma-czcionka-europa")) {
  console.error("[postbuild-verify] sredniowiecze-i-renesans.html missing verified Gutenberg CMS article link");
  process.exit(1);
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
