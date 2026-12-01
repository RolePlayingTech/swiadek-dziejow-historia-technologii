/**
 * Pierwszostronny, bezciasteczkowy moduł konwersji analitycznych ekosystemu Świadek Dziejów
 * zgodny ze specyfikacją Mumro (`wa_DRu7oiXMoXiW117JsnANN4fb`, `GET /collect.gif?et=conversion`).
 *
 * Kluczowe gwarancje:
 * 1. Używa wyłącznie żądań `GET` (`fetch` z `mode: "no-cors", keepalive: true, credentials: "omit"`
 *    oraz fallbacku `new Image(1, 1)`), nigdy `navigator.sendBeacon` (`POST` -> `405`).
 * 2. Przekazuje `et=conversion&goal=<goal_key>`, dzięki czemu konwersje nie zawyżają `pageviews`
 *    ani nie zniekształcają współczynnika odrzuceń (`bounce_rate_pct`).
 * 3. Pomija roboty indeksujące, `navigator.webdriver` (z wyjątkiem flagi testowej
 *    `window.__SWIADEK_E2E_ANALYTICS_TEST__ === true`) oraz sygnały `DNT` / `GPC`.
 * 4. Jeśli na stronie obecny jest globalny helper `window.sdTrack` (`/assets/sd-analytics.js`),
 *    deleguje wywołanie bezpośrednio do niego, unikając podwójnej emisji.
 */

export const MUMRO_PROJECT_ID = "wa_DRu7oiXMoXiW117JsnANN4fb";
export const MUMRO_SCRIPT_SRC = `https://app.mumro.io/api/website-analytics/script.js?p=${MUMRO_PROJECT_ID}`;
export const MUMRO_COLLECT_ENDPOINT = "https://app.mumro.io/api/website-analytics/collect.gif";

export type CanonicalGoalKey =
  | "tech_epoch_milestone"
  | "video_embed_play_intent"
  | "outbound_youtube_click"
  | "outbound_source_click"
  | "eco_cross_nav"
  | "social_outbound_click";

export interface TrackGoalOptions {
  /** Zwięzły token kontekstowy zgodny z `^[A-Za-z0-9_.:/-]+$` zapisywany w `ut` (`utm_term`). */
  term?: string;
  /** Opcjonalny klucz deduplikacji w ramach bieżącej sesji. */
  dedupeKey?: string;
}

declare global {
  interface Window {
    __SWIADEK_E2E_ANALYTICS_TEST__?: boolean;
    sdTrack?: (goal: string, opts?: { term?: string; dedupeKey?: string }) => void;
    __sdTechAnalyticsEvents?: Array<{
      goal: CanonicalGoalKey;
      term: string;
      ts: number;
    }>;
  }
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

const BOT_UA_RE = /bot|crawler|spider|headlesschrome|lighthouse|gtmetrix|pagespeed/i;
const SAFE_TOKEN_RE = /[^A-Za-z0-9_.:/-]+/g;

export function sanitizeAnalyticsToken(raw: string, maxLen = 150): string {
  return String(raw || "")
    .trim()
    .replace(SAFE_TOKEN_RE, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, maxLen);
}

function shouldSkipTracking(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return true;
  if (window.__SWIADEK_E2E_ANALYTICS_TEST__ === true) return false;
  if (navigator.webdriver === true) return true;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return true;
  if (BOT_UA_RE.test(navigator.userAgent || "")) return true;
  return false;
}

function getOrCreateStorageId(storage: Storage | null, key: string): string {
  try {
    if (!storage) return "";
    const existing = storage.getItem(key);
    if (existing) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    storage.setItem(key, generated);
    return generated;
  } catch {
    return "";
  }
}

function getSessionUtms(): Record<string, string> {
  const key = `mumro_wa_utm_${MUMRO_PROJECT_ID}`;
  try {
    const params = new URLSearchParams(window.location.search);
    const current: Record<string, string> = {};
    const map: Array<[string, string]> = [
      ["utm_source", "us"],
      ["utm_medium", "um"],
      ["utm_campaign", "uc"],
      ["utm_content", "uco"],
    ];
    for (const [full, short] of map) {
      const val = params.get(full);
      if (val) current[short] = sanitizeAnalyticsToken(val, 120);
    }
    if (Object.keys(current).length > 0) {
      window.sessionStorage.setItem(key, JSON.stringify(current));
      return current;
    }
    const stored = window.sessionStorage.getItem(key);
    return stored ? (JSON.parse(stored) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function isDuplicateInSession(dedupeKey?: string): boolean {
  if (!dedupeKey) return false;
  const fullKey = `sd_goal_once_${sanitizeAnalyticsToken(dedupeKey, 100)}`;
  try {
    if (window.sessionStorage.getItem(fullKey) === "1") return true;
    window.sessionStorage.setItem(fullKey, "1");
    return false;
  } catch {
    return false;
  }
}

export function trackGoal(goal: CanonicalGoalKey, options: TrackGoalOptions = {}): void {
  if (typeof window === "undefined") return;
  const term = sanitizeAnalyticsToken(options.term || "historia-technologii", 150);

  if (!Array.isArray(window.__sdTechAnalyticsEvents)) {
    window.__sdTechAnalyticsEvents = [];
  }
  if (window.__sdTechAnalyticsEvents.length < 200) {
    window.__sdTechAnalyticsEvents.push({ goal, term, ts: Date.now() });
  }

  if (shouldSkipTracking()) return;
  if (isDuplicateInSession(options.dedupeKey)) return;

  if (typeof window.sdTrack === "function") {
    try {
      window.sdTrack(goal, { term, dedupeKey: options.dedupeKey });
      return;
    } catch {
      // Przechodzimy do bezpośredniej wysyłki GET collect.gif.
    }
  }

  try {
    const vid = getOrCreateStorageId(window.localStorage, `mumro_wa_vid_${MUMRO_PROJECT_ID}`);
    const sid = getOrCreateStorageId(window.sessionStorage, `mumro_wa_sid_${MUMRO_PROJECT_ID}`);
    const utms = getSessionUtms();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

    const q = new URLSearchParams({
      p: MUMRO_PROJECT_ID,
      et: "conversion",
      goal,
      u: window.location.href.slice(0, 2000),
      r: (document.referrer || "").slice(0, 1000),
      t: `[${goal}] ${term} | ${document.title}`.slice(0, 480),
      ut: term,
      lang: (navigator.language || "pl-PL").slice(0, 32),
      tz: tz.slice(0, 64),
      sw: String(window.screen?.width || window.innerWidth || 0),
      sh: String(window.screen?.height || window.innerHeight || 0),
      _: String(Date.now()),
    });
    if (vid) q.set("vid", vid);
    if (sid) q.set("sid", sid);
    for (const [k, v] of Object.entries(utms)) {
      if (v) q.set(k, v);
    }

    const url = `${MUMRO_COLLECT_ENDPOINT}?${q.toString()}`;
    if (typeof window.fetch === "function") {
      window
        .fetch(url, {
          method: "GET",
          mode: "no-cors",
          keepalive: true,
          credentials: "omit",
        })
        .catch(() => {
          const img = new Image(1, 1);
          img.src = url;
        });
    } else {
      const img = new Image(1, 1);
      img.src = url;
    }
  } catch {
    // Analityka nigdy nie zakłóca działania interfejsu.
  }
}
