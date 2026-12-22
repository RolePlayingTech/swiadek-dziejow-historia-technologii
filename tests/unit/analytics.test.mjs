import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { transformSync } from "esbuild";

const ROOT = process.cwd();

async function importTsModule(relPath) {
  const source = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  const { code } = transformSync(source, {
    loader: "ts",
    format: "esm",
    target: "es2022",
  });
  const encoded = Buffer.from(code, "utf8").toString("base64");
  return import(`data:text/javascript;base64,${encoded}`);
}

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      map.set(String(k), String(v));
    },
    removeItem: (k) => {
      map.delete(k);
    },
    clear: () => map.clear(),
  };
}

function withMockBrowser(overrides, fn) {
  const prevWindow = globalThis.window;
  const prevDocument = globalThis.document;
  const prevNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator");

  const localStorage = createMemoryStorage();
  const sessionStorage = createMemoryStorage();
  const fetchCalls = [];

  const locationUrl = new URL(
    overrides.href || "https://swiadek-dziejow.pl/historia-technologii/era-atomowa-i-kosmiczna"
  );

  const mockNav = {
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
    language: "pl-PL",
    doNotTrack: "0",
    webdriver: false,
    globalPrivacyControl: false,
    ...(overrides.navigator || {}),
  };

  const mockDoc = {
    title: "Era Atomowa i Kosmiczna – Enigma, Apollo 11 | Świadek Dziejów",
    referrer: overrides.referrer ?? "",
    querySelector: (sel) => {
      if (sel === 'meta[name="robots"]' && overrides.robots) {
        return { getAttribute: () => overrides.robots };
      }
      return null;
    },
  };

  const mockWindow = {
    location: {
      href: locationUrl.href,
      origin: locationUrl.origin,
      pathname: locationUrl.pathname,
      search: locationUrl.search,
      hash: locationUrl.hash,
    },
    localStorage,
    sessionStorage,
    screen: { width: 1440, height: 900 },
    innerWidth: 1440,
    innerHeight: 900,
    fetch: (url, init) => {
      fetchCalls.push({ url, init });
      return Promise.resolve({ ok: true, status: 202 });
    },
    ...(overrides.window || {}),
  };

  globalThis.window = mockWindow;
  globalThis.document = mockDoc;
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    writable: true,
    value: mockNav,
  });

  try {
    return fn({ mockWindow, mockDoc, mockNav, localStorage, sessionStorage, fetchCalls });
  } finally {
    if (prevWindow === undefined) delete globalThis.window;
    else globalThis.window = prevWindow;
    if (prevDocument === undefined) delete globalThis.document;
    else globalThis.document = prevDocument;
    if (prevNavigator) Object.defineProperty(globalThis, "navigator", prevNavigator);
  }
}

const ALLOWED_METRICS_KEYS = new Set([
  "host",
  "event_type",
  "path",
  "goal",
  "slug",
  "video_id",
  "placement",
  "utm_source",
  "utm_medium",
  "utm_campaign",
]);

test("analityka: ujednolicony klucz UTM i pełny reset przy wejściu z nowej kampanii", async () => {
  const analytics = await importTsModule("src/lib/analytics.ts");
  assert.equal(analytics.UTM_STORAGE_KEY, "mumro_wa_utm_swiadek-dziejow.pl");

  withMockBrowser(
    {
      href: "https://swiadek-dziejow.pl/historia-technologii?utm_source=youtube&utm_medium=video&utm_campaign=enigma2026&utm_content=desc",
    },
    ({ sessionStorage }) => {
      const first = analytics.getSessionUtms();
      assert.deepEqual(first, {
        us: "youtube",
        um: "video",
        uc: "enigma2026",
        uco: "desc",
      });
      assert.equal(
        sessionStorage.getItem("mumro_wa_utm_swiadek-dziejow.pl"),
        JSON.stringify(first)
      );

      // Nowa kampania tylko z utm_source=newsletter: musi wyczyścić stare um/uc/uco!
      window.location.search = "?utm_source=newsletter";
      const second = analytics.getSessionUtms();
      assert.deepEqual(second, { us: "newsletter" });
      assert.equal(second.um, undefined);
      assert.equal(second.uc, undefined);
      assert.equal(second.uco, undefined);

      // Wartość "direct" jest ignorowana, nie nadpisuje aktywnej kampanii
      window.location.search = "?utm_source=direct";
      const third = analytics.getSessionUtms();
      assert.deepEqual(third, { us: "newsletter" });
    }
  );
});

