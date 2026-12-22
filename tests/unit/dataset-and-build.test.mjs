import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function readSrcDataText() {
  const dir = path.join(ROOT, "src/data");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".ts"))
    .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
    .join("\n");
}

function walkFiles(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full, exts));
    else if (exts.includes(path.extname(entry.name))) out.push(full);
  }
  return out;
}

test("źródła domenowe są wolne od dawnych błędów tłumaczeniowych LLM, błędów merytorycznych P0/P1 i cyrylicy", () => {
  const allData = readSrcDataText();

  const forbiddenTokens = [
    "Biblia Harrisowa",
    "Problem trolleybus",
    "znanych gears",
    "Rewelatio:",
    "przenoszić",
    "moczyono",
    "kopisci",
    "krótkowidów",
    "nie widano",
    "Edissonem",
    "teortyczny",
    "Federico Faginiego",
    "bezpłatwnym",
    "standardyzował",
    "tradycyjne gatekeeperów",
    "stało się „fabryka marzeń",
    // Regresje merytoryczne P0/P1
    "stutonowe",
    "Brzezinski",
    "Staniewski",
    " płk. Gwido Langera",
    "współtwórca Tarchomińskich Zakładów Farmaceutycznych",
    "na sześć lat przed odwiertem Edwina Drake",
    "przyspieszył Reformację",
  ];

  for (const bad of forbiddenTokens) {
    assert.equal(
      allData.includes(bad),
      false,
      `Wykryto niedozwolony błąd merytoryczny, językowy lub kalkę: "${bad}"`
    );
  }

  // Brak przypadkowych znaków cyrylicy w polskich tekstach
  assert.equal(/[\u0400-\u04FF]/.test(allData), false, "Wykryto znaki cyrylicy w plikach danych");
});

test("zweryfikowane poprawki P0/P1 w danych epok (trebusz, Gutenberg CMS, Apollo, Langer, Tarchomin, Bóbrka)", () => {
  const p1 = fs.readFileSync(path.join(ROOT, "src/data/epochsPart1.ts"), "utf8");
  const p2 = fs.readFileSync(path.join(ROOT, "src/data/epochsPart2.ts"), "utf8");

  assert.ok(p1.includes("stukilogramowe głazy (ok. 50–150 kg)"), "Brak poprawionej masy głazów trebusza");
  assert.ok(
    p1.includes("/artykuly-historyczne/jan-gutenberg-rewolucja-druku-ruchoma-czcionka-europa"),
    "Brak kontekstowego linku do artykułu CMS o Gutenbergu"
  );
  assert.ok(
    p1.includes("kopalnia w Bóbrce (1854) wyprzedziła o pięć lat odwiert Edwina Drake’a"),
    "Brak spójnej arytmetyki Bóbrki (1854 -> 1859 = pięć lat)"
  );
  assert.ok(p1.includes("Antykithera | Świadek Dziejów"), "seoTitle epoki 02 powinien używać polskiej pisowni Antykithera");
  assert.equal(
    /seoTitle:[^\n]*Antikythera/.test(p1),
    false,
    "seoTitle nie może zawierać anglojęzycznej pisowni Antikythera"
  );

  assert.ok(p2.includes("Werner Ryszard Kirchner"), "Brak poprawnego nazwiska Werner Ryszard Kirchner");
  assert.ok(p2.includes("Stanley Stanwyck-Stankiewicz"), "Brak poprawnego nazwiska Stanley Stanwyck-Stankiewicz");
  assert.ok(p2.includes("ppłk. Gwido Langera"), "Brak poprawnego stopnia ppłk. Gwido Langera w VII 1939");
  assert.ok(
    p2.includes("1948–1949") && p2.includes("1823") && p2.includes("Włodzimierza Kuryłowicza") && p2.includes("Tadeusza Korzybskiego"),
    "Brak doprecyzowania historii Tarchomińskich Zakładów Farmaceutycznych i penicyliny"
  );
});

test("treści, strony i komponenty używają polskich półpauz (–) zamiast długich pauz amerykańskich (—)", () => {
  const srcFiles = walkFiles(path.join(ROOT, "src"), [".ts", ".astro", ".css"]).filter(
    (f) => !f.endsWith(path.join("src", "lib", "typography.ts"))
  );
  for (const file of srcFiles) {
    const text = fs.readFileSync(file, "utf8");
    assert.equal(
      text.includes("\u2014"),
      false,
      `Wykryto długą pauzę em-dash (—) w ${path.relative(ROOT, file)} – użyj polskiej półpauzy (–)`
    );
  }
});

