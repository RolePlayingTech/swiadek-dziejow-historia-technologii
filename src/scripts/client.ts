import { trackGoal, trackPageview } from "../lib/analytics";
import type { QuizQuestion } from "../data/quiz";

function prefersReducedMotion(): boolean {
  return Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/* 1. Pasek postępu przewijania i dostępne szuflady nagłówka */
function initHeaderAndProgress(): void {
  const bar = document.getElementById("scrollProgressBar");
  let rafScheduled = false;

  const updateProgress = () => {
    rafScheduled = false;
    if (!bar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!rafScheduled) {
        rafScheduled = true;
        window.requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );
  updateProgress();

  const epochBtn = document.getElementById("epochDrawerToggle");
  const epochDrawer = document.getElementById("epochDrawer");
  const navBtn = document.getElementById("navDrawerToggle");
  const navDrawer = document.getElementById("navDrawer");

  const setDrawers = (openEpoch: boolean, openNav: boolean) => {
    if (epochDrawer && epochBtn) {
      epochDrawer.hidden = !openEpoch;
      epochBtn.setAttribute("aria-expanded", openEpoch ? "true" : "false");
    }
    if (navDrawer && navBtn) {
      navDrawer.hidden = !openNav;
      navBtn.setAttribute("aria-expanded", openNav ? "true" : "false");
    }
  };

  epochBtn?.addEventListener("click", () => {
    const next = Boolean(epochDrawer?.hidden);
    setDrawers(next, false);
  });

  navBtn?.addEventListener("click", () => {
    const next = Boolean(navDrawer?.hidden);
    setDrawers(false, next);
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (epochDrawer && !epochDrawer.hidden) {
        setDrawers(false, false);
        epochBtn?.focus();
      } else if (navDrawer && !navDrawer.hidden) {
        setDrawers(false, false);
        navBtn?.focus();
      }
    }
  });

  document.addEventListener("click", (ev) => {
    const target = ev.target as Node | null;
    if (!target) return;
    const header = document.getElementById("siteHeader");
    if (
      header?.contains(target) ||
      epochDrawer?.contains(target) ||
      navDrawer?.contains(target)
    ) {
      if ((target as HTMLElement).closest?.("a")) {
        setDrawers(false, false);
      }
      return;
    }
    setDrawers(false, false);
  });
}

/* 2. Pasek filtrów (Wszystkie / Polski ślad / Przełomy / Kryzysy) i wyszukiwarka */
function initTimelineFilters(): void {
  const pills = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-filter-mode]"));
  const searchInput = document.getElementById("timelineSearchInput") as HTMLInputElement | null;
  const statusEl = document.getElementById("filterStatusLive");
  if (pills.length === 0 && !searchInput) return;

  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-filter-item]"));
  let currentMode = "all";

  const applyFilters = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    for (const item of items) {
      const kind = item.dataset.filterItem;
      const evType = item.dataset.eventType || "success";
      const isPolish = item.dataset.polish === "1";

      let modeMatch = true;
      if (currentMode === "polish") {
        modeMatch = isPolish;
      } else if (currentMode === "success") {
        modeMatch = kind === "invention" || evType === "success";
      } else if (currentMode === "failure") {
        modeMatch = kind === "event" && (evType === "failure" || evType === "neutral");
      }

      const textMatch = !query || (item.textContent || "").toLowerCase().includes(query);
      const show = modeMatch && textMatch;
      item.hidden = !show;
      if (show) visibleCount++;
    }

    if (statusEl) {
      if (currentMode === "all" && !query) {
        statusEl.textContent = "";
      } else {
        statusEl.textContent = `Widoczne elementy: ${visibleCount}`;
      }
    }
  };

  for (const pill of pills) {
    pill.addEventListener("click", () => {
      currentMode = pill.dataset.filterMode || "all";
      for (const p of pills) {
        p.setAttribute("aria-pressed", p === pill ? "true" : "false");
      }
      applyFilters();
      if (currentMode !== "all") {
        trackGoal("tech_epoch_milestone", {
          context: `filter:${currentMode}`,
          placement: `filter_${currentMode}`,
          dedupeKey: `tech_filter_${currentMode}`,
        });
      }
    });
  }

  searchInput?.addEventListener("input", applyFilters);
}

