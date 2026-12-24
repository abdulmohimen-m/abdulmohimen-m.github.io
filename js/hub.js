/* ==========================================================================
   Meho Creations — Hub Page Renderer (Spotlight, Games Filter, Tools, Support)
   ========================================================================== */
(function () {
  "use strict";

  var PLATFORM_ORDER = ["android", "mobile", "windows", "desktop", "web", "linux", "mac"];
  var PLATFORM_I18N = {
    android: "hub.filterAndroid",
    mobile: "hub.filterMobile",
    windows: "hub.filterWindows",
    desktop: "hub.filterDesktop",
    web: "hub.filterWeb",
    linux: "hub.filterLinux",
    mac: "hub.filterMac"
  };

  var BADGE_VARIANT_MAP = {
    sky: "blue",
    blue: "blue",
    teal: "teal",
    coral: "coral",
    emerald: "emerald",
    amber: "amber",
    slate: "slate"
  };

  var ARROW_ICON =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 12h14"/>' +
      '<path d="M13 6l6 6-6 6"/>' +
    '</svg>';

  var EXTERNAL_ICON =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M14 4h6v6"/>' +
      '<path d="M10 14L20 4"/>' +
      '<path d="M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/>' +
    '</svg>';

  var PLAY_ICON =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
      '<path d="M5 3.6c-.4-.3-1 0-1 .5v15.8c0 .5.6.8 1 .5l14-7.9c.4-.2.4-.8 0-1L5 3.6z"/>' +
    '</svg>';

  var CODE_ICON =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M8 9l-4 3 4 3"/>' +
      '<path d="M16 9l4 3-4 3"/>' +
      '<path d="M13 6l-2 12"/>' +
    '</svg>';

  var activeFilter = "all";
  var copyResetTimer = null;

  function i18n() {
    return window.MehoI18n || {
      t: function (k, fb) { return fb || k; },
      pick: function (o) { return typeof o === "string" ? o : (o && o.en) || ""; },
      getLang: function () { return "en"; }
    };
  }

  function t(key, fallback) {
    return i18n().t(key, fallback);
  }

  function pick(obj) {
    return i18n().pick(obj);
  }

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function assetUrl(rel) {
    var clean = String(rel || "").replace(/^\.?\/+/, "");
    return "./" + clean;
  }

  function platformLabel(id) {
    var key = PLATFORM_I18N[id];
    if (key) return t(key);
    return id.charAt(0).toUpperCase() + id.slice(1);
  }

  function badgeClass(variant) {
    return "badge-" + (BADGE_VARIANT_MAP[variant] || "slate");
  }

  function getCatalog() {
    return window.MEHO_CATALOG || { studio: {}, featured: null, games: [], tools: [] };
  }

  /* ---------- Featured Spotlight ---------- */
  function renderSpotlight() {
    var mount = document.getElementById("featured-spotlight");
    var featured = getCatalog().featured;
    if (!mount || !featured) return;

    var featureImg = featured.assets && (featured.assets.hero || featured.assets.feature) ? assetUrl(featured.assets.hero || featured.assets.feature) : "";
    var iconImg = featured.assets && featured.assets.icon ? assetUrl(featured.assets.icon) : "";
    var title = pick(featured.title);
    var pitch = pick(featured.tagline);
    var detailHref = "./dino-dash/";

    var badgesHtml = (featured.badges || []).map(function (b, idx) {
      var cls = idx === 0 ? "badge-amber" : "badge-slate";
      return '<span class="badge ' + cls + '">' + esc(pick(b)) + '</span>';
    }).join("");

    var playStoreBtn = "";
    var demoUrl = String(featured.demoPlayStoreUrl || "").trim();
    var fullUrl = String(featured.playStoreUrl || "").trim();
    if (demoUrl && fullUrl) {
      playStoreBtn =
        '<a class="btn btn-primary btn-lg" href="' + esc(demoUrl) + '" target="_blank" rel="noopener noreferrer">' +
          PLAY_ICON +
          '<span>' + esc(t("hub.playStoreDemoLive")) + '</span>' +
        '</a>' +
        '<a class="btn btn-secondary btn-lg" href="' + esc(fullUrl) + '" target="_blank" rel="noopener noreferrer">' +
          PLAY_ICON +
          '<span>' + esc(t("hub.playStoreFullLive")) + '</span>' +
        '</a>';
    } else if (demoUrl) {
      playStoreBtn =
        '<a class="btn btn-primary btn-lg" href="' + esc(demoUrl) + '" target="_blank" rel="noopener noreferrer">' +
          PLAY_ICON +
          '<span>' + esc(t("hub.playStoreDemoLive")) + '</span>' +
        '</a>';
    } else if (fullUrl) {
      playStoreBtn =
        '<a class="btn btn-emerald btn-lg" href="' + esc(fullUrl) + '" target="_blank" rel="noopener noreferrer">' +
          PLAY_ICON +
          '<span>' + esc(t("hub.playStoreLive")) + '</span>' +
        '</a>';
    } else {
      playStoreBtn =
        '<span class="btn btn-coming-soon btn-lg" aria-disabled="true">' +
          esc(t("hub.playStoreSoon")) +
        '</span>';
    }

    mount.innerHTML =
      '<article class="spotlight-card">' +
        '<div class="spotlight-media">' +
          '<span class="spotlight-badge">' + esc(t("hub.spotlightBadge")) + '</span>' +
          '<img class="spotlight-img" src="' + esc(featureImg) + '" alt="' + esc(title) + '" width="1920" height="1080" decoding="async">' +
        '</div>' +
        '<div class="spotlight-body">' +
          '<div class="spotlight-head">' +
            (iconImg
              ? '<img class="spotlight-icon" src="' + esc(iconImg) + '" alt="" width="56" height="56" aria-hidden="true">'
              : '') +
            '<h2 class="spotlight-title">' + esc(title) + '</h2>' +
          '</div>' +
          '<p class="spotlight-text">' + esc(pitch) + '</p>' +
          (badgesHtml ? '<div class="badge-row">' + badgesHtml + '</div>' : '') +
          '<div class="spotlight-actions">' +
            '<a class="btn btn-coral btn-lg" href="' + esc(detailHref) + '">' +
              '<span>' + esc(t("hub.spotlightCta")) + '</span>' +
              ARROW_ICON +
            '</a>' +
            playStoreBtn +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* ---------- Games Filter Pills & Cards ---------- */
  function collectPlatforms(games) {
    var seen = {};
    var list = [];
    for (var i = 0; i < games.length; i++) {
      var platforms = games[i].platforms || [];
      for (var j = 0; j < platforms.length; j++) {
        var p = String(platforms[j]).toLowerCase();
        if (p && !seen[p]) {
          seen[p] = true;
          list.push(p);
        }
      }
    }
    list.sort(function (a, b) {
      var ia = PLATFORM_ORDER.indexOf(a);
      var ib = PLATFORM_ORDER.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
    return list;
  }

  function renderFilters() {
    var mount = document.getElementById("games-filters");
    if (!mount) return;

    var games = getCatalog().games || [];
    var platforms = collectPlatforms(games);

    // Reset filter if current platform no longer exists in catalog
    if (activeFilter !== "all" && platforms.indexOf(activeFilter) === -1) {
      activeFilter = "all";
    }

    var pills = [{ id: "all", label: t("hub.filterAll") }];
    for (var i = 0; i < platforms.length; i++) {
      pills.push({ id: platforms[i], label: platformLabel(platforms[i]) });
    }

    mount.setAttribute("aria-label", t("hub.gamesTitle") + " — " + t("hub.filterAll"));
    mount.innerHTML = pills.map(function (pill) {
      var isActive = activeFilter === pill.id;
      return (
        '<button type="button" class="filter-pill' + (isActive ? ' is-active' : '') + '" data-filter="' + esc(pill.id) + '" aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
          esc(pill.label) +
        '</button>'
      );
    }).join("");

    var buttons = mount.querySelectorAll(".filter-pill");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener("click", function () {
        var next = this.getAttribute("data-filter") || "all";
        if (next === activeFilter) return;
        activeFilter = next;
        renderFilters();
        renderGames();
      });
    }
  }

  function renderMoreReleases() {
    var wrap = document.getElementById("more-releases-wrap");
    var mount = document.getElementById("more-releases-grid");
    if (!wrap || !mount) return;

    var games = getCatalog().games || [];
    var releases = games.filter(function (g) {
      return g.tier === "release" && !g.isFeatured;
    });

    if (!releases.length) {
      wrap.hidden = true;
      mount.innerHTML = "";
      return;
    }

    wrap.hidden = false;
    mount.innerHTML = releases.map(function (game) {
      var title = pick(game.title);
      var summary = pick(game.summary);
      var genre = pick(game.genre);
      var cover = assetUrl(game.cover);
      var platformBadges = (game.platforms || []).map(function (p) {
        return '<span class="badge badge-slate">' + esc(platformLabel(p)) + '</span>';
      }).join("");
      var genreBadge = genre ? '<span class="badge badge-slate">' + esc(genre) + '</span>' : "";
      var ctaHtml = game.isInternal && game.internalPath
        ? '<a class="btn btn-primary btn-sm" href="' + esc(assetUrl(game.internalPath)) + '"><span>' + esc(t("hub.ctaViewGame")) + '</span>' + ARROW_ICON + '</a>'
        : '<a class="btn btn-coral btn-sm" href="' + esc(game.url || game.itchUrl || "#") + '" target="_blank" rel="noopener noreferrer"><span>' + esc(t("hub.ctaPlayItch")) + '</span>' + EXTERNAL_ICON + '</a>';

      return (
        '<article class="card card--interactive">' +
          '<div class="card-media">' +
            '<img src="' + esc(cover) + '" alt="' + esc(title) + '" width="315" height="250" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="card-body">' +
            '<h3 class="card-title">' + esc(title) + '</h3>' +
            '<p class="card-text">' + esc(summary) + '</p>' +
            '<div class="badge-row">' + genreBadge + platformBadges + '</div>' +
            '<div class="card-footer">' + ctaHtml + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderJams() {
    var mount = document.getElementById("jams-grid");
    if (!mount) return;

    var games = getCatalog().games || [];
    var jams = games.filter(function (g) {
      return g.tier === "jam" || (!g.tier && !g.isFeatured);
    });

    if (!jams.length) {
      mount.innerHTML = '<div class="empty-state">' + esc(t("hub.filterEmpty")) + '</div>';
      return;
    }

    mount.innerHTML = jams.map(function (game) {
      var title = pick(game.title);
      var summary = pick(game.summary);
      var genre = pick(game.genre);
      var cover = assetUrl(game.cover);

      var platformBadges = (game.platforms || []).map(function (p) {
        return '<span class="badge badge-slate">' + esc(platformLabel(p)) + '</span>';
      }).join("");

      var genreBadge = genre ? '<span class="badge badge-slate">' + esc(genre) + '</span>' : "";
      var targetUrl = game.url || game.itchUrl || "#";

      return (
        '<article class="card card--interactive jam-card">' +
          '<div class="card-media">' +
            '<img src="' + esc(cover) + '" alt="' + esc(title) + '" width="315" height="220" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="card-body">' +
            '<h3 class="card-title">' + esc(title) + '</h3>' +
            '<p class="card-text">' + esc(summary) + '</p>' +
            '<div class="badge-row">' + genreBadge + platformBadges + '</div>' +
            '<div class="card-footer">' +
              '<a class="btn btn-secondary btn-sm" href="' + esc(targetUrl) + '" target="_blank" rel="noopener noreferrer">' +
                '<span>' + esc(t("hub.ctaPlayItch")) + '</span>' +
                EXTERNAL_ICON +
              '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  /* ---------- Developer Tools ---------- */
  function renderTools() {
    var mount = document.getElementById("tools-grid");
    if (!mount) return;

    var tools = getCatalog().tools || [];
    if (!tools.length) {
      mount.innerHTML = "";
      return;
    }

    mount.innerHTML = tools.map(function (tool) {
      var title = pick(tool.title);
      var tagline = pick(tool.tagline);
      var cover = tool.cover ? assetUrl(tool.cover) : "";

      var tagsHtml = (tool.tags || []).map(function (tag) {
        return '<span class="badge badge-slate">' + esc(pick(tag)) + '</span>';
      }).join("");

      var priceBadges = "";
      if (tool.price && tool.price.freeEdition) {
        priceBadges += '<span class="badge badge-amber">' + esc(tool.price.freeEdition) + '</span>';
      }

      var featuresHtml = (tool.features || []).map(function (feat) {
        return '<li>' + esc(pick(feat)) + '</li>';
      }).join("");

      var actions = "";
      if (tool.docsUrl) {
        actions +=
          '<a class="btn btn-primary btn-sm" href="' + esc(tool.docsUrl) + '" target="_blank" rel="noopener noreferrer">' +
            '<span>' + esc(t("hub.toolOpenSite")) + '</span>' +
            EXTERNAL_ICON +
          '</a>';
      }
      if (tool.githubUrl) {
        actions +=
          '<a class="btn btn-secondary btn-sm" href="' + esc(tool.githubUrl) + '" target="_blank" rel="noopener noreferrer">' +
            CODE_ICON +
            '<span>' + esc(t("hub.toolViewGithub")) + '</span>' +
          '</a>';
      }
      if (tool.itchUrl) {
        actions +=
          '<a class="btn btn-secondary btn-sm" href="' + esc(tool.itchUrl) + '" target="_blank" rel="noopener noreferrer">' +
            '<span>' + esc(t("hub.toolViewItch")) + '</span>' +
            EXTERNAL_ICON +
          '</a>';
      }

      return (
        '<article class="card tool-card">' +
          '<div style="display:flex;flex-wrap:wrap;gap:24px;align-items:center;">' +
            (cover
              ? '<div style="flex:0 1 315px;width:100%;max-width:315px;border-radius:16px;overflow:hidden;border:2px solid var(--border-color);box-shadow:var(--shadow-card);background:var(--bg-surface-tint);">' +
                  '<img src="' + esc(cover) + '" alt="' + esc(title) + '" width="315" height="250" loading="lazy" decoding="async" style="width:100%;height:auto;display:block;">' +
                '</div>'
              : '') +
            '<div style="flex:1 1 300px;min-width:0;display:flex;flex-direction:column;gap:14px;">' +
              '<div class="tool-card-head">' +
                '<div class="tool-icon" aria-hidden="true">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
                    '<rect x="3" y="4" width="18" height="16" rx="3"/>' +
                    '<path d="M3 9h18"/>' +
                    '<path d="M8 14l2 2-2 2"/>' +
                    '<path d="M13 18h3"/>' +
                  '</svg>' +
                '</div>' +
                '<div style="min-width:0;">' +
                  '<h3 class="card-title">' + esc(title) + '</h3>' +
                '</div>' +
              '</div>' +
              '<p class="card-text" style="font-size:1rem;">' + esc(tagline) + '</p>' +
              '<div class="badge-row">' + priceBadges + tagsHtml + '</div>' +
              (featuresHtml ? '<ul class="tool-features">' + featuresHtml + '</ul>' : '') +
              '<div class="card-footer">' + actions + '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  /* ---------- Support & Copy Email ---------- */
  function syncSupportLinks() {
    var studio = getCatalog().studio || {};
    var email = studio.email || "mehocreations.support@gmail.com";
    var emailLink = document.getElementById("support-email-link");
    var emailText = document.getElementById("support-email-text");
    var sendBtn = document.getElementById("support-send-btn");
    var itchLink = document.getElementById("support-itch-link");
    var githubLink = document.getElementById("support-github-link");

    if (emailLink) emailLink.setAttribute("href", "mailto:" + email);
    if (emailText) emailText.textContent = email;
    if (sendBtn) sendBtn.setAttribute("href", "mailto:" + email);
    if (itchLink && studio.itchUrl) itchLink.setAttribute("href", studio.itchUrl);
    if (githubLink && studio.githubUrl) githubLink.setAttribute("href", studio.githubUrl);
  }

  function showCopyFeedback(msg) {
    var feedback = document.getElementById("copy-email-feedback");
    if (feedback) feedback.textContent = msg;
    if (window.MehoChrome && typeof window.MehoChrome.showToast === "function") {
      window.MehoChrome.showToast(msg);
    }
    if (copyResetTimer) clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(function () {
      if (feedback) feedback.textContent = "";
    }, 2800);
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function bindCopyEmail() {
    var btn = document.getElementById("copy-email-btn");
    if (!btn) return;

    btn.addEventListener("click", function () {
      var studio = getCatalog().studio || {};
      var email = studio.email || "mehocreations.support@gmail.com";

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(email).then(
          function () { showCopyFeedback(t("hub.emailCopied")); },
          function () {
            if (fallbackCopy(email)) {
              showCopyFeedback(t("hub.emailCopied"));
            } else {
              showCopyFeedback(t("hub.copyFailed"));
            }
          }
        );
      } else if (fallbackCopy(email)) {
        showCopyFeedback(t("hub.emailCopied"));
      } else {
        showCopyFeedback(t("hub.copyFailed"));
      }
    });
  }

  function renderAll() {
    renderSpotlight();
    renderMoreReleases();
    renderTools();
    renderJams();
    syncSupportLinks();
  }

  function init() {
    renderAll();
    bindCopyEmail();
    document.addEventListener("langchange", function () {
      renderAll();
      var feedback = document.getElementById("copy-email-feedback");
      if (feedback) feedback.textContent = "";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