test("limity długości SEO (<title> <= 65 zn., <meta description> <= 160 zn.) oraz spójne Organization logo.url", () => {
  const p1 = fs.readFileSync(path.join(ROOT, "src/data/epochsPart1.ts"), "utf8");
  const p2 = fs.readFileSync(path.join(ROOT, "src/data/epochsPart2.ts"), "utf8");
  const combined = p1 + "\n" + p2;

  const titles = [...combined.matchAll(/seoTitle:\s*"([^"]+)"/g)].map((m) => m[1]);
  const descriptions = [...combined.matchAll(/seoDescription:\s*\n?\s*"([^"]+)"/g)].map((m) => m[1]);

  assert.equal(titles.length, 10, "Oczekiwano dokładnie 10 seoTitle epok");
  assert.equal(descriptions.length, 10, "Oczekiwano dokładnie 10 seoDescription epok");

  for (const t of titles) {
    assert.ok(t.length <= 65, `seoTitle przekracza 65 znaków (${t.length}): "${t}"`);
  }
  for (const d of descriptions) {
    assert.ok(d.length <= 160, `seoDescription przekracza 160 znaków (${d.length}): "${d}"`);
  }

  const indexAstro = fs.readFileSync(path.join(ROOT, "src/pages/index.astro"), "utf8");
  const hubTitle = indexAstro.match(/const pageTitle\s*=\s*\n?\s*"([^"]+)"/)?.[1] || "";
  const hubDesc = indexAstro.match(/const pageDescription\s*=\s*\n?\s*"([^"]+)"/)?.[1] || "";
  assert.ok(hubTitle.length > 0 && hubTitle.length <= 65, `Hub pageTitle poza limitem <=65 (${hubTitle.length}): "${hubTitle}"`);
  assert.ok(hubDesc.length > 0 && hubDesc.length <= 160, `Hub pageDescription poza limitem <=160 (${hubDesc.length}): "${hubDesc}"`);

  const baseLayout = fs.readFileSync(path.join(ROOT, "src/layouts/BaseLayout.astro"), "utf8");
  assert.ok(
    baseLayout.includes('url: "https://swiadek-dziejow.pl/assets/hero_bg-social.jpg"'),
    "Organization#organization logo.url musi wskazywać spójnie na https://swiadek-dziejow.pl/assets/hero_bg-social.jpg"
  );
});

test("wszystkie 10 epok zachowuje ścisłą chronologię wydarzeń (sortYear niemalejący)", () => {
  const p1 = fs.readFileSync(path.join(ROOT, "src/data/epochsPart1.ts"), "utf8");
  const p2 = fs.readFileSync(path.join(ROOT, "src/data/epochsPart2.ts"), "utf8");
  const combined = p1 + "\n" + p2;

  const blocks = combined.split(
    /\bid:\s*"(stone|ancient|medieval|industrial|electric|atomic|computer|internet|mobile|ai)"/
  );
  const foundIds = [];
  for (let i = 1; i < blocks.length; i += 2) {
    const epochId = blocks[i];
    const body = blocks[i + 1] || "";
    foundIds.push(epochId);

    const sortYears = [...body.matchAll(/sortYear:\s*(-?\d+)/g)].map((m) => Number(m[1]));
    assert.ok(sortYears.length >= 6, `Epoka ${epochId} powinna mieć co najmniej 6 wydarzeń`);

    for (let k = 1; k < sortYears.length; k++) {
      assert.ok(
        sortYears[k] >= sortYears[k - 1],
        `Naruszenie chronologii w epoce ${epochId}: ${sortYears[k - 1]} -> ${sortYears[k]}`
      );
    }
  }

  assert.deepEqual(foundIds, [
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
  ]);
});

test("wątek „Polski ślad w historii techniki” obejmuje kluczowych polskich badaczy i zabytki", () => {
  const allData = readSrcDataText();
  const requiredFiguresAndSites = [
    "Krzemionki",
    "Bronocic",
    "Biskupin",
    "Mikołaj Kopernik",
    "Poczta Królewska",
    "Ignacy Łukasiewicz",
    "Maria Skłodowska-Curie",
    "Kazimierz Prószyński",
    "Jan Czochralski",
    "Marian Rejewski",
    "Jerzy Różycki",
    "Henryk Zygalski",
    "Jacek Karpiński",
    "Jacek Jemielity",
  ];

  for (const name of requiredFiguresAndSites) {
    assert.ok(allData.includes(name), `Brak wymaganego wątku polskiego dziedzictwa: ${name}`);
  }

  const polishFlags = [...allData.matchAll(/polishTrace:\s*true/g)];
  assert.ok(
    polishFlags.length >= 18,
    `Oczekiwano >= 18 oznaczeń polishTrace: true, znaleziono ${polishFlags.length}`
  );
});

test("powiązania wideo obejmują zweryfikowane filmy kanału @swiadek_dziejow", () => {
  const allData = readSrcDataText();
  for (const ytId of [
    "ezR46U5X3jA",
    "FWnjVuw6uuk",
    "Zh_awH4L4Y8",
    "nGLbg8MyPuI",
    "nZbq2g8LZVE",
    "Bd5HwWzBNY0",
    "DEkShMN4F-A",
    "YEE7k9hQVOI",
    "B8xbY03NsbQ",
    "bOz6I_eSZhk",
  ]) {
    assert.ok(allData.includes(ytId), `Brak powiązania z filmem Świadka Dziejów: ${ytId}`);
  }
});
