/* ==========================================================================
   Meho Creations — Shared Sticky Header, Mobile Drawer, Footer & Toast
   Exposes window.MehoChrome
   ========================================================================== */
(function () {
  "use strict";

  var DEFAULT_STUDIO = {
    name: "Meho Creations",
    email: "mehocreations.support@gmail.com",
    itchUrl: "https://meho-creations.itch.io/",
    githubUrl: "https://github.com/abdulmohimen-m"
  };

  var GLOBE_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/>' +
      '<path d="M3 12h18"/>' +
      '<path d="M12 3a14 14 0 0 1 0 18"/>' +
      '<path d="M12 3a14 14 0 0 0 0 18"/>' +
    '</svg>';

  var MENU_ICON =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M4 7h16"/>' +
      '<path d="M4 12h16"/>' +
      '<path d="M4 17h16"/>' +
    '</svg>';

  var CLOSE_ICON =
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M6 6l12 12"/>' +
      '<path d="M18 6L6 18"/>' +
    '</svg>';

  var drawerOpen = false;
  var toastTimer = null;

  function getRoot() {
    var raw = (document.body && document.body.dataset && document.body.dataset.root) || ".";
    if (raw === "/") return "";
    return raw.replace(/\/+$/, "");
  }

  function resolvePath(rel) {
    var root = getRoot();
    var clean = String(rel || "").replace(/^\/+/, "");
    if (!root) return "/" + clean;
    if (!clean) return root + "/";
    return root + "/" + clean;
  }

  function getPage() {
    return (document.body && document.body.dataset && document.body.dataset.page) || "";
  }

  function getStudio() {
    var cat = window.MEHO_CATALOG;
    var src = (cat && cat.studio) || {};
    return {
      name: src.name || DEFAULT_STUDIO.name,
      email: src.email || DEFAULT_STUDIO.email,
      itchUrl: src.itchUrl || DEFAULT_STUDIO.itchUrl,
      githubUrl: src.githubUrl || DEFAULT_STUDIO.githubUrl
    };
  }

  function t(key, fallback) {
    if (window.MehoI18n && typeof window.MehoI18n.t === "function") {
      return window.MehoI18n.t(key, fallback);
    }
    return fallback || key;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getNavItems() {
    var page = getPage();
    return [
      { key: "nav.releases", href: resolvePath("#releases"), active: page === "hub" },
      { key: "nav.dinoDash", href: resolvePath("dino-dash/"), active: page === "dino-dash" },
      { key: "nav.tools", href: resolvePath("#tools"), active: false },
      { key: "nav.jams", href: resolvePath("#jams"), active: false },
      { key: "nav.privacy", href: resolvePath("privacy/"), active: page === "privacy" },
      { key: "nav.support", href: resolvePath("#support"), active: false }
    ];
  }

  function buildNavLinksHtml(items) {
    return items.map(function (item) {
      var cls = "nav-link" + (item.active ? " is-active" : "");
      var current = item.active ? ' aria-current="page"' : "";
      return (
        '<li>' +
          '<a class="' + cls + '" href="' + esc(item.href) + '"' + current + '>' +
            esc(t(item.key)) +
          '</a>' +
        '</li>'
      );
    }).join("");
  }

  function syncDrawerState() {
    var btn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-nav-drawer");
    if (!btn || !drawer) return;
    drawer.classList.toggle("is-open", drawerOpen);
    btn.setAttribute("aria-expanded", drawerOpen ? "true" : "false");
    btn.setAttribute("aria-label", t(drawerOpen ? "nav.menuCloseAria" : "nav.menuOpenAria"));
    btn.innerHTML = drawerOpen ? CLOSE_ICON : MENU_ICON;
  }

  function renderHeader() {
    var mount = document.getElementById("site-header");
    if (!mount) return;

    var studio = getStudio();
    var homeHref = resolvePath("");
    var logoSrc = resolvePath("assets/brand/logo-icon.png");
    var navItems = getNavItems();
    var linksHtml = buildNavLinksHtml(navItems);

    mount.innerHTML =
      '<div class="site-header">' +
        '<div class="container navbar">' +
          '<a class="brand" href="' + esc(homeHref) + '" aria-label="' + esc(studio.name) + '">' +
            '<img class="brand-logo" src="' + esc(logoSrc) + '" alt="' + esc(studio.name) + '" width="44" height="44">' +
            '<span class="brand-text">' + esc(studio.name) + '</span>' +
          '</a>' +
          '<nav aria-label="Primary">' +
            '<ul class="nav-links">' + linksHtml + '</ul>' +
          '</nav>' +
          '<div class="nav-actions">' +
            '<button type="button" id="lang-toggle-btn" class="lang-toggle" aria-label="' + esc(t("nav.langSwitchAria")) + '">' +
              GLOBE_ICON +
              '<span>' + esc(t("nav.langSwitch")) + '</span>' +
            '</button>' +
            '<button type="button" id="mobile-menu-btn" class="mobile-menu-btn" aria-expanded="' + (drawerOpen ? "true" : "false") + '" aria-controls="mobile-nav-drawer" aria-label="' + esc(t(drawerOpen ? "nav.menuCloseAria" : "nav.menuOpenAria")) + '">' +
              (drawerOpen ? CLOSE_ICON : MENU_ICON) +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div id="mobile-nav-drawer" class="mobile-drawer' + (drawerOpen ? " is-open" : "") + '">' +
          '<nav aria-label="Mobile">' +
            '<ul class="mobile-drawer-list">' + linksHtml + '</ul>' +
          '</nav>' +
        '</div>' +
      '</div>';

    var langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        if (window.MehoI18n && typeof window.MehoI18n.toggle === "function") {
          window.MehoI18n.toggle();
        }
      });
    }

    var menuBtn = document.getElementById("mobile-menu-btn");
    if (menuBtn) {
      menuBtn.addEventListener("click", function () {
        drawerOpen = !drawerOpen;
        syncDrawerState();
      });
    }

    var drawerLinks = mount.querySelectorAll(".mobile-drawer a");
    for (var i = 0; i < drawerLinks.length; i++) {
      drawerLinks[i].addEventListener("click", function () {
        drawerOpen = false;
        syncDrawerState();
      });
    }
  }

  function renderFooter() {
    var mount = document.getElementById("site-footer");
    if (!mount) return;

    var studio = getStudio();
    var homeHref = resolvePath("");
    var logoSrc = resolvePath("assets/brand/mascot-full.webp");
    var privacyHref = resolvePath("privacy/");
    var termsHref = resolvePath("terms/");

    mount.innerHTML =
      '<div class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-inner">' +
            '<a class="footer-brand" href="' + esc(homeHref) + '">' +
              '<img src="' + esc(logoSrc) + '" alt="" width="64" height="54" aria-hidden="true">' +
              '<div>' +
                '<div class="footer-brand-name">' + esc(studio.name) + '</div>' +
                '<div class="footer-brand-tag">' + esc(t("brand.tagline")) + '</div>' +
              '</div>' +
            '</a>' +
            '<ul class="footer-links">' +
              '<li><a class="footer-link" href="' + esc(studio.itchUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t("footer.itch")) + '</a></li>' +
              '<li><a class="footer-link" href="' + esc(studio.githubUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t("footer.github")) + '</a></li>' +
              '<li><a class="footer-link" href="' + esc(privacyHref) + '">' + esc(t("footer.privacy")) + '</a></li>' +
              '<li><a class="footer-link" href="' + esc(termsHref) + '">' + esc(t("footer.terms")) + '</a></li>' +
              '<li><a class="footer-link" href="mailto:' + esc(studio.email) + '">' + esc(t("footer.email")) + '</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>' + esc(t("footer.copyright")) + '</span>' +
            '<span>' + esc(t("footer.madeWith")) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function ensureSkipLink() {
    if (document.querySelector(".skip-link")) return;
    var main = document.querySelector("main");
    if (!main) return;
    if (!main.id) main.id = "main-content";
    var link = document.createElement("a");
    link.className = "skip-link";
    link.href = "#" + main.id;
    link.setAttribute("data-i18n", "a11y.skipToContent");
    link.textContent = t("a11y.skipToContent");
    document.body.insertBefore(link, document.body.firstChild);
  }

  function showToast(message) {
    var toast = document.getElementById("meho-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "meho-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    // Force reflow so rapid consecutive toasts animate cleanly
    void toast.offsetWidth;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function render() {
    ensureSkipLink();
    renderHeader();
    renderFooter();
  }

  function init() {
    render();
    document.addEventListener("langchange", function () {
      render();
      var skip = document.querySelector(".skip-link");
      if (skip) skip.textContent = t("a11y.skipToContent");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawerOpen) {
        drawerOpen = false;
        syncDrawerState();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820 && drawerOpen) {
        drawerOpen = false;
        syncDrawerState();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.MehoChrome = {
    render: render,
    resolvePath: resolvePath,
    showToast: showToast
  };
})();
