/**
 * Meho Creations — Verified Site Catalog
 * All asset paths are root-relative WITHOUT a leading slash so pages can prefix `${root}/`.
 * Only Dino Dash: Extinction Run and listings publicly displayed on https://meho-creations.itch.io/ are included.
 */
window.MEHO_CATALOG = {
  studio: {
    name: "Meho Creations",
    nameAr: "ميهو كريشنز",
    email: "mehocreations.support@gmail.com",
    itchUrl: "https://meho-creations.itch.io/",
    githubUrl: "https://github.com/abdulmohimen-m",
    tagline: {
      en: "Playful indie games, slapstick arcade chaos, and modular Godot 4 developer tools.",
      ar: "ألعاب مستقلة مرحة، فوضى أركيد ممتعة، وأدوات تطوير معيارية لمحرك Godot 4."
    }
  },

  featured: {
    id: "dino-dash",
    slug: "dino-dash-extinction-run",
    packageId: "com.mehocreations.dinodash",
    demoPackageId: "com.mehocreations.dinodash.demo",
    playStoreUrl: "", // Full Paid Game URL (leave empty while Coming Soon)
    demoPlayStoreUrl: "", // Free 1-Track Lite Demo URL (leave empty while Coming Soon)
    itchUrl: "https://meho-creations.itch.io/dino-dash-extinction-run",
    title: {
      en: "Dino Dash: Extinction Run",
      ar: "داينو داش: سباق الانقراض"
    },
    tagline: {
      en: "Eat nuclear chilies, belly-flop friends off bridges, and outrun lava! 65 million years of bad decisions in 60 seconds.",
      ar: "التهم الفلفل الحارق، أسقط أصدقاءك عن الجسور، واهرب من الحمم! 65 مليون سنة من القرارات السيئة في 60 ثانية."
    },
    summary: {
      en: "A hand-inked, chaotic 2.5D slapstick arcade racer where you don't need to outrun the apocalypse — you just need to outrun the dinosaur next to you. Sprint across 12 wild prehistoric biomes with 8 wacky racers, fiery chili boosts, Mystery Egg sabotage, and a Kid & Family Party Mode.",
      ar: "لعبة سباق أركيد فوضوية ومضحكة بأسلوب 2.5D مرسوم باليد؛ لا تحتاج أن تسبق نهاية العالم، بل يكفي أن تسبق الديناصور بجانبك! تسابق عبر 12 بيئة ما قبل التاريخ مع 8 متسابقين غريبي الأطوار، معززات الفلفل الناري، فخاخ البيض الغامض، ووضع حفلات مناسب للعائلة والأطفال."
    },
    genre: { en: "Racing", ar: "سباقات" },
    status: { en: "In Development", ar: "قيد التطوير" },
    price: {
      current: "$2.50",
      original: "$5.00",
      sale: "-50%",
      isFree: false
    },
    platforms: ["android", "windows", "web"],
    platformDetails: [
      {
        id: "android",
        label: { en: "Android (Google Play)", ar: "أندرويد (Google Play)" },
        status: { en: "Coming Soon", ar: "قريباً" }
      },
      {
        id: "windows",
        label: { en: "Windows Desktop", ar: "ويندوز (سطح المكتب)" },
        status: { en: "Available on itch.io", ar: "متوفر على itch.io" }
      },
      {
        id: "web",
        label: { en: "Play in Browser", ar: "العب في المتصفح" },
        status: { en: "Demo on itch.io", ar: "نسخة ويب على itch.io" }
      }
    ],
    badges: [
      { en: "Featured Release", ar: "الإصدار المميز", variant: "amber" },
      { en: "2.5D Arcade Racer", ar: "سباق أركيد 2.5D", variant: "sky" },
      { en: "4 Languages", ar: "4 لغات", variant: "teal" },
      { en: "Family Friendly", ar: "مناسبة للعائلة", variant: "emerald" }
    ],
    assets: {
      hero: "assets/dino-dash/hero.webp",
      feature: "assets/dino-dash/feature.webp",
      card: "assets/dino-dash/card.webp",
      icon: "assets/dino-dash/icon.png",
      favicon: "assets/dino-dash/favicon.png"
    },
    features: [
      {
        icon: "🗺️",
        title: { en: "12 Wild Biomes • 4 Acts", ar: "12 بيئة برية • 4 فصول" },
        desc: {
          en: "Sprint from Sunny Dino Meadow and Coral Tide Coast through Crystal Cavern, Mammoth Glacier Run, and twin-meteor Extinction Crater.",
          ar: "انطلق من مرج الديناصورات المشمس وساحل المرجان إلى الكهف البلوري، النهر الجليدي، وفوهة الانقراض وسط النيازك."
        }
      },
      {
        icon: "🦖",
        title: { en: "8 Wacky Racers", ar: "8 متسابقين مجانين" },
        desc: {
          en: "Pick Rexy, Puff, Tank, or Zippy — plus unlock 4 Act Boss Heroes: Ace, Bonk, Dozer, and Sizzler across the expedition.",
          ar: "اختر ريكسي أو باف أو تانك أو زيبي، وافتح 4 زعماء قابلين للعب: إيس، بونك، دوزر، وسيزلر خلال الحملة."
        }
      },
      {
        icon: "🌶️",
        title: { en: "Spicy Fire-Dash & Egg Traps", ar: "انطلاقة الفلفل وفخاخ البيض" },
        desc: {
          en: "Chomp Ghost Peppers into a roaring missile, crack Mystery Eggs for Tar Blobs, angry hatchlings, and aerial Ptero-Egg splats.",
          ar: "التهم الفلفل الحارق لتتحول إلى صاروخ مشتعل، واكسر البيض الغامض لإطلاق القطران وصغار الديناصورات الغاضبة."
        }
      },
      {
        icon: "💥",
        title: { en: "Belly-Flops & Bridge Shoves", ar: "قفزات البطن والدفع من الجسور" },
        desc: {
          en: "Launch off wooden cliff ramps, pull mid-air belly-flops, and hip-check rivals off narrow unrailed bridges while outrunning magma.",
          ar: "اقفز من المنحدرات الخشبية ونفّذ قفزات البطن، وادفع منافسيك عن الجسور الضيقة أثناء هروبك من تسونامي الحمم."
        }
      },
      {
        icon: "🎉",
        title: { en: "Kid & Family Party Mode", ar: "وضع حفلات العائلة والأطفال" },
        desc: {
          en: "One click balances racer stats, adds forgiving safety nets, and unlocks bosses just for crossing the finish line.",
          ar: "نقرة واحدة توازن قدرات المتسابقين، تضيف شبكات أمان مريحة، وتفتح الزعماء بمجرد عبور خط النهاية."
        }
      },
      {
        icon: "🌍",
        title: { en: "English, Arabic, Spanish & Japanese", ar: "إنجليزي، عربي، إسباني وياباني" },
        desc: {
          en: "Built from the ground up with full Arabic RTL mirroring, touch-ready mobile HUD, and full keyboard, mouse, and gamepad rebinding.",
          ar: "مصممة لدعم العربية الكامل من اليمين لليسار (RTL)، وواجهة لمس مريحة للهاتف، وتخصيص أزرار لوحة المفاتيح ويد التحكم."
        }
      }
    ],
    gifs: [
      {
        src: "assets/dino-dash/gif_01_rocket_pepper.gif",
        title: { en: "Rocket Pepper Dash", ar: "انطلاقة الفلفل الصاروخية" },
        caption: {
          en: "Chomp a Ghost Pepper and blast past the entire pack in a trail of smoke and flames.",
          ar: "التهم الفلفل الناري وانطلق كالصاروخ متجاوزاً الجميع وسط الدخان واللهب."
        },
        alt: {
          en: "Dino Dash gameplay GIF showing a dinosaur blasting forward with a Rocket Pepper boost",
          ar: "لقطة متحركة من لعبة داينو داش تُظهر ديناصوراً يندفع بقوة الفلفل الصاروخي"
        }
      },
      {
        src: "assets/dino-dash/gif_02_belly_flop.gif",
        title: { en: "Mid-Air Belly-Flop", ar: "قفزة البطن في الهواء" },
        caption: {
          en: "Launch off steep ramps and slam down with glorious prehistoric hang-time.",
          ar: "حلق من المنحدرات العالية واهبط بقفزة بطن مدوية توقف المنافسين."
        },
        alt: {
          en: "Dino Dash gameplay GIF showing a mid-air belly-flop slam",
          ar: "لقطة متحركة من داينو داش تُظهر قفزة بطن جوية مضحكة"
        }
      },
      {
        src: "assets/dino-dash/gif_03_fire_fart_opponent.gif",
        title: { en: "Fire-Blast Sabotage", ar: "هجوم اللهب العكسي" },
        caption: {
          en: "Leave rivals coughing sparks and tumbling backward when chaos hits maximum heat.",
          ar: "اترك منافسيك يتعثرون خلفك مع دفعة نارية ساخرة عند اشتداد الفوضى."
        },
        alt: {
          en: "Dino Dash gameplay GIF showing a fiery boost blasting an opponent behind",
          ar: "لقطة متحركة من داينو داش تُظهر معزز اللهب يطيح بأحد المنافسين"
        }
      }
    ],
    screenshots: [
      {
        src: "assets/dino-dash/shot_01.webp",
        caption: { en: "Volcano Chaos — 4-dino pack racing ahead of lava", ar: "فوضى البركان — سباق رباعي أمام الحمم" },
        alt: { en: "Volcano chaos race screenshot in Dino Dash", ar: "لقطة شاشة لسباق فوضى البركان في داينو داش" }
      },
      {
        src: "assets/dino-dash/shot_02.webp",
        caption: { en: "Character Select — Meet Rexy, Puff, Tank & Zippy", ar: "اختيار الشخصية — تعرّف على ريكسي وباف وتانك وزيبي" },
        alt: { en: "Character selection screen in Dino Dash", ar: "شاشة اختيار الشخصيات في داينو داش" }
      },
      {
        src: "assets/dino-dash/shot_03.webp",
        caption: { en: "Mammoth Glacier Run — Slippery downhill chaos", ar: "مضمار النهر الجليدي — فوضى التزلج السريع" },
        alt: { en: "Glacier track race screenshot in Dino Dash", ar: "لقطة شاشة من مضمار النهر الجليدي في داينو داش" }
      },
      {
        src: "assets/dino-dash/shot_04.webp",
        caption: { en: "Extinction Impact Crater — Survive the climax run", ar: "فوهة الانقراض — انجُ من أخطر مضامير النهاية" },
        alt: { en: "Extinction Crater track screenshot in Dino Dash", ar: "لقطة شاشة من مضمار فوهة الانقراض في داينو داش" }
      },
      {
        src: "assets/dino-dash/shot_05.webp",
        caption: { en: "Victory Podium — Crown the fastest dino standing", ar: "منصة التتويج — احتفل بأسرع ديناصور" },
        alt: { en: "Victory podium celebration screen in Dino Dash", ar: "شاشة منصة التتويج في داينو داش" }
      },
      {
        src: "assets/dino-dash/shot_06.webp",
        caption: { en: "Expedition World Map — 12 tracks across 4 acts", ar: "خريطة الحملة — 12 مضماراً عبر 4 فصول" },
        alt: { en: "Expedition world map screen in Dino Dash", ar: "خريطة عالم الحملة في داينو داش" }
      },
      {
        src: "assets/dino-dash/shot_07.webp",
        caption: { en: "Rune Rail Super Blast — High-speed crystal finale", ar: "انفجار مسار الرون — سرعة خارقة بين البلورات" },
        alt: { en: "Rune Rail super blast effect in Dino Dash", ar: "لقطة شاشة لانفجار مسار الرون الفائق في داينو داش" }
      }
    ]
  },

  games: [
    {
      id: "dino-dash",
      tier: "release",
      title: { en: "Dino Dash: Extinction Run", ar: "داينو داش: سباق الانقراض" },
      summary: {
        en: "Eat nuclear chilies, belly-flop friends off bridges, and outrun lava! 65 million years of bad decisions in 60 seconds.",
        ar: "التهم الفلفل الحارق، أسقط أصدقاءك عن الجسور، واهرب من الحمم! سباق أركيد 2.5D فوضوي لـ 8 شخصيات."
      },
      genre: { en: "Racing", ar: "سباقات" },
      tags: [
        { en: "Arcade", ar: "أركيد" },
        { en: "Dinosaurs", ar: "ديناصورات" },
        { en: "Family Friendly", ar: "عائلية" }
      ],
      platforms: ["android", "windows", "web"],
      status: { en: "In Development", ar: "قيد التطوير" },
      price: { current: "$2.50", original: "$5.00", sale: "-50%", isFree: false },
      cover: "assets/dino-dash/card.webp",
      isFeatured: true,
      isInternal: true,
      internalPath: "dino-dash/",
      url: "https://meho-creations.itch.io/dino-dash-extinction-run",
      itchUrl: "https://meho-creations.itch.io/dino-dash-extinction-run"
    },
    {
      id: "peace-was-never-that-hard",
      tier: "jam",
      title: { en: "Peace Was Never That Hard", ar: "السلام لم يكن بهذه الصعوبة" },
      summary: {
        en: "Good intentions. Terrible cosmic motor skills. Survive 5 first-contact missions without launching the Ambassador!",
        ar: "نوايا حسنة ومهارات تحكم كونية كارثية! أنجز 5 مهمات اتصال فضائي أول دون قذف السفير في الهواء!"
      },
      genre: { en: "Simulation", ar: "محاكاة" },
      tags: [
        { en: "Comedy", ar: "كوميديا" },
        { en: "Physics", ar: "فيزياء" },
        { en: "Aliens", ar: "فضائيون" }
      ],
      platforms: ["web"],
      status: { en: "Released", ar: "متوفرة" },
      price: { current: "Free", original: null, sale: null, isFree: true },
      cover: "assets/itch/peace-was-never-that-hard.gif",
      isFeatured: false,
      isInternal: false,
      url: "https://meho-creations.itch.io/peace-was-never-that-hard",
      itchUrl: "https://meho-creations.itch.io/peace-was-never-that-hard"
    },
    {
      id: "shellshock-catch",
      tier: "jam",
      title: { en: "Shellshock & Catch", ar: "شيل شوك آند كاتش" },
      summary: {
        en: "Catch your grumpy acorn partner mid-flight to supercharge every bounce in a twilight woodland arena!",
        ar: "التقط شريكك البلوط الغاضب في منتصف الطيران لمضاعفة قوة كل ارتداد في حلبة غابة عند الغسق!"
      },
      genre: { en: "Action", ar: "أكشن" },
      tags: [
        { en: "Arcade", ar: "أركيد" },
        { en: "Hand-drawn", ar: "مرسومة يدوياً" },
        { en: "Score Attack", ar: "تحقيق الأرقام" }
      ],
      platforms: ["web"],
      status: { en: "Released", ar: "متوفرة" },
      price: { current: "Free", original: null, sale: null, isFree: true },
      cover: "assets/itch/shellshock-catch.png",
      isFeatured: false,
      isInternal: false,
      url: "https://meho-creations.itch.io/shellshock-catch",
      itchUrl: "https://meho-creations.itch.io/shellshock-catch"
    },
    {
      id: "stitch-the-abyss",
      tier: "jam",
      title: { en: "Stitch the Abyss", ar: "خيط الهاوية" },
      summary: {
        en: "A tense horror survival tale about a corrupted cloth that stitches wounds shut — best played fullscreen with headphones.",
        ar: "قصة رعب وبقاء مشوّقة حول قطعة قماش ملعونة تُخيط الجروح تلقائياً — يُفضّل لعبها بملء الشاشة مع السماعات."
      },
      genre: { en: "Survival", ar: "بقاء" },
      tags: [
        { en: "Horror", ar: "رعب" },
        { en: "Story", ar: "قصة" }
      ],
      platforms: ["web"],
      status: { en: "Released", ar: "متوفرة" },
      price: { current: "Free", original: null, sale: null, isFree: true },
      cover: "assets/itch/stitch-the-abyss.png",
      isFeatured: false,
      isInternal: false,
      url: "https://meho-creations.itch.io/stitch-the-abyss",
      itchUrl: "https://meho-creations.itch.io/stitch-the-abyss"
    },
    {
      id: "overclocked",
      tier: "jam",
      title: { en: "Overclocked", ar: "أوفركلوكد" },
      summary: {
        en: "Crank a massive rotor to power an entire city on beat while juggling sudden emergencies and power surges.",
        ar: "أدِر مولداً عملاقاً لتشغيل مدينة كاملة على إيقاع الموسيقى بينما تتعامل مع الطوارئ المفاجئة واندفاعات الطاقة."
      },
      genre: { en: "Arcade", ar: "أركيد" },
      tags: [
        { en: "Rhythm", ar: "إيقاع" },
        { en: "Fast-Paced", ar: "سريعة الإيقاع" }
      ],
      platforms: ["web"],
      status: { en: "In Development", ar: "قيد التطوير" },
      price: { current: "Free", original: null, sale: null, isFree: true },
      cover: "assets/itch/overclocked.jpg",
      isFeatured: false,
      isInternal: false,
      url: "https://meho-creations.itch.io/overclocked",
      itchUrl: "https://meho-creations.itch.io/overclocked"
    },
    {
      id: "tutti-tides",
      tier: "jam",
      title: { en: "Tutti Tides", ar: "توتي تايدز" },
      summary: {
        en: "Run a cozy tropical beachside juice shack — forage fruit, blend refreshing drinks, and serve thirsty beachgoers.",
        ar: "أدِر كشك عصائر استوائي دافئ على الشاطئ — اجمع الفاكهة، اخلط مشروبات منعشة، وقدّمها للمصطافين."
      },
      genre: { en: "Simulation", ar: "محاكاة" },
      tags: [
        { en: "Casual", ar: "كاجوال" },
        { en: "Cozy", ar: "مريحة" }
      ],
      platforms: ["web"],
      status: { en: "Released", ar: "متوفرة" },
      price: { current: "Free", original: null, sale: null, isFree: true },
      cover: "assets/itch/tutti-tides.jpg",
      isFeatured: false,
      isInternal: false,
      url: "https://meho-creations.itch.io/tutti-tides",
      itchUrl: "https://meho-creations.itch.io/tutti-tides"
    },
    {
      id: "chamber-3",
      tier: "jam",
      title: { en: "Chamber 3", ar: "الغرفة 3" },
      summary: {
        en: "Match 3 meets claustrophobic horror escape — every match aligns valves and gears to hold back rising water.",
        ar: "مزيج بين ألغاز المطابقة الثلاثية والهروب المرعب — كل مطابقة تضبط الصمامات والتروس لمنع ارتفاع المياه."
      },
      genre: { en: "Survival", ar: "بقاء" },
      tags: [
        { en: "Match-3", ar: "مطابقة 3" },
        { en: "Horror", ar: "رعب" }
      ],
      platforms: ["windows", "web"],
      status: { en: "Released", ar: "متوفرة" },
      price: { current: "Free", original: null, sale: null, isFree: true },
      cover: "assets/itch/chamber-3.png",
      isFeatured: false,
      isInternal: false,
      url: "https://meho-creations.itch.io/chamber-3",
      itchUrl: "https://meho-creations.itch.io/chamber-3"
    },
    {
      id: "snowrush",
      tier: "jam",
      title: { en: "Snow Rush", ar: "سباق الثلج" },
      summary: {
        en: "A fast-paced endless runner where you steer a rolling snowball around obstacles to reach the farthest distance.",
        ar: "لعبة جري لا نهائي سريعة الإيقاع تتحكم فيها بكرة ثلج متدحرجة لتفادي العقبات والوصول لأبعد مسافة."
      },
      genre: { en: "Racing", ar: "سباقات" },
      tags: [
        { en: "Endless Runner", ar: "جري لا نهائي" },
        { en: "Fast-Paced", ar: "سريعة الإيقاع" }
      ],
      platforms: ["web"],
      status: { en: "Prototype", ar: "نموذج أولي" },
      price: { current: "Free", original: null, sale: null, isFree: true },
      cover: "assets/itch/snowrush.png",
      isFeatured: false,
      isInternal: false,
      url: "https://meho-creations.itch.io/snowrush",
      itchUrl: "https://meho-creations.itch.io/snowrush"
    }
  ],

  tools: [
    {
      id: "gameshell",
      title: {
        en: "GameShell — Godot 4 UI Framework",
        ar: "جيم شيل — إطار واجهات Godot 4"
      },
      itchTitle: "GameShell — Modular UI, 5 Genre Themes, Saves & Mobile HUD for Godot 4",
      tagline: {
        en: "Production-ready outer-loop UI shell for Godot 4.4–4.7+ with 5 hot-swappable genre themes, saves, mobile HUD, and Arabic RTL.",
        ar: "إطار واجهات متكامل وجاهز للإنتاج لمحرك Godot 4.4–4.7+ مع 5 سمات قابلة للتبديل الفوري، الحفظ، واجهة هاتف، ودعم العربية RTL."
      },
      summary: {
        en: "Decoupled pure-GDScript menu, settings, pause, loading, shader transition, and save-slot framework supporting Desktop, Gamepad, 16:9 & 9:16 mobile virtual joysticks, automatic Arabic RTL mirroring, a 13-chapter illustrated User Guide, and built-in AI Coding Agent Skills.",
        ar: "نظام قوائم وإعدادات وإيقاف مؤقت وشاشات تحميل وانتقالات شيدر وخانات حفظ مكتوب بلغة GDScript الصافية؛ يدعم سطح المكتب وأيدي التحكم وواجهات الهاتف 16:9 و9:16، مع انعكاس عربي RTL تلقائي ودليل مستخدم مصوّر من 13 فصلاً."
      },
      features: [
        { en: "5 Hot-Swappable Genre Themes + SFX/BGM", ar: "5 سمات جاهزة مع مؤثرات وموسيقى" },
        { en: "Atomic Save Slots w/ Live Thumbnails", ar: "خانات حفظ ذرية مع صور مصغّرة حية" },
        { en: "16:9 & 9:16 Mobile HUD + Virtual Joysticks", ar: "واجهة هاتف 16:9 و9:16 وأزرار افتراضية" },
        { en: "Automatic Arabic RTL Mirroring", ar: "انعكاس عربي RTL تلقائي" },
        { en: "13-Chapter Guide & AI Agent Skills", ar: "دليل من 13 فصلاً ومهارات لوكلاء الذكاء" }
      ],
      tags: [
        { en: "Godot 4", ar: "Godot 4" },
        { en: "UI / Theme", ar: "واجهات وسمات" },
        { en: "MIT Lite + Pro", ar: "نسخة مجانية MIT + Pro" }
      ],
      cover: "assets/itch/gameshell.png",
      price: {
        current: "$4.99",
        original: "$9.99",
        sale: "-50%",
        freeEdition: "Lite (MIT)"
      },
      docsUrl: "https://abdulmohimen-m.github.io/gameshell/",
      githubUrl: "https://github.com/abdulmohimen-m/gameshell",
      itchUrl: "https://meho-creations.itch.io/gameshell-modular-ui-5-genre-themes-saves-mobile-hud-for-godot-4"
    }
  ]
};
