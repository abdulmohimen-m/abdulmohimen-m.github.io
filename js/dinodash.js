/* ==========================================================================
   Meho Creations — Dino Dash: Extinction Run Showcase Page
   Renders hero, action GIFs, feature grid, gallery, support links, and
   an RTL-aware, keyboard-accessible screenshot lightbox.
   ========================================================================== */
(function () {
  "use strict";

  var ICON_BACK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M19 12H5"/>' +
      '<path d="M12 19l-7-7 7-7"/>' +
    '</svg>';

  var ICON_PLAY =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M4.5 3.6a1.4 1.4 0 0 1 2.1-1.2l13.6 8.4a1.4 1.4 0 0 1 0 2.4L6.6 21.6a1.4 1.4 0 0 1-2.1-1.2V3.6z"/>' +
    '</svg>';

  var ICON_ANDROID =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="6" y="3" width="12" height="18" rx="3"/>' +
      '<path d="M11 17h2"/>' +
    '</svg>';

  var ICON_DESKTOP =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="4" width="18" height="12" rx="2"/>' +
      '<path d="M8 20h8"/>' +
      '<path d="M12 16v4"/>' +
    '</svg>';

  var ICON_ZOOM =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="11" cy="11" r="7"/>' +
      '<path d="M21 21l-4.35-4.35"/>' +
      '<path d="M11 8v6"/>' +
      '<path d="M8 11h6"/>' +
    '</svg>';

  var BADGE_VARIANT_MAP = {
    sky: "blue",
    blue: "blue",
    teal: "teal",
    coral: "coral",
    emerald: "emerald",
    amber: "amber",
    slate: "slate"
  };

  var FEATURE_ACCENTS = ["coral", "emerald", "amber", "blue", "teal", "blue"];

  var activeShotIndex = 0;
  var lightboxOpen = false;
  var lastTriggerEl = null;

  function i18n() {
    return window.MehoI18n || {
      getLang: function () { return document.documentElement.lang === "ar" ? "ar" : "en"; },
      t: function (k, fb) { return fb || k; },
      pick: function (v) { return typeof v === "string" ? v : (v && v.en) || ""; }
    };
  }

  function t(key, fallback) {
    return i18n().t(key, fallback);
  }

  function pick(obj) {
    return i18n().pick(obj);
  }

  function getLang() {
    return i18n().getLang();
  }

  function isRtl() {
    return document.documentElement.getAttribute("dir") === "rtl" || getLang() === "ar";
  }

  function resolvePath(rel) {
    if (window.MehoChrome && typeof window.MehoChrome.resolvePath === "function") {
      return window.MehoChrome.resolvePath(rel);
    }
    var raw = (document.body && document.body.dataset && document.body.dataset.root) || "..";
    var base = raw === "/" ? "" : raw.replace(/\/+$/, "");
    var clean = String(rel || "").replace(/^\/+/, "");
    return base ? base + "/" + clean : "/" + clean;
  }

  function esc(str) {
    return String(str === null || str === undefined ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getFeatured() {
    var cat = window.MEHO_CATALOG;
    return (cat && cat.featured) || null;
  }

  function getStudio() {
    var cat = window.MEHO_CATALOG;
    return (cat && cat.studio) || { name: "Meho Creations", email: "mehocreations.support@gmail.com" };
  }

  function updateDocumentTitle(featured, studio) {
    var gameTitle = pick(featured.title) || "Dino Dash: Extinction Run";
    document.title = gameTitle + " — " + (studio.name || "Meho Creations");
  }

  function renderHero(featured) {
    var mount = document.getElementById("dino-hero");
    if (!mount) return;

    var lang = getLang();
    var heroSrc = resolvePath(featured.assets.hero);
    var iconSrc = resolvePath(featured.assets.icon);
    var title = pick(featured.title);
    var tagline = pick(featured.tagline);
    var summary = pick(featured.summary);
    var playStoreUrl = String(featured.playStoreUrl || "").trim();
    var demoPlayStoreUrl = String(featured.demoPlayStoreUrl || "").trim();
    var itchUrl = String(featured.itchUrl || "").trim();

    var badgesHtml = (featured.badges || []).map(function (badge) {
      var variant = BADGE_VARIANT_MAP[badge.variant] || "blue";
      return '<span class="badge badge-' + esc(variant) + '">' + esc(pick(badge)) + '</span>';
    }).join("");

    var platformBadgesHtml = (featured.platformDetails || []).map(function (p) {
      var icon = p.id === "android" ? ICON_ANDROID : (p.id === "windows" ? ICON_DESKTOP : "");
      var cls = p.id === "android" ? "badge badge-amber" : (p.id === "windows" ? "badge badge-blue" : "badge badge-slate");
      return (
        '<span class="' + cls + '">' +
          icon +
          '<span>' + esc(pick(p.label)) + ' — ' + esc(pick(p.status)) + '</span>' +
        '</span>'
      );
    }).join("");

    var playStoreActionHtml;
    if (demoPlayStoreUrl && playStoreUrl) {
      playStoreActionHtml =
        '<a class="btn btn-primary btn-lg" href="' + esc(demoPlayStoreUrl) + '" target="_blank" rel="noopener noreferrer">' +
          ICON_ANDROID +
          '<span>' + esc(t("dino.playStoreDemoLive", "Try Free Lite on Google Play")) + '</span>' +
        '</a>' +
        '<a class="btn btn-secondary btn-lg" href="' + esc(playStoreUrl) + '" target="_blank" rel="noopener noreferrer">' +
          ICON_ANDROID +
          '<span>' + esc(t("dino.playStoreFullLive", "Full Game on Google Play")) + '</span>' +
        '</a>';
    } else if (demoPlayStoreUrl) {
      playStoreActionHtml =
        '<a class="btn btn-primary btn-lg" href="' + esc(demoPlayStoreUrl) + '" target="_blank" rel="noopener noreferrer">' +
          ICON_ANDROID +
          '<span>' + esc(t("dino.playStoreDemoLive", "Try Free Lite on Google Play")) + '</span>' +
        '</a>';
    } else if (playStoreUrl) {
      playStoreActionHtml =
        '<a class="btn btn-emerald btn-lg" href="' + esc(playStoreUrl) + '" target="_blank" rel="noopener noreferrer">' +
          ICON_ANDROID +
          '<span>' + esc(t("dino.playStoreLive", "Get it on Google Play")) + '</span>' +
        '</a>';
    } else {
      playStoreActionHtml =
        '<span class="btn btn-coming-soon btn-lg" aria-disabled="true">' +
          ICON_ANDROID +
          '<span>' + esc(t("dino.playStoreSoon", "Google Play — Coming Soon")) + '</span>' +
        '</span>';
    }

    var itchActionHtml = "";
    if (itchUrl) {
      var itchLabel = lang === "ar" ? "العب / احصل عليها على itch.io" : "Get on itch.io";
      itchActionHtml =
        '<a class="btn btn-coral btn-lg" href="' + esc(itchUrl) + '" target="_blank" rel="noopener noreferrer">' +
          ICON_PLAY +
          '<span>' + esc(itchLabel) + '</span>' +
        '</a>';
    }

    var backIconStyle = isRtl() ? ' style="transform:scaleX(-1)"' : "";
    var backBtnHtml =
      '<a class="btn btn-secondary" href="' + esc(resolvePath("")) + '">' +
        ICON_BACK.replace("<svg ", "<svg" + backIconStyle + " ") +
        '<span>' + esc(t("dino.backToHub", "Back to All Games")) + '</span>' +
      '</a>';

    mount.innerHTML =
      '<div class="game-hero-grid">' +
        '<div class="game-hero-media">' +
          '<img class="game-hero-cover" src="' + esc(heroSrc) + '" alt="' + esc(title) + '" width="1920" height="1080" loading="eager" decoding="async" fetchpriority="high">' +
        '</div>' +
        '<div class="game-hero-info">' +
          '<div class="badge-row">' + badgesHtml + '</div>' +
          '<div class="game-hero-title-row">' +
            '<img class="game-hero-icon" src="' + esc(iconSrc) + '" alt="" width="68" height="68" loading="eager" aria-hidden="true">' +
            '<h1 class="game-hero-title" id="dino-title">' + esc(title) + '</h1>' +
          '</div>' +
          '<p class="game-hero-tagline">' + esc(tagline) + '</p>' +
          '<p class="game-hero-summary">' + esc(summary) + '</p>' +
          '<div class="badge-row">' + platformBadgesHtml + '</div>' +
          '<div class="game-hero-actions">' +
            playStoreActionHtml +
            itchActionHtml +
            backBtnHtml +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderGifs(featured) {
    var mount = document.getElementById("dino-gifs-grid");
    if (!mount) return;

    var gifs = featured.gifs || [];
    mount.innerHTML = gifs.map(function (gif) {
      var src = resolvePath(gif.src);
      var title = pick(gif.title);
      var caption = pick(gif.caption);
      var alt = pick(gif.alt) || title;
      return (
        '<article class="gif-card">' +
          '<div class="gif-frame">' +
            '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="gif-caption">' +
            '<h3 class="gif-title">' + esc(title) + '</h3>' +
            '<p class="gif-text">' + esc(caption) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderFeatures(featured) {
    var mount = document.getElementById("dino-features-grid");
    if (!mount) return;

    var features = featured.features || [];
    mount.innerHTML = features.map(function (feat, idx) {
      var accent = FEATURE_ACCENTS[idx % FEATURE_ACCENTS.length];
      return (
        '<article class="card feature-card">' +
          '<div class="feature-icon feature-icon--' + accent + '" aria-hidden="true">' + esc(feat.icon || "⭐") + '</div>' +
          '<h3 class="card-title">' + esc(pick(feat.title)) + '</h3>' +
          '<p class="card-text">' + esc(pick(feat.desc)) + '</p>' +
        '</article>'
      );
    }).join("");
  }

  function renderGallery(featured) {
    var mount = document.getElementById("dino-gallery-grid");
    if (!mount) return;

    var shots = featured.screenshots || [];
    var zoomLabel = t("dino.galleryZoom", "View full size");

    mount.innerHTML = shots.map(function (shot, idx) {
      var src = resolvePath(shot.src);
      var caption = pick(shot.caption);
      var alt = pick(shot.alt) || caption;
      return (
        '<button type="button" class="gallery-item" data-shot-index="' + idx + '" aria-label="' + esc(caption + " — " + zoomLabel) + '">' +
          '<img class="gallery-thumb" src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">' +
          '<div class="gallery-zoom-hint">' +
            '<span>' + esc(caption) + '</span>' +
            ICON_ZOOM +
          '</div>' +
        '</button>'
      );
    }).join("");

    var buttons = mount.querySelectorAll(".gallery-item");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (ev) {
        var btn = ev.currentTarget;
        var idx = parseInt(btn.getAttribute("data-shot-index"), 10) || 0;
        openLightbox(idx, btn);
      });
    }
  }

  function syncSupportEmail(studio) {
    var chip = document.getElementById("dino-support-email");
    if (chip && studio.email) {
      chip.textContent = studio.email;
    }
  }

  function updateLightboxContent() {
    var featured = getFeatured();
    if (!featured || !featured.screenshots || !featured.screenshots.length) return;

    var shots = featured.screenshots;
    var total = shots.length;
    activeShotIndex = ((activeShotIndex % total) + total) % total;

    var shot = shots[activeShotIndex];
    var img = document.getElementById("lightbox-img");
    var counter = document.getElementById("lightbox-counter");
    var caption = document.getElementById("lightbox-caption");

    if (img) {
      img.src = resolvePath(shot.src);
      img.alt = pick(shot.alt) || pick(shot.caption);
    }
    if (counter) {
      counter.textContent = (activeShotIndex + 1) + " / " + total;
    }
    if (caption) {
      caption.textContent = pick(shot.caption);
    }
  }

  function openLightbox(index, triggerEl) {
    var lb = document.getElementById("dino-lightbox");
    if (!lb) return;

    lastTriggerEl = triggerEl || document.activeElement;
    activeShotIndex = index;
    lightboxOpen = true;

    updateLightboxContent();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    var closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var lb = document.getElementById("dino-lightbox");
    if (!lb || !lightboxOpen) return;

    lightboxOpen = false;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function stepLightbox(delta) {
    if (!lightboxOpen) return;
    activeShotIndex += delta;
    updateLightboxContent();
  }

  function bindLightbox() {
    var lb = document.getElementById("dino-lightbox");
    var backdrop = document.getElementById("lightbox-backdrop");
    var closeBtn = document.getElementById("lightbox-close");
    var prevBtn = document.getElementById("lightbox-prev");
    var nextBtn = document.getElementById("lightbox-next");

    if (!lb) return;

    if (backdrop) backdrop.addEventListener("click", closeLightbox);
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepLightbox(1); });

    document.addEventListener("keydown", function (ev) {
      if (!lightboxOpen) return;

      if (ev.key === "Escape") {
        ev.preventDefault();
        closeLightbox();
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        // RTL-aware: in RTL, next sits visually on the left and prev on the right
        stepLightbox(isRtl() ? -1 : 1);
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        stepLightbox(isRtl() ? 1 : -1);
      } else if (ev.key === "Tab") {
        // Keep focus cycling inside the open lightbox dialog
        var focusables = lb.querySelectorAll("button:not([disabled])");
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
    });
  }

  function renderAll() {
    var featured = getFeatured();
    var studio = getStudio();
    if (!featured) return;

    updateDocumentTitle(featured, studio);
    renderHero(featured);
    renderGifs(featured);
    renderFeatures(featured);
    renderGallery(featured);
    syncSupportEmail(studio);

    if (lightboxOpen) {
      updateLightboxContent();
    }
  }

  function init() {
    renderAll();
    bindLightbox();
    document.addEventListener("langchange", function () {
      renderAll();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