/* 3. Zakładki Drzewa Zależności Wynalazków (WAI-ARIA Tabs + strzałki) */
function initLineageTabs(): void {
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-lineage-tab]"));
  const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-lineage-panel]"));
  if (tabs.length === 0) return;

  const activateTab = (nextTab: HTMLButtonElement, moveFocus = false) => {
    const id = nextTab.dataset.lineageTab || "";
    for (const tab of tabs) {
      const active = tab === nextTab;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.lineagePanel !== id;
    }
    if (moveFocus) nextTab.focus();
    trackGoal("tech_epoch_milestone", {
      context: `lineage:${id}`,
      placement: `lineage_${id}`,
      dedupeKey: `tech_lineage_${id}`,
    });
  };

  for (let i = 0; i < tabs.length; i++) {
    const tab = tabs[i]!;
    tab.addEventListener("click", () => activateTab(tab, false));
    tab.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
        ev.preventDefault();
        const dir = ev.key === "ArrowRight" ? 1 : -1;
        const nextIdx = (i + dir + tabs.length) % tabs.length;
        const target = tabs[nextIdx];
        if (target) activateTab(target, true);
      }
    });
  }
}

/* 4. Quiz Inżyniera Dziejów */
function initQuiz(): void {
  const root = document.getElementById("techQuizRoot");
  if (!root) return;
  const raw = root.dataset.quizPayload;
  if (!raw) return;

  let questions: QuizQuestion[] = [];
  try {
    questions = JSON.parse(raw) as QuizQuestion[];
  } catch {
    return;
  }
  if (questions.length === 0) return;

  const stepEl = document.getElementById("quizStepCounter");
  const epochEl = document.getElementById("quizEpochTag");
  const scoreEl = document.getElementById("quizScoreCounter");
  const questionEl = document.getElementById("quizQuestionText");
  const optionsEl = document.getElementById("quizOptionsList");
  const feedbackBox = document.getElementById("quizFeedbackBox");
  const verdictEl = document.getElementById("quizFeedbackVerdict");
  const explEl = document.getElementById("quizFeedbackExplanation");
  const sourceLink = document.getElementById("quizSourceLink") as HTMLAnchorElement | null;
  const nextBtn = document.getElementById("quizNextBtn") as HTMLButtonElement | null;

  let idx = 0;
  let score = 0;
  let answered = false;

  const renderQuestion = () => {
    const q = questions[idx];
    if (!q || !optionsEl || !questionEl) return;
    answered = false;
    if (stepEl) stepEl.textContent = `Pytanie ${idx + 1} z ${questions.length}`;
    if (epochEl) epochEl.textContent = q.epochLabel;
    if (scoreEl) scoreEl.textContent = `Wynik: ${score} pkt`;
    questionEl.textContent = q.question;
    if (feedbackBox) feedbackBox.hidden = true;

    optionsEl.innerHTML = "";
    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.dataset.optionIdx = String(optIdx);
      btn.textContent = optText;
      optionsEl.appendChild(btn);
    });
  };

  optionsEl?.addEventListener("click", (ev) => {
    const btn = (ev.target as HTMLElement | null)?.closest<HTMLButtonElement>(
      ".quiz-option[data-option-idx]"
    );
    if (!btn || btn.disabled) return;
    const optIdx = Number(btn.dataset.optionIdx);
    if (!Number.isNaN(optIdx)) handleSelect(optIdx);
  });

  const handleSelect = (selectedIdx: number) => {
    if (answered) return;
    const q = questions[idx];
    if (!q || !optionsEl) return;
    answered = true;

    const isCorrect = selectedIdx === q.correctIndex;
    if (isCorrect) score++;
    if (scoreEl) scoreEl.textContent = `Wynik: ${score} pkt`;

    const buttons = Array.from(optionsEl.querySelectorAll<HTMLButtonElement>(".quiz-option"));
    buttons.forEach((btn, bIdx) => {
      btn.disabled = true;
      if (bIdx === q.correctIndex) btn.classList.add("is-correct");
      else if (bIdx === selectedIdx) btn.classList.add("is-wrong");
    });

    if (verdictEl) {
      verdictEl.textContent = isCorrect
        ? "Poprawna odpowiedź źródłowa"
        : "Mit obiegowy – sprawdź wyjaśnienie";
      verdictEl.style.color = isCorrect ? "var(--success)" : "var(--danger)";
    }
    if (explEl) explEl.textContent = q.explanation;
    if (sourceLink) {
      sourceLink.href = q.sourceHref;
      sourceLink.textContent = `${q.sourceLabel} →`;
    }
    if (nextBtn) {
      nextBtn.textContent =
        idx + 1 < questions.length ? "Następne pytanie →" : "Podsumuj wynik quizu →";
    }
    if (feedbackBox) feedbackBox.hidden = false;
  };

  const renderSummary = () => {
    if (!optionsEl || !questionEl) return;
    trackGoal("tech_epoch_milestone", {
      context: `ep:quiz_score_${score}_of_${questions.length}`,
      placement: `quiz_${score}_of_${questions.length}`,
      dedupeKey: "tech_quiz_complete",
    });

    if (stepEl) stepEl.textContent = "Quiz ukończony";
    if (epochEl) epochEl.textContent = "Werdykt końcowy";
    questionEl.textContent = `Twój wynik: ${score} z ${questions.length} punktów`;
    optionsEl.innerHTML = "";
    if (verdictEl) {
      verdictEl.textContent =
        score >= 8
          ? "Znakomity warsztat krytyczny historyka techniki!"
          : score >= 5
            ? "Solidna orientacja w dziejach wynalazków!"
            : "Dobra rozgrzewka – zajrzyj do przypisów źródłowych w monografiach epok!";
      verdictEl.style.color = "var(--accent-bright)";
    }
    if (explEl) {
      explEl.textContent =
        "Dziękujemy za wspólną podróż przez 3,3 miliona lat ludzkiej pomysłowości. Kontynuuj odkrywanie w filmach dokumentalnych i esejach Świadka Dziejów.";
    }
    if (sourceLink) {
      sourceLink.href = "/artykuly-historyczne";
      sourceLink.textContent = "Przejdź do artykułów historycznych →";
    }
    if (nextBtn) {
      nextBtn.textContent = "Rozwiąż quiz ponownie";
    }
    if (feedbackBox) feedbackBox.hidden = false;
  };

  nextBtn?.addEventListener("click", () => {
    if (idx + 1 < questions.length) {
      idx++;
      renderQuestion();
    } else if (stepEl?.textContent === "Quiz ukończony") {
      idx = 0;
      score = 0;
      renderQuestion();
    } else {
      renderSummary();
    }
  });
}

