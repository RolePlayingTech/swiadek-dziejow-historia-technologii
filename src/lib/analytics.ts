/**
 * Pierwszostronny, bezciasteczkowy moduł analityczny ekosystemu Świadek Dziejów
 * zgodny ze specyfikacją Mumro (`wa_DRu7oiXMoXiW117JsnANN4fb`, `GET /collect.gif?et=conversion`)
 * oraz ścisłym zero-PII kontraktem `POST /api/mumro/article-metrics`.
 *
 * Kluczowe gwarancje:
 * 1. Używa wyłącznie żądań `GET` do Mumro (`fetch` z `mode: "no-cors", keepalive: true, credentials: "omit"`
 *    oraz fallbacku `new Image(1, 1)`), nigdy `navigator.sendBeacon` (`POST` -> `405`).
 * 2. Przekazuje `et=conversion&goal=<goal_key>`, dzięki czemu konwersje nie zawyżają `pageviews`
 *    ani nie zniekształcają współczynnika odrzuceń (`bounce_rate_pct`).
 * 3. Zawsze respektuje sygnały prywatności `DNT` i `GPC` (`navigator.globalPrivacyControl` oraz
 *    `window.globalPrivacyControl`), a także pomija roboty indeksujące i `navigator.webdriver`.
 * 4. Minimalizuje przesyłane adresy URL (`u` bez obcych parametrów query i hasha, `r` bez query/hasha
 *    i sprowadzone do samego `origin` przy cross-origin) oraz ujednolica klucz UTM w `sessionStorage`
 *    do `mumro_wa_utm_swiadek-dziejow.pl` z pełnym resetem przy wejściu z nowej kampanii.
 * 5. Jeśli obecny jest globalny helper `window.sdTrack` (`/assets/sd-analytics.js`), deleguje
 *    wywołanie z `{ context, placement, videoId, dedupeKey, keepalive }`, unikając podwójnej emisji.
 */

export const MUMRO_PROJECT_ID = "wa_DRu7oiXMoXiW117JsnANN4fb";
export const MUMRO_SCRIPT_SRC = `https://app.mumro.io/api/website-analytics/script.js?p=${MUMRO_PROJECT_ID}`;
export const MUMRO_COLLECT_ENDPOINT = "https://app.mumro.io/api/website-analytics/collect.gif";
export const ANALYTICS_HOST = "swiadek-dziejow.pl";
export const UTM_STORAGE_KEY = `mumro_wa_utm_${ANALYTICS_HOST}`;
export const FIRST_PARTY_METRICS_ENDPOINT = "/api/mumro/article-metrics";

export type CanonicalGoalKey =
  | "tech_epoch_milestone"
  | "video_embed_play_intent"
  | "outbound_youtube_click"
  | "outbound_source_click"
  | "eco_cross_nav"
  | "social_outbound_click";

const ALLOWED_GOALS = new Set<CanonicalGoalKey>([
  "tech_epoch_milestone",
  "video_embed_play_intent",
  "outbound_youtube_click",
  "outbound_source_click",
  "eco_cross_nav",
  "social_outbound_click",
]);

export interface TrackGoalOptions {
  /** Zwięzły token kontekstowy zgodny z `^[A-Za-z0-9_.:/-]+$` zapisywany w `ut` (`utm_term`). */
  context?: string;
  /** Alias wstecznej kompatybilności dla `context`. */
  term?: string;
  /** Opcjonalny identyfikator miejsca konwersji (1–80 zn., `^[A-Za-z0-9_.:/-]+$`). */
  placement?: string;
  /** Opcjonalny identyfikator wideo YouTube (2–32 zn., `^[A-Za-z0-9_-]+$`). */
  videoId?: string;
  /** Opcjonalny slug artykułu (1–220 zn., `^[a-z0-9-]+$`). */
  slug?: string;
  /** Opcjonalny klucz deduplikacji w ramach bieżącej sesji. */
  dedupeKey?: string;
  /** Czy użyć `keepalive` (zalecane przy kliknięciach nawigacyjnych). */
  keepalive?: boolean;
}

export interface SdTrackPayload {
  context?: string;
  placement?: string;
  videoId?: string;
  slug?: string;
  dedupeKey?: string;
  keepalive?: boolean;
}