test("analityka: minimalizacja URL i referrera (usuwa PII/query/hash oraz ścieżkę cross-origin)", async () => {
  const analytics = await importTsModule("src/lib/analytics.ts");

  assert.equal(
    analytics.minimizeTrackingUrl(
      "https://swiadek-dziejow.pl/historia-technologii/era-ai?email=jan@example.com&token=secret&utm_source=yt&utm_campaign=ai#sekcja"
    ),
    "https://swiadek-dziejow.pl/historia-technologii/era-ai?utm_source=yt&utm_campaign=ai"
  );
  assert.equal(
    analytics.minimizeReferrer(
      "https://www.google.com/search?q=tajne+zapytanie&client=chrome",
      "https://swiadek-dziejow.pl"
    ),
    "https://www.google.com"
  );
  assert.equal(
    analytics.minimizeReferrer(
      "https://swiadek-dziejow.pl/artykuly-historyczne?q=enigma#top",
      "https://swiadek-dziejow.pl"
    ),
    "https://swiadek-dziejow.pl/artykuly-historyczne"
  );
  assert.equal(
    analytics.sanitizeAnalyticsPath("/historia-technologii/średniowiecze/../test"),
    "/historia-technologii/sredniowiecze/test"
  );
});

test("analityka: delegacja do window.sdTrack przekazuje { context } i unika podwójnej wysyłki", async () => {
  const analytics = await importTsModule("src/lib/analytics.ts");
  const sdCalls = [];

  withMockBrowser(
    {
      window: {
        sdTrack: (goal, opts) => sdCalls.push({ goal, opts }),
      },
    },
    ({ fetchCalls }) => {
      analytics.trackGoal("video_embed_play_intent", {
        context: "vid:DEkShMN4F-A_slug:era-atomowa-i-kosmiczna",
        videoId: "DEkShMN4F-A",
        placement: "epoch_era-atomowa-i-kosmiczna",
        dedupeKey: "yt_play_DEkShMN4F-A",
      });

      assert.equal(sdCalls.length, 1);
      assert.equal(sdCalls[0].goal, "video_embed_play_intent");
      assert.equal(sdCalls[0].opts.context, "vid:DEkShMN4F-A_slug:era-atomowa-i-kosmiczna");
      assert.equal(sdCalls[0].opts.videoId, "DEkShMN4F-A");
      assert.equal(sdCalls[0].opts.placement, "epoch_era-atomowa-i-kosmiczna");
      assert.equal("term" in sdCalls[0].opts, false);
      assert.equal(fetchCalls.length, 0);
    }
  );
});

