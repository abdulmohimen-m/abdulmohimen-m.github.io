# Meho Creations — Studio Hub

Official GitHub Pages website for **Meho Creations**, featuring **Dino Dash: Extinction Run**, our published [itch.io](https://meho-creations.itch.io/) games, the **GameShell** Godot 4 UI framework, and our bilingual Google Play privacy policy.

## Site Structure

```text
abdulmohimen-m.github.io/
├── index.html          # Main hub (Hero spotlight, filterable games, tools, support)
├── dino-dash/          # Dedicated Dino Dash: Extinction Run showcase + lightbox
├── privacy/            # Bilingual (EN/AR) Google Play privacy policy
├── 404.html            # Friendly fallback page (uses root-absolute asset URLs)
├── data/
│   └── catalog.js      # Single source of truth for studio info, games, and tools
├── css/
│   ├── tokens.css      # Playful Arcade Light design tokens
│   └── styles.css      # Responsive + RTL logical-property stylesheet
├── js/
│   ├── i18n.js         # EN / AR dictionary & RTL switcher (persisted in localStorage)
│   ├── chrome.js       # Shared sticky navbar, mobile drawer, footer, and toast helper
│   ├── hub.js          # Dynamic renderer for index.html
│   └── dinodash.js     # Dynamic renderer & accessible lightbox for dino-dash/
├── assets/
│   ├── brand/          # Meho Creations SVG logo and favicon
│   ├── dino-dash/      # WebP covers/screenshots, icon, and animated GIFs
│   └── itch/           # Local cover thumbnails downloaded from itch.io
└── .nojekyll           # Serves static files directly on GitHub Pages
```

## Updating the Catalog

All game cards, tool cards, Dino Dash assets, and links live in [`data/catalog.js`](data/catalog.js). All asset paths are root-relative **without** a leading slash (e.g., `assets/itch/my-game.png`).

### Go Live with the Google Play Store Link

Open `data/catalog.js` and fill in `MEHO_CATALOG.featured.playStoreUrl`:

```js
featured: {
  id: "dino-dash",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.mehocreations.dinodash",
  demoPlayStoreUrl: "https://play.google.com/store/apps/details?id=com.mehocreations.dinodash.demo",
  ...
}
```

Leaving both `playStoreUrl` and `demoPlayStoreUrl` empty (`""`) shows **Google Play — Coming Soon** on both `/` and `/dino-dash/`. Setting `demoPlayStoreUrl` activates **Try Free Lite on Google Play**, and setting `playStoreUrl` activates the Full Game button too.

### Adding a New Game

1. Save the game's cover thumbnail inside `assets/itch/<slug>.<ext>` (630×500 or 315×250 looks crispest).
2. Append a new entry to `MEHO_CATALOG.games` in `data/catalog.js`:

```js
{
  id: "my-new-game",
  tier: "release", // "release" for polished releases, "jam" for Game Jams & Experiments
  title: { en: "My New Game", ar: "لعبتي الجديدة" },
  summary: {
    en: "One short sentence describing the game.",
    ar: "جملة قصيرة تصف اللعبة."
  },
  genre: { en: "Arcade", ar: "أركيد" },
  tags: [{ en: "Arcade", ar: "أركيد" }],
  platforms: ["web"], // matches filter pills automatically (android, windows, web, ...)
  status: { en: "Released", ar: "متوفرة" },
  price: { current: "Free", original: null, sale: null, isFree: true },
  cover: "assets/itch/my-new-game.png",
  isFeatured: false,
  isInternal: false,
  url: "https://meho-creations.itch.io/my-new-game",
  itchUrl: "https://meho-creations.itch.io/my-new-game"
}
```

## Bilingual EN / AR Support

- Toggle between English (`ltr`) and Arabic (`rtl`) using the navbar button (`العربية` / `EN`).
- The choice persists in `localStorage` under `meho_lang`.
- Dynamic content picks `{ en, ar }` fields via `MehoI18n.pick()`, and static bilingual blocks (like `/privacy/`) use `.lang-en` / `.lang-ar` wrappers.

## Local Preview

```bash
python -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.