export interface FirstPartyMetricsPayload {
  host: typeof ANALYTICS_HOST;
  event_type: "pageview" | "conversion";
  path: string;
  goal?: CanonicalGoalKey;
  slug?: string;
  video_id?: string;
  placement?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

export interface SessionUtms {
  us?: string;
  um?: string;
  uc?: string;
  uco?: string;
  ut?: string;
}

declare global {
  interface Window {
    __SWIADEK_E2E_ANALYTICS_TEST__?: boolean;
    __SWIADEK_METRICS_URL__?: string;
    globalPrivacyControl?: boolean;
    SwiadekAnalytics?: {
      trackGoal?: (goal: string, opts?: SdTrackPayload) => void;
      trackPageview?: (path?: string, title?: string) => void;
    };
    sdTrack?: (goal: string, opts?: SdTrackPayload) => void;
    __sdTechAnalyticsEvents?: Array<{
      goal: CanonicalGoalKey;
      context: string;
      term: string;
      placement?: string;
      videoId?: string;
      ts: number;
    }>;
  }
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

const BOT_UA_RE =
  /bot|crawler|spider|slurp|headlesschrome|lighthouse|gtmetrix|pagespeed|facebookexternalhit|meta-externalagent|gptbot|claudebot|ahrefsbot|semrushbot/i;
const SAFE_TOKEN_RE = /[^A-Za-z0-9_.:/-]+/g;
const VIDEO_ID_RE = /^[A-Za-z0-9_-]{2,32}$/;
const SLUG_RE = /^[a-z0-9-]{1,220}$/;

const POLISH_CHAR_MAP: Record<string, string> = {
  ą: "a",
  ć: "c",
  ę: "e",
  ł: "l",
  ń: "n",
  ó: "o",
  ś: "s",
  ź: "z",
  ż: "z",
  Ą: "A",
  Ć: "C",
  Ę: "E",
  Ł: "L",
  Ń: "N",
  Ó: "O",
  Ś: "S",
  Ź: "Z",
  Ż: "Z",
};

function foldPolishChars(raw: string): string {
  return String(raw || "").replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (ch) => POLISH_CHAR_MAP[ch] || ch);
}

export function sanitizeAnalyticsToken(raw: string, maxLen = 150): string {
  return foldPolishChars(raw)
    .trim()
    .replace(SAFE_TOKEN_RE, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, maxLen);
}

export function sanitizeAnalyticsPath(rawPath: string): string {
  const cleaned = foldPolishChars(rawPath)
    .trim()
    .replace(/[^A-Za-z0-9_./-]+/g, "")
    .replace(/\.{2,}/g, "")
    .replace(/\/{2,}/g, "/")
    .replace(/^\/+/, "");
  return `/${cleaned.slice(0, 239)}`;
}

export function minimizeTrackingUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl, `https://${ANALYTICS_HOST}`);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
    const kept = new URLSearchParams();
    const allowlist: Array<[string, number]> = [
      ["utm_source", 120],
      ["utm_medium", 120],
      ["utm_campaign", 160],
      ["utm_term", 160],
      ["utm_content", 160],
    ];
    for (const [key, lim] of allowlist) {
      const val = parsed.searchParams.get(key);
      if (!val) continue;
      const clean = sanitizeAnalyticsToken(val, lim);
      if (clean && clean.toLowerCase() !== "direct") {
        kept.set(key, clean);
      }
    }
    const qs = kept.toString();
    const safePath = sanitizeAnalyticsPath(parsed.pathname);
    return `${parsed.origin}${safePath}${qs ? `?${qs}` : ""}`.slice(0, 2000);
  } catch {
    return "";
  }
}

export function minimizeReferrer(rawRef: string, currentOrigin = ""): string {
  if (!rawRef) return "";
  try {
    const parsed = new URL(rawRef);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
    if (currentOrigin && parsed.origin === currentOrigin) {
      return `${parsed.origin}${sanitizeAnalyticsPath(parsed.pathname)}`.slice(0, 1000);
    }
    return parsed.origin.slice(0, 1000);
  } catch {
    return "";
  }
}