/* 5. Fasada wideo YouTube (.yt-frame) + delegowane śledzenie konwersji ekosystemu */
function initVideoFacadesAndAnalytics(): void {
  const viewedEpochs = new Set<string>();
  const epochSections = Array.from(document.querySelectorAll<HTMLElement>("section[data-epoch]"));
  if (epochSections.length > 0 && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = (entry.target as HTMLElement).dataset.epoch;
          if (id) {
            viewedEpochs.add(id);
            if (viewedEpochs.size === 4) {
              trackGoal("tech_epoch_milestone", {
                context: `ep:${id}_explored_4`,
                placement: `explored_4_${id}`,
                dedupeKey: "tech_explored_4_epochs",
              });
            }
          }
        }
      },
      { threshold: 0.25 }
    );
    for (const sec of epochSections) io.observe(sec);
  }

  document.addEventListener(
    "toggle",
    (ev) => {
      const details = ev.target as HTMLDetailsElement | null;
      if (!details || !details.open || !details.dataset.inventionId) return;
      trackGoal("tech_epoch_milestone", {
        context: `ep:${details.dataset.epochId || "hub"}_inv:${details.dataset.inventionId}`,
        placement: `inv_${details.dataset.inventionId}`,
        dedupeKey: `tech_inv_${details.dataset.inventionId}`,
      });
    },
    true
  );

  document.addEventListener("click", (ev) => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    const ytBtn = target.closest<HTMLButtonElement>(".yt-frame[data-yt]");
    if (ytBtn) {
      const vid = (ytBtn.dataset.yt || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 11);
      if (!vid) return;
      const epochSlug = ytBtn.dataset.ytEpoch || "historia-technologii";
      trackGoal("video_embed_play_intent", {
        context: `vid:${vid}_slug:${epochSlug}`,
        videoId: vid,
        placement: `epoch_${epochSlug}`,
        dedupeKey: `yt_play_${vid}`,
      });

      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0`;
      iframe.title = ytBtn.dataset.ytTitle || "Film dokumentalny Świadka Dziejów";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      ytBtn.replaceWith(iframe);
      return;
    }

    const anchor = target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor) return;

    if (anchor.dataset.ytOutbound) {
      const vid = anchor.dataset.ytOutbound;
      const loc = anchor.dataset.ytLoc || "tech_history";
      trackGoal("outbound_youtube_click", {
        context: `vid:${vid}_loc:${loc}`,
        videoId: vid,
        placement: loc,
        keepalive: true,
      });
      return;
    }

    if (anchor.dataset.sourceLink) {
      let domain = "source";
      try {
        domain = new URL(anchor.href).hostname.replace(/^www\./, "");
      } catch {
        // ignore
      }
      trackGoal("outbound_source_click", {
        context: `src:${domain}_slug:${anchor.dataset.sourceLink}`,
        placement: domain,
        dedupeKey: `src_${anchor.href}`,
        keepalive: true,
      });
      return;
    }

    if (anchor.dataset.ecoDest) {
      const dest = anchor.dataset.ecoDest;
      trackGoal("eco_cross_nav", {
        context: `to:${dest}_from:historia-technologii`,
        placement: `tech_to_${dest.replace(/^https?:\/\//, "").replace(/^\/+/, "")}`,
        keepalive: true,
      });
    }
  });
}

