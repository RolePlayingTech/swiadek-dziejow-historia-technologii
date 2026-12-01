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

test("źródła domenowe są wolne od dawnych błędów tłumaczeniowych LLM, literówek i znaków cyrylicy", () => {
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
  ];

  for (const bad of forbiddenTokens) {
    assert.equal(
      allData.includes(bad),
      false,
      `Wykryto niedozwolony historyczny błąd lub kalkę językową: "${bad}"`
    );
  }

  // Brak przypadkowych znaków cyrylicy w polskich tekstach
  assert.equal(/[\u0400-\u04FF]/.test(allData), false, "Wykryto znaki cyrylicy w plikach danych");
});

test("wszystkie 10 epok zachowuje ścisłą chronologię wydarzeń (sortYear niemalejący)", () => {
  const p1 = fs.readFileSync(path.join(ROOT, "src/data/epochsPart1.ts"), "utf8");
  const p2 = fs.readFileSync(path.join(ROOT, "src/data/epochsPart2.ts"), "utf8");
  const combined = p1 + "\n" + p2;

  // Wyodrębnij bloki poszczególnych epok po polu id: "..."
  const blocks = combined.split(/\bid:\s*"(stone|ancient|medieval|industrial|electric|atomic|computer|internet|mobile|ai)"/);
  // blocks = [prefix, id1, body1, id2, body2, ...]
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
  assert.ok(polishFlags.length >= 18, `Oczekiwano >= 18 oznaczeń polishTrace: true, znaleziono ${polishFlags.length}`);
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
