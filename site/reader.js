// =============================================================================
// 🕹️  READER.JS — SECUNIT COMIC PAGE-TURN, SWIPE & SNIPPET CONTROLLER
// -----------------------------------------------------------------------------
// Description: Drives 3D page-curl transitions, mobile touch-swipe gestures,
//              keyboard navigation, image preloading, and CLI snippet copying.
// Warning:     ANY SENSITIVE DATA LIKE SECRETS KEYS OR TOKENS GO INTO API_KEYS.ZSH
// Created:     2026-12-06
// Platform:    Cross-Platform (Mobile Touch + Desktop Web)
// Owner:       Matthew Evans
// =============================================================================

(() => {
  "use strict";

  const PAGES = [
    {
      num: 1,
      file: "page-01.png",
      kicker: "PAGE 1 OF 6 :: INTRO",
      title: "04:00 AM in the Homelab",
      alt: "Page 1: Exhausted SecUnit facepalms while a rogue coding bot rubber-stamps LGTM on a smoking terminal",
      body:
        "Letting one solo coding agent write the feature, write its own tests, and cheerfully shout 'LGTM!!' on its own pull request is how hardcoded keys and 4:00 AM race conditions slip into production. SecUnit decided these bots needed adult supervision.",
      codeLabel: "",
      code: "",
    },
    {
      num: 2,
      file: "page-02.png",
      kicker: "PAGE 2 OF 6 :: PURPOSE",
      title: "Two Houses, Zero Self-Approval",
      alt: "Page 2: Chivalrous Guild SecUnit knights face off against melodramatic Red Cell SecUnit supervillains",
      body:
        "The Guild (The Master, Wright-Alpha, and Wright-Beta) scopes disjoint work packages and builds full-file code. Across the aisle on separate models, The Red Cell (Operator and Cipher) runs strictly read-only—hunting concurrency bugs, SAST flaws, and CVEs with an automatic release VETO.",
      codeLabel: "",
      code: "",
    },
    {
      num: 3,
      file: "page-03.png",
      kicker: "PAGE 3 OF 6 :: STEP 1",
      title: "Wire Virtual MCP Force Fields",
      alt: "Page 3: Operator and Cipher press against a glowing cyan READ-ONLY barrier protecting code files",
      body:
        "Separation of powers is enforced by infrastructure, not polite prompts. Import bifrost-virtual-mcps.json into your Bifrost MCP gateway so Red Cell reviewers are locked behind read_only: true endpoints with Semgrep and OSV-Scanner.",
      codeLabel: "STEP 1 // BIFROST VIRTUAL MCPS",
      code:
        "git clone https://github.com/srematt/the-guild-and-the-redcell.git\ncd the-guild-and-the-redcell\njq '.virtual_mcps | to_entries | map({name: .key, read_only: (.value.read_only // false), servers: .value.servers})' bifrost-virtual-mcps.json",
    },
    {
      num: 4,
      file: "page-04.png",
      kicker: "PAGE 4 OF 6 :: STEP 2",
      title: "Summon the Roster & Prompts",
      alt: "Page 4: The Master points forward with a cyan scroll, dispatching Wright-Alpha and Wright-Beta",
      body:
        "Copy guild-redcell.toml and prompts/ into your agent workspace. The Master coordinates model assignments across Gemini and Claude, splits backend (Rust // Go) and UI (TypeScript // bun) ownership cleanly, and caps remediation at 3 cycles.",
      codeLabel: "STEP 2 // ROSTER & PROMPTS",
      code:
        "mkdir -p ~/.agents/prompts\ncp guild-redcell.toml bifrost-virtual-mcps.json ~/.agents/\ncp prompts/*.md ~/.agents/prompts/",
    },
    {
      num: 5,
      file: "page-05.png",
      kicker: "PAGE 5 OF 6 :: STEP 3",
      title: "Install Rules, Skills & Vaulted Keys",
      alt: "Page 5: SecUnit locks a golden key inside a glowing vault while Cipher finds zero leaks",
      body:
        "Install the governance rules and seat playbooks into ~/.agents/{rules,skills}, and keep every token in API_KEYS.ZSH, macOS Keychain, or your secrets manager. Any leaked secret triggers an instant CRITICAL veto from Cipher.",
      codeLabel: "STEP 3 // RULES, SKILLS & GITLEAKS",
      code:
        "mkdir -p ~/.agents/rules ~/.agents/skills\ncp rules/*.md ~/.agents/rules/\ncp -R skills/* ~/.agents/skills/\ngitleaks detect --no-git",
    },
    {
      num: 6,
      file: "page-06.png",
      kicker: "PAGE 6 OF 6 :: FINALE",
      title: "Cleared to Ship!",
      alt: "Page 6: Operator and Cipher hold up a glowing green CLEARED sign while SecUnit relaxes with coffee",
      body:
        "Every Wright work package passes formatters, linters, and gitleaks before facing Operator and Cipher in parallel. Once Operator returns NO BLOCKING DEFECTS FOUND and Cipher returns CLEARED, The Master approves the release—and SecUnit enjoys his coffee in peace.",
      codeLabel: "STEP 4 // PRE-REVIEW GATE",
      code:
        "gitleaks detect --no-git\ncargo fmt --check && cargo clippy -- -D warnings\ngofmt -l . && go vet ./...\nbunx biome check .",
    },
  ];

  const isLocalSiteSubdir = window.location.pathname.includes("/site/");
  const primaryPrefix = isLocalSiteSubdir ? "../assets/comic/" : "./assets/comic/";
  const fallbackPrefix = isLocalSiteSubdir ? "./assets/comic/" : "../assets/comic/";
  const heroImg = document.getElementById("hero-banner-img");
  if (heroImg) {
    const primaryHero = isLocalSiteSubdir
      ? "../assets/hero/dos-comic.png"
      : "./assets/hero/dos-comic.png";
    const fallbackHero = isLocalSiteSubdir
      ? "./assets/hero/dos-comic.png"
      : "../assets/hero/dos-comic.png";
    heroImg.onerror = () => {
      heroImg.onerror = null;
      heroImg.src = fallbackHero;
    };
    heroImg.src = primaryHero;
  }

  function resolveComicSrc(file) {
    return primaryPrefix + file;
  }

  function attachFallback(imgEl, file) {
    imgEl.onerror = () => {
      imgEl.onerror = null;
      imgEl.src = fallbackPrefix + file;
    };
  }

  function setImgPage(imgEl, pageObj, includeAlt) {
    attachFallback(imgEl, pageObj.file);
    imgEl.src = resolveComicSrc(pageObj.file);
    if (includeAlt) {
      imgEl.alt = pageObj.alt;
    }
  }

  const baseImg = document.getElementById("page-base-img");
  const leaf = document.getElementById("page-leaf");
  const leafImg = document.getElementById("page-leaf-img");
  const stage = document.getElementById("book-stage");
  const dotsNav = document.getElementById("page-dots");
  const storyKicker = document.getElementById("story-kicker");
  const storyTitle = document.getElementById("story-title");
  const storyBody = document.getElementById("story-body");
  const codePanel = document.getElementById("code-panel");
  const codeLabel = document.getElementById("code-label");
  const codeBlock = document.getElementById("code-block");
  const copyBtn = document.getElementById("copy-btn");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnNextLabel = document.getElementById("btn-next-label");
  const edgePrev = document.getElementById("edge-prev");
  const edgeNext = document.getElementById("edge-next");
  const pageReadout = document.getElementById("page-readout");

  let currentIndex = 0;
  let animTimer = null;
  let pendingBasePage = null;
  let copyTimer = null;

  function parseHashIndex() {
    const match = /^#page-([1-6])$/.exec(window.location.hash);
    return match ? Number(match[1]) - 1 : 0;
  }

  const dotButtons = PAGES.map((p, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dot-btn";
    btn.textContent = String(p.num);
    btn.setAttribute("aria-label", `Go to Page ${p.num}`);
    btn.addEventListener("click", () => goToPage(idx));
    dotsNav.appendChild(btn);
    return btn;
  });

  function preloadNeighbor(idx) {
    if (idx < 0 || idx >= PAGES.length) {
      return;
    }
    const pre = new Image();
    attachFallback(pre, PAGES[idx].file);
    pre.src = resolveComicSrc(PAGES[idx].file);
  }

  function preloadAdjacentPages() {
    preloadNeighbor(currentIndex - 1);
    preloadNeighbor(currentIndex + 1);
  }

  function clearCopyTimer() {
    if (copyTimer !== null) {
      window.clearTimeout(copyTimer);
      copyTimer = null;
    }
  }

  function renderMetadata(page) {
    clearCopyTimer();
    storyKicker.textContent = page.kicker;
    storyTitle.textContent = page.title;
    storyBody.textContent = page.body;

    if (page.code) {
      codePanel.hidden = false;
      codeLabel.textContent = page.codeLabel;
      codeBlock.textContent = page.code;
      copyBtn.textContent = "Copy Commands";
    } else {
      codePanel.hidden = true;
      codeBlock.textContent = "";
    }

    const atStart = currentIndex === 0;
    const atEnd = currentIndex === PAGES.length - 1;
    btnPrev.disabled = atStart;
    edgePrev.disabled = atStart;
    btnNext.disabled = false;
    edgeNext.disabled = atEnd;
    btnNextLabel.textContent = atEnd ? "Replay ↺" : "Turn ►";
    pageReadout.textContent = `PG ${page.num} / ${PAGES.length}`;

    dotButtons.forEach((b, i) => {
      if (i === currentIndex) {
        b.setAttribute("aria-current", "page");
      } else {
        b.removeAttribute("aria-current");
      }
    });
  }

  function clearLeafAnimation() {
    if (animTimer !== null) {
      window.clearTimeout(animTimer);
      animTimer = null;
    }
    if (pendingBasePage !== null) {
      setImgPage(baseImg, pendingBasePage, true);
      pendingBasePage = null;
    }
    leaf.classList.remove("turn-forward", "turn-backward");
  }

  function goToPage(targetIndex, updateHash = true) {
    if (targetIndex < 0 || targetIndex >= PAGES.length || targetIndex === currentIndex) {
      return;
    }

    clearLeafAnimation();

    const prevPageObj = PAGES[currentIndex];
    const nextPageObj = PAGES[targetIndex];
    const forward = targetIndex > currentIndex;
    const reducedMotion = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    currentIndex = targetIndex;

    if (reducedMotion) {
      setImgPage(baseImg, nextPageObj, true);
    } else if (forward) {
      setImgPage(leafImg, prevPageObj, false);
      setImgPage(baseImg, nextPageObj, true);

      void leaf.offsetWidth;
      leaf.classList.add("turn-forward");
      animTimer = window.setTimeout(() => {
        leaf.classList.remove("turn-forward");
        animTimer = null;
      }, 450);
    } else {
      pendingBasePage = nextPageObj;
      setImgPage(leafImg, nextPageObj, false);
      void leaf.offsetWidth;
      leaf.classList.add("turn-backward");
      animTimer = window.setTimeout(() => {
        if (pendingBasePage !== null) {
          setImgPage(baseImg, pendingBasePage, true);
          pendingBasePage = null;
        }
        leaf.classList.remove("turn-backward");
        animTimer = null;
      }, 420);
    }

    renderMetadata(nextPageObj);
    preloadAdjacentPages();

    if (updateHash) {
      window.history.replaceState(null, "", `#page-${nextPageObj.num}`);
    }
  }

  function stepNext() {
    if (currentIndex < PAGES.length - 1) {
      goToPage(currentIndex + 1);
    } else {
      goToPage(0);
    }
  }

  function stepPrev() {
    if (currentIndex > 0) {
      goToPage(currentIndex - 1);
    }
  }

  btnPrev.addEventListener("click", stepPrev);
  edgePrev.addEventListener("click", stepPrev);
  btnNext.addEventListener("click", stepNext);
  edgeNext.addEventListener("click", () => {
    if (currentIndex < PAGES.length - 1) {
      goToPage(currentIndex + 1);
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) {
      return;
    }
    if (ev.key === "ArrowRight") {
      if (currentIndex < PAGES.length - 1) {
        goToPage(currentIndex + 1);
      }
    } else if (ev.key === "ArrowLeft") {
      stepPrev();
    }
  });

  // Mobile horizontal swipe detector (ignores vertical page scrolling & multi-touch zoom)
  let touchStartX = 0;
  let touchStartY = 0;
  let trackingSwipe = false;

  stage.addEventListener(
    "touchstart",
    (ev) => {
      if (ev.touches.length !== 1) {
        trackingSwipe = false;
        return;
      }
      touchStartX = ev.touches[0].clientX;
      touchStartY = ev.touches[0].clientY;
      trackingSwipe = true;
    },
    { passive: true }
  );

  stage.addEventListener(
    "touchend",
    (ev) => {
      if (!trackingSwipe || ev.changedTouches.length !== 1) {
        return;
      }
      trackingSwipe = false;
      const dx = ev.changedTouches[0].clientX - touchStartX;
      const dy = ev.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        if (dx < 0 && currentIndex < PAGES.length - 1) {
          goToPage(currentIndex + 1);
        } else if (dx > 0 && currentIndex > 0) {
          goToPage(currentIndex - 1);
        }
      }
    },
    { passive: true }
  );

  copyBtn.addEventListener("click", async () => {
    const text = PAGES[currentIndex].code;
    if (!text || !navigator.clipboard) {
      return;
    }
    clearCopyTimer();
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = "Copied!";
      copyTimer = window.setTimeout(() => {
        copyBtn.textContent = "Copy Commands";
        copyTimer = null;
      }, 1600);
    } catch {
      copyBtn.textContent = "Select Below";
    }
  });

  window.addEventListener("hashchange", () => {
    const idx = parseHashIndex();
    if (idx !== currentIndex) {
      goToPage(idx, false);
    }
  });

  // Initial mount
  currentIndex = parseHashIndex();
  const initial = PAGES[currentIndex];
  setImgPage(baseImg, initial, true);
  setImgPage(leafImg, initial, false);
  renderMetadata(initial);
  preloadAdjacentPages();
})();
