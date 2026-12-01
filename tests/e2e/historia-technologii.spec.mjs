import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Historia Technologii — Clean-Room Static SSG E2E & WCAG 2.1 AA", () => {
  test("Hub /historia-technologii na desktopie (1440x900): natychmiastowy render, 10 kotwic, filtry, drzewo, quiz, YouTube i 0 naruszeń axe", async ({
    page,
  }) => {
    const consoleErrors = [];
    const mumroConversions = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.addInitScript(() => {
      window.__SWIADEK_E2E_ANALYTICS_TEST__ = true;
    });

    await page.route("https://app.mumro.io/**", async (route) => {
      const url = route.request().url();
      if (url.includes("collect.gif") && url.includes("et=conversion")) {
        mumroConversions.push(url);
      }
      await route.fulfill({ status: 200, body: "" });
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    const res = await page.goto("/historia-technologii", { waitUntil: "domcontentloaded" });
    expect(res?.status()).toBe(200);

    // Brak pełnoekranowego blokującego preloadera
    await expect(page.locator("#hubHeroTitle")).toBeVisible();

    // Brak poziomego przewijania i normalny kursor systemowy
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      cursor: getComputedStyle(document.body).cursor,
      epochIds: Array.from(document.querySelectorAll("section[data-epoch]")).map((s) => s.id),
      inventionCardsCount: document.querySelectorAll("details.invention-card").length,
    }));
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
    expect(metrics.cursor).toBe("auto");
    expect(metrics.epochIds).toEqual([
      "epoch-stone",
      "epoch-ancient",
      "epoch-medieval",
      "epoch-industrial",
      "epoch-electric",
      "epoch-atomic",
      "epoch-computer",
      "epoch-internet",
      "epoch-mobile",
      "epoch-ai",
    ]);
    expect(metrics.inventionCardsCount).toBeGreaterThanOrEqual(65);

    // Skan dostępności WCAG 2.1 A/AA (axe-core)
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(axe.violations).toEqual([]);

    // Filtr „Polski ślad” działa i raportuje liczbę widocznych kart
    const polishBtn = page.locator('[data-filter-mode="polish"]');
    await polishBtn.click();
    await expect(polishBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#filterStatusLive")).toContainText("Widoczne elementy:");

    // Przywróć „Wszystkie”
    await page.locator('[data-filter-mode="all"]').click();

    // Drzewo Zależności Wynalazków — przełączanie zakładek
    const opticsTab = page.locator('[data-lineage-tab="optyka"]');
    await opticsTab.click();
    await expect(opticsTab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator('[data-lineage-panel="optyka"]')).toBeVisible();

    // Quiz Inżyniera Dziejów — odpowiedź na pierwsze pytanie odsłania wyjaśnienie źródłowe
    const firstOpt = page.locator("#quizOptionsList .quiz-option").first();
    await firstOpt.click();
    await expect(page.locator("#quizFeedbackBox")).toBeVisible();

    // Fasada YouTube (.yt-frame) ładuje youtube-nocookie.com i emituje konwersję GET collect.gif
    const firstYt = page.locator(".yt-frame[data-yt]").first();
    await firstYt.scrollIntoViewIfNeeded();
    await firstYt.click();
    await expect(page.locator('.yt-embed iframe[src*="youtube-nocookie.com"]')).toHaveCount(1);

    expect(mumroConversions.some((u) => u.includes("goal=video_embed_play_intent"))).toBe(true);
    expect(mumroConversions.some((u) => u.includes("goal=tech_epoch_milestone"))).toBe(true);
    expect(consoleErrors).toEqual([]);
  });

  test("Responsywność mobilna (390x844 oraz 320x640): brak poziomego scrolla, szuflada epok >= 44px, Escape zamyka i 0 naruszeń axe", async ({
    page,
  }) => {
    await page.route("https://app.mumro.io/**", (route) => route.fulfill({ status: 200, body: "" }));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/historia-technologii", { waitUntil: "domcontentloaded" });

    const overflow390 = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    );
    expect(overflow390).toBe(true);

    const epochToggle = page.locator("#epochDrawerToggle");
    const box = await epochToggle.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);

    await epochToggle.click();
    await expect(page.locator("#epochDrawer")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#epochDrawer")).toBeHidden();

    const axeMobile = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(axeMobile.violations).toEqual([]);

    await page.setViewportSize({ width: 320, height: 640 });
    const overflow320 = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    );
    expect(overflow320).toBe(true);
  });

  test("Podstrona monografii epoki (/historia-technologii/era-atomowa-i-kosmiczna): H1, Enigma Rejewskiego, FAQPage JSON-LD i 0 naruszeń axe", async ({
    page,
  }) => {
    await page.route("https://app.mumro.io/**", (route) => route.fulfill({ status: 200, body: "" }));
    await page.setViewportSize({ width: 1440, height: 900 });
    const res = await page.goto("/historia-technologii/era-atomowa-i-kosmiczna", {
      waitUntil: "domcontentloaded",
    });
    expect(res?.status()).toBe(200);

    await expect(page.locator("h1")).toContainText("Era Atomowa i Kosmiczna");
    await expect(page.locator("main")).toContainText("Marian Rejewski");
    await expect(page.locator("main")).toContainText("Jan Czochralski");

    const jsonLdText = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLdText).toContain('"FAQPage"');
    expect(jsonLdText).toContain('"BreadcrumbList"');

    const axeSub = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(axeSub.violations).toEqual([]);
  });

  test("Strona 404: status 404 / noindex, pojedynczy <title>, brak canonical, brak skryptu Mumro, widoczny kursor i 0 naruszeń axe", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/historia-technologii/404.html", { waitUntil: "domcontentloaded" });

    const info404 = await page.evaluate(() => ({
      titleCount: document.querySelectorAll("title").length,
      robots: document.querySelector('meta[name="robots"]')?.getAttribute("content"),
      canonical: document.querySelector('link[rel="canonical"]'),
      mumroScript: document.querySelector('script[src*="mumro.io"]'),
      cursor: getComputedStyle(document.body).cursor,
    }));

    expect(info404.titleCount).toBe(1);
    expect(info404.robots).toContain("noindex");
    expect(info404.canonical).toBeNull();
    expect(info404.mumroScript).toBeNull();
    expect(info404.cursor).toBe("auto");

    const axe404 = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(axe404.violations).toEqual([]);
  });

  test("Działanie bez JavaScript (javaScriptEnabled: false): 100% opisów wynalazków w SSR HTML i działające karty <details>", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:4329/historia-technologii", {
      waitUntil: "domcontentloaded",
    });

    const ssrState = await page.evaluate(() => ({
      cursor: getComputedStyle(document.body).cursor,
      inventionBodiesInHtml: document.querySelectorAll(".invention-card__body").length,
      hasHeader: !!document.getElementById("siteHeader"),
    }));
    expect(ssrState.cursor).toBe("auto");
    expect(ssrState.hasHeader).toBe(true);
    expect(ssrState.inventionBodiesInHtml).toBeGreaterThanOrEqual(65);

    const firstSummary = page.locator("details.invention-card summary").first();
    await firstSummary.click();
    await expect(page.locator("details.invention-card").first()).toHaveAttribute("open", "");

    await context.close();
  });
});
