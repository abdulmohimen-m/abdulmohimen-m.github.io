/* ==========================================================================
   Meho Creations — Bilingual i18n Engine (EN / AR)
   Exposes window.MehoI18n
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "meho_lang";
  var SUPPORTED = { en: true, ar: true };

  var DICT = {
    en: {
      // Brand & Skip
      "brand.name": "Meho Creations",
      "brand.tagline": "Indie Games & Dev Tools",
      "a11y.skipToContent": "Skip to content",

      // Navbar
      "nav.games": "Games",
      "nav.releases": "Releases",
      "nav.jams": "Game Jams",
      "nav.dinoDash": "Dino Dash",
      "nav.tools": "Tools",
      "nav.privacy": "Privacy",
      "nav.support": "Support",
      "nav.langSwitch": "العربية",
      "nav.langSwitchAria": "Switch language to Arabic",
      "nav.menuOpenAria": "Open navigation menu",
      "nav.menuCloseAria": "Close navigation menu",

      // Footer
      "footer.itch": "itch.io",
      "footer.github": "GitHub",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Service",
      "footer.email": "Email Support",
      "footer.copyright": "© 2026 Meho Creations. All rights reserved.",
      "footer.madeWith": "Built with care for players & makers.",

      // Hub Hero & Spotlight
      "hub.eyebrow": "Indie Game Studio",
      "hub.heroTitle": "Playful games, built to spark joy.",
      "hub.heroSubtitle": "Welcome to Meho Creations — home to colorful arcade games, chaotic multiplayer races, and handy open-source tools for creators.",
      "hub.heroCtaGames": "Browse Games",
      "hub.heroCtaDino": "Explore Dino Dash",
      "hub.heroCtaJams": "Browse Game Jams",
      "hub.spotlightBadge": "Flagship Release",
      "hub.spotlightCta": "Explore Dino Dash",
      "hub.moreReleasesTitle": "More Polished Releases",
      "hub.jamsEyebrow": "Game Jams & Prototypes",
      "hub.jamsTitle": "Game Jams & Experiments",
      "hub.jamsSubtitle": "Weekend jam entries and quick prototypes — playable free in your browser on itch.io.",
      "hub.jamsMoreItch": "All on itch.io",
      "hub.playStoreSoon": "Google Play — Coming Soon",
      "hub.playStoreLive": "Get it on Google Play",
      "hub.playStoreDemoLive": "Try Free Lite on Google Play",
      "hub.playStoreFullLive": "Full Game on Google Play",

      // Hub Games Section
      "hub.gamesEyebrow": "Arcade Catalog",
      "hub.gamesTitle": "Games",
      "hub.gamesSubtitle": "Jump into prehistoric racing chaos or play our published indie releases on itch.io.",
      "hub.filterAll": "All",
      "hub.filterMobile": "Mobile",
      "hub.filterAndroid": "Android",
      "hub.filterDesktop": "Desktop",
      "hub.filterWindows": "Windows",
      "hub.filterWeb": "Web",
      "hub.filterLinux": "Linux",
      "hub.filterMac": "macOS",
      "hub.filterEmpty": "No games match this platform filter yet.",
      "hub.ctaViewGame": "View Game",
      "hub.ctaPlayItch": "Play on itch.io",
      "hub.badgeFree": "Free",

      // Hub Tools Section
      "hub.toolsEyebrow": "For Developers",
      "hub.toolsTitle": "Developer Tools",
      "hub.toolsSubtitle": "Lightweight, open-source helpers crafted while building games.",
      "hub.toolOpenSite": "Open Website",
      "hub.toolViewGithub": "View on GitHub",
      "hub.toolViewItch": "View on itch.io",

      // Hub Support Section
      "hub.supportEyebrow": "Say Hello",
      "hub.supportTitle": "Support & Connect",
      "hub.supportSubtitle": "Questions about Dino Dash, bug reports, press inquiries, or feedback? Reach out anytime.",
      "hub.copyEmail": "Copy Email",
      "hub.emailCopied": "Email copied to clipboard!",
      "hub.copyFailed": "Could not copy — please use the email link.",
      "hub.sendEmail": "Send Email",
      "hub.visitItch": "Follow on itch.io",
      "hub.visitGithub": "View GitHub",
      "hub.readPrivacy": "Privacy Policy",

      // Dino Dash Page
      "dino.breadcrumbHome": "Meho Creations",
      "dino.breadcrumbCurrent": "Dino Dash: Extinction Run",
      "dino.backToHub": "Back to All Games",
      "dino.badgeFeatured": "Prehistoric Party Racer",
      "dino.badgeAndroid": "Android",
      "dino.badgeWindows": "Windows Desktop",
      "dino.badgeBilingual": "EN / AR Support",
      "dino.playStoreSoon": "Google Play — Coming Soon",
      "dino.playStoreLive": "Get it on Google Play",
      "dino.playStoreDemoLive": "Try Free Lite on Google Play",
      "dino.playStoreFullLive": "Full Game on Google Play",
      "dino.gifsEyebrow": "In Motion",
      "dino.gifsTitle": "Action Highlights",
      "dino.gifsSubtitle": "Wild power-ups, seismic belly flops, and zero-mercy dino kart chaos.",
      "dino.featuresEyebrow": "What's Inside",
      "dino.featuresTitle": "Key Features",
      "dino.featuresSubtitle": "Fast, readable arcade action tuned for quick rounds with friends or solo runs.",
      "dino.galleryEyebrow": "Screenshots",
      "dino.galleryTitle": "Inside the Race",
      "dino.gallerySubtitle": "Click any screenshot to inspect it full screen.",
      "dino.galleryZoom": "View full size",
      "dino.supportTitle": "Need help with Dino Dash?",
      "dino.supportSubtitle": "Read our Google Play privacy policy or email our support inbox directly.",
      "dino.supportPrivacy": "Read Privacy Policy",
      "dino.supportEmail": "Contact Support",

      // Lightbox
      "lightbox.dialogLabel": "Screenshot viewer",
      "lightbox.close": "Close screenshot viewer",
      "lightbox.prev": "Previous screenshot",
      "lightbox.next": "Next screenshot",

      // Privacy Page
      "privacy.breadcrumbHome": "Meho Creations",
      "privacy.breadcrumbCurrent": "Privacy Policy",
      "privacy.backToHub": "Back to Home",
      "privacy.viewDinoDash": "Dino Dash Page",
      "privacy.eyebrow": "Google Play Compliance",
      "privacy.title": "Privacy Policy",
      "privacy.effectiveBadge": "Effective: December 21, 2026",
      "privacy.packageBadge": "Package: com.mehocreations.dinodash & .demo",

      // Terms Page
      "terms.breadcrumbHome": "Meho Creations",
      "terms.breadcrumbCurrent": "Terms of Service",
      "terms.eyebrow": "Google Play Compliance",
      "terms.title": "Terms of Service",
      "terms.effectiveBadge": "Effective: December 24, 2026",
      "terms.packageBadge": "Package: com.mehocreations.dinodash & .demo",

      // 404 Page
      "notfound.title": "Page Not Found",
      "notfound.message": "Oops! That level doesn't exist. It may have moved, or a raptor ran off with the link.",
      "notfound.homeCta": "Back to Home",
      "notfound.dinoCta": "Explore Dino Dash"
    },
    ar: {
      // Brand & Skip
      "brand.name": "Meho Creations",
      "brand.tagline": "ألعاب مستقلة وأدوات للمطورين",
      "a11y.skipToContent": "تخطَّ إلى المحتوى",

      // Navbar
      "nav.games": "الألعاب",
      "nav.releases": "الإصدارات",
      "nav.jams": "ألعاب الجيم جام",
      "nav.dinoDash": "داينو داش",
      "nav.tools": "الأدوات",
      "nav.privacy": "الخصوصية",
      "nav.support": "الدعم",
      "nav.langSwitch": "EN",
      "nav.langSwitchAria": "التبديل إلى اللغة الإنجليزية",
      "nav.menuOpenAria": "فتح قائمة التنقل",
      "nav.menuCloseAria": "إغلاق قائمة التنقل",

      // Footer
      "footer.itch": "itch.io",
      "footer.github": "GitHub",
      "footer.privacy": "سياسة الخصوصية",
      "footer.terms": "شروط الاستخدام",
      "footer.email": "راسل الدعم",
      "footer.copyright": "© 2026 Meho Creations. جميع الحقوق محفوظة.",
      "footer.madeWith": "صُنعت بشغف للاعبين والمطورين.",

      // Hub Hero & Spotlight
      "hub.eyebrow": "استوديو ألعاب مستقل",
      "hub.heroTitle": "ألعاب مرحة، صُممت لتصنع الابتسامة.",
      "hub.heroSubtitle": "أهلاً بك في Meho Creations — بيت ألعاب الآركيد الملوّنة، وسباقات اللاعبين المتعددين، وأدوات التطوير مفتوحة المصدر.",
      "hub.heroCtaGames": "تصفح الألعاب",
      "hub.heroCtaDino": "اكتشف داينو داش",
      "hub.heroCtaJams": "تصفح ألعاب الجيم جام",
      "hub.spotlightBadge": "الإصدار الرئيسي",
      "hub.spotlightCta": "اكتشف داينو داش",
      "hub.moreReleasesTitle": "إصدارات كاملة أخرى",
      "hub.jamsEyebrow": "جيم جام وتجارب",
      "hub.jamsTitle": "ألعاب الجيم جام والتجارب",
      "hub.jamsSubtitle": "مشاريع سريعة من مسابقات الجيم جام ونماذج تجريبية — يمكنك لعبها مجاناً في المتصفح على itch.io.",
      "hub.jamsMoreItch": "الكل على itch.io",
      "hub.playStoreSoon": "Google Play — قريبًا",
      "hub.playStoreLive": "احصل عليها من Google Play",
      "hub.playStoreDemoLive": "جرّب النسخة المجانية على Google Play",
      "hub.playStoreFullLive": "النسخة الكاملة على Google Play",

      // Hub Games Section
      "hub.gamesEyebrow": "كتالوج الآركيد",
      "hub.gamesTitle": "الألعاب",
      "hub.gamesSubtitle": "انطلق في فوضى سباق الديناصورات أو جرّب ألعابنا المنشورة على itch.io.",
      "hub.filterAll": "الكل",
      "hub.filterMobile": "الجوال",
      "hub.filterAndroid": "أندرويد",
      "hub.filterDesktop": "الكمبيوتر",
      "hub.filterWindows": "ويندوز",
      "hub.filterWeb": "المتصفح",
      "hub.filterLinux": "لينكس",
      "hub.filterMac": "macOS",
      "hub.filterEmpty": "لا توجد ألعاب مطابقة لهذا الفلتر حاليًا.",
      "hub.ctaViewGame": "عرض اللعبة",
      "hub.ctaPlayItch": "العب على itch.io",
      "hub.badgeFree": "مجانية",

      // Hub Tools Section
      "hub.toolsEyebrow": "للمطورين",
      "hub.toolsTitle": "أدوات التطوير",
      "hub.toolsSubtitle": "أدوات خفيفة ومفتوحة المصدر صُممت أثناء تطوير الألعاب.",
      "hub.toolOpenSite": "زيارة الموقع",
      "hub.toolViewGithub": "عرض على GitHub",
      "hub.toolViewItch": "عرض على itch.io",

      // Hub Support Section
      "hub.supportEyebrow": "تواصل معنا",
      "hub.supportTitle": "الدعم والتواصل",
      "hub.supportSubtitle": "هل لديك سؤال حول داينو داش أو بلاغ عن مشكلة أو اقتراح؟ يسعدنا تواصلك في أي وقت.",
      "hub.copyEmail": "نسخ البريد",
      "hub.emailCopied": "تم نسخ البريد الإلكتروني!",
      "hub.copyFailed": "تعذّر النسخ — يمكنك استخدام رابط البريد مباشرة.",
      "hub.sendEmail": "إرسال بريد",
      "hub.visitItch": "صفحة itch.io",
      "hub.visitGithub": "حساب GitHub",
      "hub.readPrivacy": "سياسة الخصوصية",

      // Dino Dash Page
      "dino.breadcrumbHome": "Meho Creations",
      "dino.breadcrumbCurrent": "داينو داش: سباق الانقراض",
      "dino.backToHub": "العودة لجميع الألعاب",
      "dino.badgeFeatured": "سباق حفلات من عصر ما قبل التاريخ",
      "dino.badgeAndroid": "أندرويد",
      "dino.badgeWindows": "ويندوز",
      "dino.badgeBilingual": "يدعم العربية والإنجليزية",
      "dino.playStoreSoon": "Google Play — قريبًا",
      "dino.playStoreLive": "احصل عليها من Google Play",
      "dino.playStoreDemoLive": "جرّب النسخة المجانية على Google Play",
      "dino.playStoreFullLive": "النسخة الكاملة على Google Play",
      "dino.gifsEyebrow": "لقطات متحركة",
      "dino.gifsTitle": "أبرز لحظات الأكشن",
      "dino.gifsSubtitle": "قدرات جنونية وقفزات ساحقة وفوضى سباقات لا تهدأ.",
      "dino.featuresEyebrow": "ماذا ينتظرك؟",
      "dino.featuresTitle": "أبرز المميزات",
      "dino.featuresSubtitle": "حماس آركيد سريع وواضح مثالي للجولات القصيرة مع الأصدقاء أو بمفردك.",
      "dino.galleryEyebrow": "معرض الصور",
      "dino.galleryTitle": "لقطات من داخل السباق",
      "dino.gallerySubtitle": "اضغط على أي صورة لعرضها بحجمها الكامل.",
      "dino.galleryZoom": "تكبير الصورة",
      "dino.supportTitle": "هل تحتاج مساعدة في داينو داش؟",
      "dino.supportSubtitle": "اطّلع على سياسة الخصوصية الخاصة بمتجر Google Play أو راسلنا مباشرة.",
      "dino.supportPrivacy": "اقرأ سياسة الخصوصية",
      "dino.supportEmail": "تواصل مع الدعم",

      // Lightbox
      "lightbox.dialogLabel": "عارض لقطات الشاشة",
      "lightbox.close": "إغلاق عارض الصور",
      "lightbox.prev": "الصورة السابقة",
      "lightbox.next": "الصورة التالية",

      // Privacy Page
      "privacy.breadcrumbHome": "Meho Creations",
      "privacy.breadcrumbCurrent": "سياسة الخصوصية",
      "privacy.backToHub": "العودة للرئيسية",
      "privacy.viewDinoDash": "صفحة داينو داش",
      "privacy.eyebrow": "التوافق مع Google Play",
      "privacy.title": "سياسة الخصوصية",
      "privacy.effectiveBadge": "تاريخ السريان: 21 ديسمبر 2026",
      "privacy.packageBadge": "المعرّف: com.mehocreations.dinodash و .demo",

      // Terms Page
      "terms.breadcrumbHome": "Meho Creations",
      "terms.breadcrumbCurrent": "شروط الاستخدام",
      "terms.eyebrow": "التوافق مع Google Play",
      "terms.title": "شروط الاستخدام",
      "terms.effectiveBadge": "تاريخ السريان: 24 ديسمبر 2026",
      "terms.packageBadge": "المعرّف: com.mehocreations.dinodash و .demo",

      // 404 Page
      "notfound.title": "الصفحة غير موجودة",
      "notfound.message": "عذرًا! هذه المرحلة غير موجودة. ربما نُقلت الصفحة أو اختطف أحد الديناصورات الرابط.",
      "notfound.homeCta": "العودة للرئيسية",
      "notfound.dinoCta": "اكتشف داينو داش"
    }
  };

  function readStoredLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED[saved]) return saved;
    } catch (e) {
      // Ignore storage access errors (private browsing / restricted iframes)
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage access errors
    }
  }

  var currentLang = readStoredLang();

  function applyDocumentLang(lang) {
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  }

  function t(key, fallback) {
    var table = DICT[currentLang] || DICT.en;
    if (Object.prototype.hasOwnProperty.call(table, key)) {
      return table[key];
    }
    if (Object.prototype.hasOwnProperty.call(DICT.en, key)) {
      return DICT.en[key];
    }
    return fallback !== undefined ? fallback : key;
  }

  function pick(obj) {
    if (obj === null || obj === undefined) return "";
    if (typeof obj === "string") return obj;
    if (typeof obj === "object") {
      return obj[currentLang] !== undefined
        ? obj[currentLang]
        : (obj.en !== undefined ? obj.en : "");
    }
    return String(obj);
  }

  function apply(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (key) nodes[i].textContent = t(key);
    }

    var htmlNodes = scope.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var hKey = htmlNodes[j].getAttribute("data-i18n-html");
      if (hKey) htmlNodes[j].innerHTML = t(hKey);
    }

    var ariaNodes = scope.querySelectorAll("[data-i18n-aria]");
    for (var k = 0; k < ariaNodes.length; k++) {
      var aKey = ariaNodes[k].getAttribute("data-i18n-aria");
      if (aKey) ariaNodes[k].setAttribute("aria-label", t(aKey));
    }

    var titleNodes = scope.querySelectorAll("[data-i18n-title]");
    for (var m = 0; m < titleNodes.length; m++) {
      var tKey = titleNodes[m].getAttribute("data-i18n-title");
      if (tKey) titleNodes[m].setAttribute("title", t(tKey));
    }

    var placeholderNodes = scope.querySelectorAll("[data-i18n-placeholder]");
    for (var p = 0; p < placeholderNodes.length; p++) {
      var pKey = placeholderNodes[p].getAttribute("data-i18n-placeholder");
      if (pKey) placeholderNodes[p].setAttribute("placeholder", t(pKey));
    }
  }

  function setLang(lang) {
    if (!SUPPORTED[lang]) return currentLang;
    currentLang = lang;
    saveLang(lang);
    applyDocumentLang(lang);
    apply(document);
    var ev;
    try {
      ev = new CustomEvent("langchange", { detail: { lang: lang } });
    } catch (e) {
      ev = document.createEvent("CustomEvent");
      ev.initCustomEvent("langchange", true, true, { lang: lang });
    }
    window.dispatchEvent(ev);
    document.dispatchEvent(ev);
    return lang;
  }

  function toggle() {
    return setLang(currentLang === "ar" ? "en" : "ar");
  }

  function getLang() {
    return currentLang;
  }

  // Apply lang/dir synchronously before first paint to prevent flash
  applyDocumentLang(currentLang);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      apply(document);
    });
  } else {
    apply(document);
  }

  window.MehoI18n = {
    getLang: getLang,
    setLang: setLang,
    toggle: toggle,
    t: t,
    pick: pick,
    apply: apply,
    STORAGE_KEY: STORAGE_KEY
  };
})();
