(() => {
  const DEFAULT_STATE = {
    lang: (navigator.language || "en").toLowerCase().startsWith("ru") ? "ru" : "en",
    theme: "vintage",
    started: false,
    day: 1,
    balance: 300,
    minutesLeft: 360, // 06:00 на смену
    caseIndex: 0,
    currentOffer: 0,
    hagglesUsed: 0,
    usedTools: {},
    caughtFake: false,
    dayDeals: []
  };

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem("blind_bet_save_v1"));
      return saved ? { ...DEFAULT_STATE, ...saved } : { ...DEFAULT_STATE };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    localStorage.setItem("blind_bet_save_v1", JSON.stringify(state));
  }

  function t(key) {
    return LOCALES[state.lang][key] || key;
  }

  function currentCase() {
    return CASES_DATA[state.caseIndex % CASES_DATA.length];
  }

  function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
    const topbar = document.getElementById("topbar");
    if (screenId === "screen-landing" || screenId === "screen-theme") {
      topbar.classList.add("hidden");
    } else {
      topbar.classList.remove("hidden");
    }
  }

  function applyThemeAndLang() {
    document.body.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang;

    const nextLangLabel = state.lang === "ru" ? "EN" : "RU";
    document.getElementById("lang-toggle-btn").textContent = nextLangLabel;
    document.getElementById("landing-lang-btn").textContent = nextLangLabel;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    const toolLabels =
      state.theme === "vintage" ? LOCALES[state.lang].toolsVintage : LOCALES[state.lang].toolsFuturistic;
    document.getElementById("tool-loupe").textContent = toolLabels.loupe;
    document.getElementById("tool-scale").textContent = toolLabels.scale;
    document.getElementById("tool-uv").textContent = toolLabels.uv;
    document.getElementById("inspect-time-hint").textContent = t("inspectTimeHint");

    renderTopbar();
    if (document.getElementById("screen-counter").classList.contains("active")) renderCounter();
    if (document.getElementById("screen-inspect").classList.contains("active")) renderInspect();
    if (document.getElementById("screen-summary").classList.contains("active")) renderSummary();
  }

  function renderTopbar() {
    document.getElementById("day-badge").textContent = `${t("dayLabel")} ${state.day}`;
    const hrs = String(Math.floor(state.minutesLeft / 60)).padStart(2, "0");
    const mins = String(state.minutesLeft % 60).padStart(2, "0");
    document.getElementById("time-badge").textContent = `⏱ ${hrs}:${mins}`;
    document.getElementById("wallet-display").textContent = `${state.balance} YRG`;
  }

  function initCase(resetPrices = true) {
    const item = currentCase();
    if (resetPrices) {
      state.currentOffer = Math.round(item.askPrice * 0.72);
      state.hagglesUsed = 0;
      state.usedTools = {};
      state.caughtFake = false;
    }
  }

  function renderCounter() {
    const item = currentCase();
    const lang = state.lang;

    document.getElementById("client-avatar").textContent = item.avatar;
    document.getElementById("client-name").textContent = item.clientName[lang];
    document.getElementById("client-tell").textContent = item.tell[lang];
    document.getElementById("client-pulse").textContent = item.pulse;
    document.getElementById("client-pitch").textContent = item.pitch[lang];

    document.getElementById("item-emoji").textContent = item.emoji;
    document.getElementById("item-name").textContent = item.itemName[lang];
    document.getElementById("item-claim").textContent = `${t("claimedPrefix")} ${item.claim[lang]}`;

    const cluesBox = document.getElementById("counter-clues");
    cluesBox.innerHTML = "";
    const usedKeys = Object.keys(state.usedTools);
    if (usedKeys.length === 0) {
      const span = document.createElement("span");
      span.className = "clue-tag";
      span.textContent = t("noCluesYet");
      cluesBox.appendChild(span);
    } else {
      usedKeys.forEach((toolKey) => {
        const check = item.checks[toolKey];
        const span = document.createElement("span");
        span.className = `clue-tag ${check.suspect ? "bad" : ""}`;
        span.textContent = check.tag[lang];
        cluesBox.appendChild(span);
      });
    }

    document.getElementById("ask-price").textContent = `${item.askPrice} YRG`;
    document.getElementById("offer-price").textContent = `${state.currentOffer} YRG`;

    const hasSuspectClue = usedKeys.some((k) => item.checks[k].suspect);
    const accuseBtn = document.getElementById("btn-accuse");
    accuseBtn.classList.toggle("hidden", !hasSuspectClue || state.caughtFake);

    // Blind Bet доступен только пока не использованы приборы
    const blindBtn = document.getElementById("btn-blind-bet");
    blindBtn.disabled = usedKeys.length > 0 || state.balance < item.askPrice;

    document.getElementById("btn-buy").disabled = state.balance < state.currentOffer;
    document.getElementById("btn-haggle").disabled = state.hagglesUsed >= 2 || state.caughtFake;
    document.getElementById("btn-inspect").disabled = state.minutesLeft < 45;
  }

  function renderInspect() {
    const item = currentCase();
    const lang = state.lang;
    document.getElementById("inspect-item-title").textContent = item.itemName[lang];
    document.getElementById("stage-emoji").textContent = item.emoji;

    const stage = document.getElementById("inspect-stage");
    stage.classList.toggle("uv-active", Boolean(state.usedTools.uv));

    ["loupe", "scale", "uv"].forEach((tool) => {
      const btn = document.getElementById(`tool-${tool}`);
      btn.classList.toggle("used", Boolean(state.usedTools[tool]));
      btn.disabled = Boolean(state.usedTools[tool]) || state.minutesLeft < 45;
    });

    const logEl = document.getElementById("inspect-log");
    logEl.innerHTML = "";
    Object.keys(state.usedTools).forEach((tool) => {
      const check = item.checks[tool];
      const li = document.createElement("li");
      if (check.suspect) li.className = "suspect";
      li.textContent = check.log[lang];
      logEl.appendChild(li);
    });
  }

  function finishClient(dealRecord) {
    if (dealRecord) state.dayDeals.push(dealRecord);
    state.caseIndex += 1;

    // 3 клиента на смену или окончание времени
    if (state.caseIndex % 3 === 0 || state.minutesLeft <= 0) {
      saveState();
      renderSummary();
      showScreen("screen-summary");
      return;
    }

    initCase(true);
    saveState();
    renderTopbar();
    renderCounter();
    showScreen("screen-counter");
  }

  function renderSummary() {
    const lang = state.lang;
    let net = 0;
    const dealsBox = document.getElementById("summary-deals");
    dealsBox.innerHTML = "";

    if (state.dayDeals.length === 0) {
      dealsBox.textContent = t("noDeals");
    } else {
      state.dayDeals.forEach((d) => {
        net += d.profit;
        const row = document.createElement("div");
        const sign = d.profit >= 0 ? "+" : "";
        row.textContent = `${d.title[lang]} — ${d.badge} (${sign}${d.profit} YRG)`;
        dealsBox.appendChild(row);
      });
    }

    const signNet = net >= 0 ? "+" : "";
    document.getElementById("summary-stats").innerHTML =
      `${t("netProfit")} <strong>${signNet}${net} YRG</strong><br/>` +
      `${t("balanceNow")} <strong>${state.balance} YRG</strong>`;
  }

  // Event listeners
  document.getElementById("open-shop-btn").addEventListener("click", () => {
    SoundFX.unlock();
    SoundFX.click();
    showScreen("screen-theme");
  });

  document.querySelectorAll("[data-select-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.click();
      state.theme = btn.getAttribute("data-select-theme");
      state.started = true;
      initCase(true);
      saveState();
      applyThemeAndLang();
      renderCounter();
      showScreen("screen-counter");
    });
  });

  function toggleLang() {
    SoundFX.click();
    state.lang = state.lang === "ru" ? "en" : "ru";
    saveState();
    applyThemeAndLang();
  }

  document.getElementById("lang-toggle-btn").addEventListener("click", toggleLang);
  document.getElementById("landing-lang-btn").addEventListener("click", toggleLang);

  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    SoundFX.click();
    state.theme = state.theme === "vintage" ? "futuristic" : "vintage";
    saveState();
    applyThemeAndLang();
  });

  document.getElementById("fullscreen-btn").addEventListener("click", () => {
    SoundFX.click();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.log(`Ошибка входа в полноэкранный режим: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  });

  document.addEventListener("fullscreenchange", () => {
    const btn = document.getElementById("fullscreen-btn");
    if (document.fullscreenElement) {
      btn.textContent = "❐";
    } else {
      btn.textContent = "⛶";
    }
  });

  document.getElementById("btn-inspect").addEventListener("click", () => {
    SoundFX.click();
    renderInspect();
    showScreen("screen-inspect");
  });

  document.querySelectorAll("[data-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tool = btn.getAttribute("data-tool");
      if (state.usedTools[tool] || state.minutesLeft < 45) return;
      SoundFX.scan();
      state.usedTools[tool] = true;
      state.minutesLeft = Math.max(0, state.minutesLeft - 45);
      saveState();
      renderTopbar();
      renderInspect();
    });
  });

  document.getElementById("btn-back-counter").addEventListener("click", () => {
    SoundFX.click();
    renderCounter();
    showScreen("screen-counter");
  });

  document.getElementById("btn-haggle").addEventListener("click", () => {
    SoundFX.click();
    state.hagglesUsed += 1;
    state.currentOffer = Math.max(25, Math.round(state.currentOffer * 0.88));
    saveState();
    renderCounter();
  });

  document.getElementById("btn-accuse").addEventListener("click", () => {
    SoundFX.alert();
    state.caughtFake = true;
    state.currentOffer = Math.max(15, Math.round(currentCase().trueValue * 0.65));
    saveState();
    renderCounter();
  });

  document.getElementById("btn-buy").addEventListener("click", () => {
    const item = currentCase();
    if (state.balance < state.currentOffer) return;
    SoundFX.coin();
    state.balance -= state.currentOffer;
    const resale = item.trueValue;
    state.balance += resale;
    const profit = resale - state.currentOffer;
    finishClient({
      title: item.itemName,
      badge: item.isAuthentic ? t("dealAuthentic") : t("dealFake"),
      profit
    });
  });

  document.getElementById("btn-blind-bet").addEventListener("click", () => {
    const item = currentCase();
    if (state.balance < item.askPrice) return;
    state.balance -= item.askPrice;

    if (item.isAuthentic) {
      SoundFX.coin();
      // Бонус +25% за смелую ставку вслепую
      const resale = Math.round(item.trueValue * 1.25);
      state.balance += resale;
      finishClient({
        title: item.itemName,
        badge: t("dealBlindWin"),
        profit: resale - item.askPrice
      });
    } else {
      SoundFX.alert();
      const resale = item.trueValue;
      state.balance += resale;
      finishClient({
        title: item.itemName,
        badge: t("dealBlindLose"),
        profit: resale - item.askPrice
      });
    }
  });

  document.getElementById("btn-refuse").addEventListener("click", () => {
    SoundFX.click();
    finishClient(null);
  });

  document.getElementById("btn-next-day").addEventListener("click", () => {
    SoundFX.click();
    state.day += 1;
    state.minutesLeft = 360;
    state.dayDeals = [];
    initCase(true);
    saveState();
    renderTopbar();
    renderCounter();
    showScreen("screen-counter");
  });

  // Инициализация при запуске страницы: всегда начинаем с кнопки «Открыть лавку»
  applyThemeAndLang();
  showScreen("screen-landing");
})();