/* 6. Subtelne, energooszczędne tło 2D Canvas (30 fps, wyłącznie dla widocznych sekcji i bez reduced-motion) */
function initAmbientCanvases(): void {
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
  const canvases = Array.from(document.querySelectorAll<HTMLCanvasElement>("canvas[data-ambient]"));
  if (canvases.length === 0) return;

  const activeLoops = new Map<HTMLCanvasElement, number>();

  const startCanvas = (canvas: HTMLCanvasElement) => {
    if (activeLoops.has(canvas)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const kind = canvas.dataset.ambient || "fire";
    const parent = canvas.parentElement;
    const w = Math.min(960, parent?.clientWidth || 640);
    const h = Math.min(540, parent?.clientHeight || 360);
    canvas.width = w;
    canvas.height = h;

    const particles = Array.from({ length: 18 }, (_, idx) => ({
      x: ((idx * 97) % w) + Math.random() * 24,
      y: ((idx * 53) % h) + Math.random() * 24,
      vx: (Math.random() - 0.5) * 0.45,
      vy: kind === "fire" || kind === "steam" ? -(0.35 + Math.random() * 0.65) : (Math.random() - 0.5) * 0.4,
      r: 1.4 + Math.random() * 2.2,
    }));

    let lastTs = 0;
    const step = (ts: number) => {
      if (!activeLoops.has(canvas)) return;
      if (document.visibilityState !== "visible") {
        activeLoops.set(canvas, window.requestAnimationFrame(step));
        return;
      }
      if (ts - lastTs < 34) {
        activeLoops.set(canvas, window.requestAnimationFrame(step));
        return;
      }
      lastTs = ts;
      ctx.clearRect(0, 0, w, h);

      const color =
        kind === "fire"
          ? "rgba(242, 165, 75, 0.28)"
          : kind === "electric"
            ? "rgba(125, 211, 252, 0.26)"
            : kind === "neural"
              ? "rgba(94, 234, 212, 0.24)"
              : "rgba(212, 160, 84, 0.2)";

      ctx.fillStyle = color;
      ctx.strokeStyle = "rgba(94, 234, 212, 0.08)";
      ctx.lineWidth = 0.7;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (kind === "neural" && i + 1 < particles.length) {
          const next = particles[i + 1]!;
          const dx = p.x - next.x;
          const dy = p.y - next.y;
          if (dx * dx + dy * dy < 18000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(next.x, next.y);
            ctx.stroke();
          }
        }
      }

      activeLoops.set(canvas, window.requestAnimationFrame(step));
    };

    activeLoops.set(canvas, window.requestAnimationFrame(step));
  };

  const stopCanvas = (canvas: HTMLCanvasElement) => {
    const id = activeLoops.get(canvas);
    if (id !== undefined) {
      window.cancelAnimationFrame(id);
      activeLoops.delete(canvas);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const c = entry.target as HTMLCanvasElement;
        if (entry.isIntersecting) startCanvas(c);
        else stopCanvas(c);
      }
    },
    { threshold: 0.05 }
  );

  for (const c of canvases) io.observe(c);
}

initHeaderAndProgress();
initTimelineFilters();
initLineageTabs();
initQuiz();
initVideoFacadesAndAnalytics();
initAmbientCanvases();
trackPageview();
