/* Série au hasard — diagnostic de plantage au défilement.
   Enregistre un mini-journal local (aucune donnée envoyée) pour identifier
   la section et l'état de la page juste avant un arrêt d'iOS. */
(() => {
  "use strict";

  const KEY = "sah-diag-v1";
  const MAX_TRACE = 20;
  const MAX_ERRORS = 6;
  const SECTIONS = ["home", "library-section", "adventure-section", "history-section", "suggestions-section", "notebook-section"];
  let lastSample = 0;
  let memory = null;

  function readStore() {
    try {
      const raw = localStorage.getItem(KEY);
      const data = raw ? JSON.parse(raw) : null;
      return data && typeof data === "object" ? data : null;
    } catch (e) { return null; }
  }
  function writeStore(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
  }
  function build() {
    try { return localStorage.getItem("sah-build") || "inconnu"; } catch (e) { return "inconnu"; }
  }
  function nodeCount() {
    try { return document.getElementsByTagName("*").length; } catch (e) { return -1; }
  }
  function imageCount() {
    try { return document.images.length; } catch (e) { return -1; }
  }
  function pageHeight() {
    return Math.round(Math.max(document.documentElement.scrollHeight || 0, document.body?.scrollHeight || 0));
  }
  function currentSection() {
    const y = window.scrollY || 0;
    let found = "haut";
    for (const id of SECTIONS) {
      const node = document.getElementById(id);
      if (!node || !node.offsetHeight) continue;
      const top = node.getBoundingClientRect().top + y;
      if (top <= y + 140) found = id;
    }
    return found;
  }
  function memoryMB() {
    try {
      if (performance.memory?.usedJSHeapSize) return Math.round(performance.memory.usedJSHeapSize / 1048576);
    } catch (e) {}
    return null;
  }

  const store = readStore() || { session: null, trace: [], errors: [] };
  store.errors = Array.isArray(store.errors) ? store.errors.slice(-MAX_ERRORS) : [];
  store.trace = Array.isArray(store.trace) ? store.trace.slice(-MAX_TRACE) : [];

  /* Une session encore ouverte au démarrage = l'app ne s'est pas fermée proprement. */
  const crashed = !!(store.session && store.session.open && Date.now() - Number(store.session.start || 0) < 6 * 3600 * 1000 && store.trace.length > 0);
  const previousSession = store.session;
  store.session = { open: true, start: Date.now(), build: build() };
  store.build = build();
  writeStore(store);

  function closeSession() {
    try {
      const data = readStore() || store;
      if (data.session) data.session.open = false;
      writeStore(data);
    } catch (e) {}
  }
  window.addEventListener("pagehide", closeSession);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") closeSession();
    else {
      try {
        const data = readStore() || store;
        if (!data.session) data.session = {};
        data.session.open = true;
        if (!data.session.start) data.session.start = Date.now();
        writeStore(data);
      } catch (e) {}
    }
  });

  function sample() {
    const now = Date.now();
    if (now - lastSample < 1200) return;
    lastSample = now;
    try {
      const data = readStore() || store;
      data.trace = Array.isArray(data.trace) ? data.trace : [];
      data.trace.push({
        t: now,
        y: Math.round(window.scrollY || 0),
        h: pageHeight(),
        sec: currentSection(),
        n: nodeCount(),
        img: imageCount(),
        mem: memoryMB()
      });
      if (data.trace.length > MAX_TRACE) data.trace = data.trace.slice(-MAX_TRACE);
      writeStore(data);
    } catch (e) {}
  }
  window.addEventListener("scroll", sample, { passive: true });

  function recordError(label) {
    try {
      const data = readStore() || store;
      data.errors = Array.isArray(data.errors) ? data.errors : [];
      data.errors.push({ t: Date.now(), label: String(label).slice(0, 300) });
      if (data.errors.length > MAX_ERRORS) data.errors = data.errors.slice(-MAX_ERRORS);
      writeStore(data);
    } catch (e) {}
  }
  window.addEventListener("error", (event) => {
    const target = event?.target;
    if (target && target.tagName) recordError("ressource " + target.tagName + " " + (target.src || target.href || ""));
    else recordError((event.message || "erreur") + " " + (event.filename || "") + ":" + (event.lineno || 0));
  }, true);
  window.addEventListener("unhandledrejection", (event) => {
    recordError("promesse " + (event.reason?.message || event.reason || "inconnue"));
  });

  function sectionHeights() {
    const out = {};
    for (const id of SECTIONS) {
      const node = document.getElementById(id);
      if (node) out[id] = Math.round(node.getBoundingClientRect().height);
    }
    return out;
  }
  function stateCounts() {
    if (typeof state === "undefined" || !state) return null;
    try {
      const items = Array.isArray(state.items) ? state.items : [];
      return {
        items: items.length,
        tv: items.filter((x) => x.type !== "movie").length,
        movies: items.filter((x) => x.type === "movie").length,
        active: items.filter((x) => x.active && !x.completed).length,
        noteCells: (state.noteCells || []).length,
        history: (state.history || []).length,
        watchHistory: (state.watchHistory || []).length,
        journeyHistory: (state.journeyHistory || []).length,
        recommendations: (state.recommendations || []).length,
        treasureMaps: state.treasure?.maps?.length || 0
      };
    } catch (e) { return null; }
  }
  function dataSize() {
    if (typeof state === "undefined" || !state) return null;
    try {
      const raw = JSON.stringify(state);
      return raw ? Math.round(raw.length / 1024) + " Ko" : null;
    } catch (e) { return "illisible"; }
  }
  function scrollContainerCount() {
    try {
      return [...document.querySelectorAll("*")].filter((node) => {
        const style = getComputedStyle(node);
        const ox = /auto|scroll/.test(style.overflowX);
        const oy = /auto|scroll/.test(style.overflowY);
        return (ox && node.scrollWidth > node.clientWidth + 1) || (oy && node.scrollHeight > node.clientHeight + 1);
      }).length;
    } catch (e) { return -1; }
  }
  function cssFiles() {
    try {
      return [...document.styleSheets].map((sheet) => sheet.href).filter(Boolean).map((href) => href.split("/").pop());
    } catch (e) { return []; }
  }

  function reportText() {
    const data = readStore() || store;
    const counts = stateCounts();
    const lines = [];
    lines.push("DIAGNOSTIC — Série au hasard");
    lines.push("Version : " + build());
    lines.push("Date : " + new Date().toLocaleString("fr-FR"));
    lines.push("CSS : " + (cssFiles().join(", ") || "?"));
    lines.push("Mode : " + (navigator.standalone ? "PWA installée" : "navigateur"));
    lines.push("Écran : " + window.screen.width + "×" + window.screen.height + " @" + (window.devicePixelRatio || 1) + "x");
    lines.push("Navigateur : " + navigator.userAgent);
    lines.push("");
    lines.push("PAGE");
    lines.push("Hauteur : " + pageHeight() + " px");
    lines.push("Éléments : " + nodeCount());
    lines.push("Images : " + imageCount());
    lines.push("Zones à défilement : " + scrollContainerCount());
    lines.push("Mémoire JS : " + (memoryMB() ?? "?") + " Mo");
    lines.push("Sections : " + JSON.stringify(sectionHeights()));
    if (counts) {
      lines.push("");
      lines.push("DONNÉES");
      lines.push(JSON.stringify(counts, null, 1));
      lines.push("Taille sauvegarde : " + (dataSize() || "?"));
    }
    if (previousSession) {
      lines.push("");
      lines.push("SESSION PRÉCÉDENTE");
      lines.push("Début : " + new Date(Number(previousSession.start || 0)).toLocaleString("fr-FR"));
      lines.push("Fermée proprement : " + (previousSession.open ? "NON (arrêt brutal)" : "oui"));
    }
    if (data.errors?.length) {
      lines.push("");
      lines.push("DERNIÈRES ERREURS");
      data.errors.forEach((error) => lines.push("- " + new Date(error.t).toLocaleTimeString("fr-FR") + " " + error.label));
    }
    lines.push("");
    lines.push("DERNIER DÉFILEMENT");
    if (data.trace?.length) {
      data.trace.slice(-12).forEach((entry) => {
        lines.push(
          new Date(entry.t).toLocaleTimeString("fr-FR") +
          " · " + entry.sec +
          " · y=" + entry.y + "/" + entry.h +
          " · " + entry.n + " éléments" +
          " · " + entry.img + " images" +
          (entry.mem ? " · " + entry.mem + " Mo" : "")
        );
      });
    } else {
      lines.push("Aucun défilement enregistré.");
    }
    return lines.join("\n");
  }

  let overlay = null;
  function openReport() {
    if (overlay) { overlay.remove(); overlay = null; return; }
    overlay = document.createElement("div");
    overlay.id = "sah-diag";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Diagnostic");
    overlay.style.cssText = "position:fixed;inset:0;z-index:99998;background:#170d13;color:#fff;display:flex;flex-direction:column;padding:16px;gap:10px;font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace";
    const title = document.createElement("strong");
    title.textContent = "Diagnostic";
    title.style.cssText = "font:700 16px/1.2 system-ui,-apple-system,sans-serif";
    const pre = document.createElement("pre");
    pre.textContent = reportText();
    pre.style.cssText = "flex:1;overflow:auto;margin:0;white-space:pre-wrap;word-break:break-word;background:#241820;border-radius:10px;padding:12px";
    const buttons = document.createElement("div");
    buttons.style.cssText = "display:flex;gap:8px;flex-wrap:wrap";
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "Copier le rapport";
    copy.style.cssText = "flex:1;min-height:42px;border:0;border-radius:999px;background:#c2406f;color:#fff;font:700 14px system-ui,-apple-system,sans-serif";
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Fermer";
    close.style.cssText = "flex:1;min-height:42px;border:1px solid #6b4a5a;border-radius:999px;background:transparent;color:#fff;font:700 14px system-ui,-apple-system,sans-serif";
    copy.addEventListener("click", async () => {
      const text = pre.textContent;
      try {
        await navigator.clipboard.writeText(text);
        copy.textContent = "Copié ✓";
      } catch (e) {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); copy.textContent = "Copié ✓"; } catch (err) { copy.textContent = "Sélectionne le texte"; }
        area.remove();
      }
      setTimeout(() => { copy.textContent = "Copier le rapport"; }, 2000);
    });
    close.addEventListener("click", () => { overlay.remove(); overlay = null; });
    buttons.append(copy, close);
    overlay.append(title, pre, buttons);
    document.body.appendChild(overlay);
  }

  function showCrashBanner() {
    if (!crashed) return;
    const banner = document.createElement("button");
    banner.type = "button";
    banner.id = "sah-crash-banner";
    banner.textContent = "⚠ L'app s'est arrêtée la dernière fois — voir le rapport";
    banner.style.cssText = "position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 84px);z-index:99997;padding:10px 14px;border:1px solid #c2406f;border-radius:14px;background:#fff6f9;color:#2b1620;font:600 12px/1.35 system-ui,-apple-system,sans-serif;text-align:left;box-shadow:0 8px 24px rgba(60,15,35,.25)";
    banner.addEventListener("click", () => { banner.remove(); openReport(); });
    setTimeout(() => document.body.appendChild(banner), 1200);
    setTimeout(() => banner.remove(), 30000);
  }

  function wire() {
    const badge = document.getElementById("app-build");
    if (badge) badge.textContent = build();
    document.getElementById("diag-open")?.addEventListener("click", openReport);
    showCrashBanner();
    try {
      if (new URLSearchParams(location.search).get("diag") === "1") openReport();
    } catch (e) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
  window.__sahDiag = openReport;
  window.__sahDiagReport = reportText;
})();