test("analityka: samodzielny tryb emituje zero-PII POST /api/mumro/article-metrics i zminimalizowany GET collect.gif", async () => {
  const analytics = await importTsModule("src/lib/analytics.ts");

  withMockBrowser(
    {
      href: "https://swiadek-dziejow.pl/historia-technologii/era-atomowa-i-kosmiczna?utm_source=youtube&utm_medium=desc&email=user@example.com#hash",
      referrer: "https://www.youtube.com/watch?v=DEkShMN4F-A&t=42",
    },
    ({ fetchCalls }) => {
      analytics.trackPageview();
      analytics.trackGoal("video_embed_play_intent", {
        context: "vid:DEkShMN4F-A_slug:era-atomowa-i-kosmiczna",
        videoId: "DEkShMN4F-A",
        placement: "epoch_era-atomowa-i-kosmiczna",
      });

      const metricsCalls = fetchCalls.filter((c) => c.url === "/api/mumro/article-metrics");
      const mumroCalls = fetchCalls.filter((c) => String(c.url).includes("collect.gif"));

      assert.equal(metricsCalls.length, 2, "Oczekiwano pageview + conversion do /api/mumro/article-metrics");
      assert.equal(mumroCalls.length, 1, "Oczekiwano dokładnie jednego GET collect.gif dla konwersji");

      // Weryfikacja pageview zero-PII
      const pvBody = JSON.parse(metricsCalls[0].init.body);
      for (const k of Object.keys(pvBody)) {
        assert.ok(ALLOWED_METRICS_KEYS.has(k), `Niedozwolony klucz w pageview: ${k}`);
      }
      assert.deepEqual(pvBody, {
        host: "swiadek-dziejow.pl",
        event_type: "pageview",
        path: "/historia-technologii/era-atomowa-i-kosmiczna",
        utm_source: "youtube",
        utm_medium: "desc",
      });
      assert.equal("goal" in pvBody, false);

      // Weryfikacja conversion zero-PII
      const convBody = JSON.parse(metricsCalls[1].init.body);
      for (const k of Object.keys(convBody)) {
        assert.ok(ALLOWED_METRICS_KEYS.has(k), `Niedozwolony klucz w conversion: ${k}`);
      }
      assert.deepEqual(convBody, {
        host: "swiadek-dziejow.pl",
        event_type: "conversion",
        path: "/historia-technologii/era-atomowa-i-kosmiczna",
        goal: "video_embed_play_intent",
        video_id: "DEkShMN4F-A",
        placement: "epoch_era-atomowa-i-kosmiczna",
        utm_source: "youtube",
        utm_medium: "desc",
      });

      // Weryfikacja minimalizacji Mumro GET collect.gif
      const mumroUrl = new URL(mumroCalls[0].url);
      assert.equal(mumroUrl.searchParams.get("et"), "conversion");
      assert.equal(mumroUrl.searchParams.get("goal"), "video_embed_play_intent");
      assert.equal(
        mumroUrl.searchParams.get("u"),
        "https://swiadek-dziejow.pl/historia-technologii/era-atomowa-i-kosmiczna?utm_source=youtube&utm_medium=desc"
      );
      assert.equal(mumroUrl.searchParams.get("r"), "https://www.youtube.com");
      assert.equal(mumroUrl.toString().includes("user@example.com"), false);
    }
  );
});

test("analityka: GPC / DNT / noindex całkowicie blokują wysyłkę (nawet przy fladze E2E)", async () => {
  const analytics = await importTsModule("src/lib/analytics.ts");

  for (const privacyCase of [
    { navigator: { globalPrivacyControl: true }, window: { __SWIADEK_E2E_ANALYTICS_TEST__: true } },
    { window: { globalPrivacyControl: true, __SWIADEK_E2E_ANALYTICS_TEST__: true } },
    { navigator: { doNotTrack: "1" }, window: { __SWIADEK_E2E_ANALYTICS_TEST__: true } },
  ]) {
    withMockBrowser(privacyCase, ({ fetchCalls }) => {
      analytics.trackPageview();
      analytics.trackGoal("tech_epoch_milestone", { context: "test" });
      assert.equal(fetchCalls.length, 0, "Sygnał prywatności DNT/GPC musi zatrzymać 100% żądań");
    });
  }

  // Strony noindex (np. 404) nigdy nie wysyłają pageview
  withMockBrowser({ robots: "noindex, follow" }, ({ fetchCalls }) => {
    analytics.trackPageview();
    assert.equal(fetchCalls.length, 0, "Strona noindex nie może wysyłać pageview");
  });
});

test("typografia: bindPolishOrphans wiąże spójniki oraz skróty ppłk. i kg", async () => {
  const { bindPolishOrphans } = await importTsModule("src/lib/typography.ts");
  assert.equal(bindPolishOrphans("pod kierunkiem ppłk. Gwido Langera"), "pod kierunkiem ppłk.\u00A0Gwido Langera");
  assert.equal(bindPolishOrphans("ok. 50–150 kg z udziałem"), "ok.\u00A050–150\u00A0kg z\u00A0udziałem");
});