export function shouldSkipTracking(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return true;
  if (
    navigator.doNotTrack === "1" ||
    navigator.globalPrivacyControl === true ||
    window.globalPrivacyControl === true
  ) {
    return true;
  }
  if (window.__SWIADEK_E2E_ANALYTICS_TEST__ === true) return false;
  if (navigator.webdriver === true) return true;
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

export function getSessionUtms(): SessionUtms {
  if (typeof window === "undefined") return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const fresh: SessionUtms = {};
    const map: Array<[string, keyof SessionUtms, number]> = [
      ["utm_source", "us", 120],
      ["utm_medium", "um", 120],
      ["utm_campaign", "uc", 160],
      ["utm_content", "uco", 160],
      ["utm_term", "ut", 160],
    ];
    for (const [full, short, lim] of map) {
      const val = params.get(full);
      if (!val) continue;
      const clean = sanitizeAnalyticsToken(val, lim);
      if (clean && clean.toLowerCase() !== "direct") {
        fresh[short] = clean;
      }
    }
    if (Object.keys(fresh).length > 0) {
      // Pełny reset poprzedniej kampanii przy wejściu z nowymi parametrami UTM.
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const storedRaw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!storedRaw) return {};
    const parsed = JSON.parse(storedRaw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const restored: SessionUtms = {};
    for (const [, short, lim] of map) {
      const raw = parsed[short];
      if (typeof raw === "string") {
        const clean = sanitizeAnalyticsToken(raw, lim);
        if (clean && clean.toLowerCase() !== "direct") {
          restored[short] = clean;
        }
      }
    }
    return restored;
  } catch {
    return {};
  }
}

export function buildFirstPartyMetricsPayload(
  eventType: "pageview" | "conversion",
  opts: {
    path?: string;
    goal?: CanonicalGoalKey;
    slug?: string;
    videoId?: string;
    placement?: string;
    utms?: SessionUtms;
  } = {}
): FirstPartyMetricsPayload | null {
  if (eventType === "conversion" && (!opts.goal || !ALLOWED_GOALS.has(opts.goal))) {
    return null;
  }
  const path = sanitizeAnalyticsPath(opts.path || "/");
  const payload: FirstPartyMetricsPayload = {
    host: ANALYTICS_HOST,
    event_type: eventType,
    path,
  };
  if (eventType === "conversion" && opts.goal) {
    payload.goal = opts.goal;
  }
  const cleanSlug = opts.slug
    ? foldPolishChars(opts.slug)
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "")
        .slice(0, 220)
    : "";
  if (cleanSlug && SLUG_RE.test(cleanSlug)) {
    payload.slug = cleanSlug;
  }
  const cleanVideoId = opts.videoId
    ? String(opts.videoId)
        .replace(/[^A-Za-z0-9_-]/g, "")
        .slice(0, 32)
    : "";
  if (cleanVideoId && VIDEO_ID_RE.test(cleanVideoId)) {
    payload.video_id = cleanVideoId;
  }
  const cleanPlacement = opts.placement ? sanitizeAnalyticsToken(opts.placement, 80) : "";
  if (cleanPlacement) {
    payload.placement = cleanPlacement;
  }
  const utms = opts.utms || {};
  const us = utms.us ? sanitizeAnalyticsToken(utms.us, 160) : "";
  const um = utms.um ? sanitizeAnalyticsToken(utms.um, 160) : "";
  const uc = utms.uc ? sanitizeAnalyticsToken(utms.uc, 160) : "";
  if (us && us.toLowerCase() !== "direct") payload.utm_source = us;
  if (um && um.toLowerCase() !== "direct") payload.utm_medium = um;
  if (uc && uc.toLowerCase() !== "direct") payload.utm_campaign = uc;
  return payload;
}

