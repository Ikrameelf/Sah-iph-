/* Série au hasard — petites interactions d'interface (thème, navigation, images). */
(() => {
  "use strict";

  const root = document.documentElement;
  const THEME_KEY = "sah-theme";
  const themeButton = document.getElementById("theme-toggle");
  const themeIcon = themeButton?.querySelector(".theme-icon");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyTheme(theme) {
    const plum = theme === "plum";
    if (plum) root.dataset.theme = "plum";
    else delete root.dataset.theme;
    if (themeIcon) themeIcon.textContent = plum ? "☀" : "☾";
    if (themeButton) themeButton.setAttribute("aria-label", plum ? "Passer au thème rose clair" : "Passer au thème prune");
    if (metaTheme) metaTheme.setAttribute("content", plum ? "#170d13" : "#fff6f9");
  }

  let savedTheme = "rose";
  try { savedTheme = localStorage.getItem(THEME_KEY) === "plum" ? "plum" : "rose"; } catch (e) {}
  applyTheme(savedTheme);

  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "plum" ? "rose" : "plum";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });

  /* Ouverture fiable de la carte depuis les deux navigations, même si le lien est remplacé dynamiquement. */
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href="#adventure-section"]');
    if (!link) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const dialog = document.getElementById("adventure-map");
    try {
      if (typeof window.openTreasureMap === "function") window.openTreasureMap();
      else if (dialog && typeof dialog.showModal === "function") dialog.showModal();
      else if (dialog) dialog.setAttribute("open", "");
    } catch (error) {
      if (dialog) dialog.setAttribute("open", "");
      console.error("Ouverture de la carte au trésor :", error);
    }
  }, true);

  /* Le carnet est géré par app.js : on relaie simplement le bouton de la barre mobile. */
  document.querySelector("[data-notebook-trigger]")?.addEventListener("click", () => {
    document.getElementById("notebook-open")?.click();
  });

  /* Fermer le carnet avant de naviguer vers une section. */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const notebook = document.getElementById("notebook-section");
      if (notebook && !notebook.classList.contains("hidden")) {
        document.getElementById("notebook-back")?.click();
      }
    });
  });

  /* Surligne la section visible dans les deux navigations. */
  const sections = ["home", "library-section", "adventure-section", "history-section", "suggestions-section"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setCurrent(id) {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.id) setCurrent(visible.target.id);
    }, { rootMargin: "-35% 0px -55% 0px", threshold: [0, .15, .5] });
    sections.forEach((section) => observer.observe(section));
  }

  /* Images ajoutées par app.js : chargement paresseux + décodage asynchrone. */
  const eager = new Set(["hero-poster", "episode-still"]);
  function decorate(img) {
    if (!(img instanceof HTMLImageElement) || img.dataset.uiReady) return;
    img.dataset.uiReady = "1";
    if (!eager.has(img.id) && !img.hasAttribute("loading")) img.loading = "lazy";
    if (!img.hasAttribute("decoding")) img.decoding = "async";
  }
  document.querySelectorAll("img").forEach(decorate);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.tagName === "IMG") decorate(node);
        else node.querySelectorAll?.("img").forEach(decorate);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });

  /* Échap ferme la fiche détaillée ou le carnet. */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const card = document.getElementById("result-card");
    if (card?.classList.contains("library-detail-modal") && !card.classList.contains("hidden")) {
      document.getElementById("library-detail-close")?.click();
    }
  });

  /* Petit feedback tactile sur les boutons principaux. */
  if (!reduceMotion && navigator.vibrate) {
    document.getElementById("draw")?.addEventListener("click", () => navigator.vibrate?.(8));
  }
})();