function sendFirstPartyMetrics(payload: FirstPartyMetricsPayload | null): void {
  if (!payload || typeof window === "undefined" || typeof window.fetch !== "function") return;
  try {
    const customUrl =
      typeof window.__SWIADEK_METRICS_URL__ === "string"
        ? window.__SWIADEK_METRICS_URL__.trim()
        : "";
    const endpoint = customUrl || FIRST_PARTY_METRICS_ENDPOINT;
    window
      .fetch(endpoint, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      .catch(() => {
        // Analityka nigdy nie zakłóca działania interfejsu.
      });
  } catch {
    // Analityka nigdy nie zakłóca działania interfejsu.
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

function isNoindexDocument(): boolean {
  if (typeof document === "undefined") return false;
  const robots = document.querySelector('meta[name="robots"]')?.getAttribute("content") || "";
  return robots.toLowerCase().includes("noindex");
}

function hasHostAnalyticsScript(): boolean {
  if (typeof window === "undefined") return false;
  const api = window.SwiadekAnalytics;
  if (!api || typeof api !== "object") return false;
  if (typeof Element !== "undefined" && api instanceof Element) return false;
  return typeof api.trackGoal === "function";
}

export function trackPageview(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (isNoindexDocument()) return;
  if (shouldSkipTracking()) return;

  const utms = getSessionUtms();
  // Gdy na stronie działa globalny /assets/sd-analytics.js, sam wysyła pageview first-party.
  if (hasHostAnalyticsScript()) return;

  const payload = buildFirstPartyMetricsPayload("pageview", {
    path: window.location.pathname,
    utms,
  });
  sendFirstPartyMetrics(payload);
}

export function trackGoal(goal: CanonicalGoalKey, options: TrackGoalOptions = {}): void {
  if (typeof window === "undefined") return;
  if (!ALLOWED_GOALS.has(goal)) return;

  const context = sanitizeAnalyticsToken(
    options.context || options.term || "historia-technologii",
    160
  );
  const placement = sanitizeAnalyticsToken(options.placement || "", 80);
  const rawVideoId = String(options.videoId || "")
    .replace(/[^A-Za-z0-9_-]/g, "")
    .slice(0, 32);
  const videoId = VIDEO_ID_RE.test(rawVideoId) ? rawVideoId : "";
  const slug = options.slug
    ? foldPolishChars(options.slug)
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "")
        .slice(0, 220)
    : "";

  if (!Array.isArray(window.__sdTechAnalyticsEvents)) {
    window.__sdTechAnalyticsEvents = [];
  }
  if (window.__sdTechAnalyticsEvents.length < 200) {
    window.__sdTechAnalyticsEvents.push({
      goal,
      context,
      term: context,
      ...(placement ? { placement } : {}),
      ...(videoId ? { videoId } : {}),
      ts: Date.now(),
    });
  }

  if (shouldSkipTracking()) return;
  if (isDuplicateInSession(options.dedupeKey)) return;

  if (typeof window.sdTrack === "function") {
    try {
      window.sdTrack(goal, {
        context,
        ...(placement ? { placement } : {}),
        ...(videoId ? { videoId } : {}),
        ...(slug ? { slug } : {}),
        ...(options.dedupeKey ? { dedupeKey: options.dedupeKey } : {}),
        keepalive: options.keepalive ?? true,
      });
      return;
    } catch {
      // Przechodzimy do bezpośredniej wysyłki GET collect.gif + POST /api/mumro/article-metrics.
    }
  }

  const utms = getSessionUtms();

  try {
    const vid = getOrCreateStorageId(window.localStorage, `mumro_wa_vid_${MUMRO_PROJECT_ID}`);
    const sid = getOrCreateStorageId(window.sessionStorage, `mumro_wa_sid_${MUMRO_PROJECT_ID}`);
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    const safeUrl = minimizeTrackingUrl(window.location.href);
    const safeRef = minimizeReferrer(document.referrer || "", window.location.origin);

    const q = new URLSearchParams({
      p: MUMRO_PROJECT_ID,
      et: "conversion",
      goal,
      u: safeUrl,
      r: safeRef,
      t: `[${goal}] ${context} | ${document.title}`.slice(0, 200),
      ut: context,
      lang: (navigator.language || "pl-PL").slice(0, 32),
      tz: tz.slice(0, 64),
      sw: String(window.screen?.width || window.innerWidth || 0),
      sh: String(window.screen?.height || window.innerHeight || 0),
      _: String(Date.now()),
    });
    if (vid) q.set("vid", vid);
    if (sid) q.set("sid", sid);
    for (const k of ["us", "um", "uc", "uco"] as const) {
      const v = utms[k];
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

  const firstPartyPayload = buildFirstPartyMetricsPayload("conversion", {
    goal,
    path: window.location.pathname,
    slug,
    videoId,
    placement,
    utms,
  });
  sendFirstPartyMetrics(firstPartyPayload);
}
