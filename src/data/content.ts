/**
 * Editorial content for "More than wine — Ha Den Grape Liquor".
 *
 * Body copy is taken from the report PDF — verbatim wherever possible, with
 * only light trimming or joining of sentences. Headings, labels and picture
 * captions follow the supplied layout. Proper names use the plain spellings
 * of the PDF and layout (Ha Den, Lam Thao, Phu Tho, Da Lat, Ninh Thuan,
 * Viet Nam) — no added diacritics. No numbers, events or statements have been
 * invented.
 */

export type NavItem = {
  id: string;
  num: string;
  label: string;
  title: string;
  theme: "light" | "dark";
};

export const NAV: NavItem[] = [
  { id: "place", num: "01", label: "Place", title: "A story shaped by place", theme: "light" },
  { id: "perspective", num: "02", label: "Perspective", title: "Beyond the familiar pour", theme: "light" },
  { id: "craft", num: "03", label: "Craft", title: "The details behind the pour", theme: "light" },
  { id: "after-dark", num: "04", label: "After dark", title: "A different life after dusk", theme: "dark" },
  { id: "serve", num: "04", label: "The serve", title: "Anatomy of a cocktail", theme: "dark" },
  { id: "road", num: "04", label: "The road", title: "Three ways to see it", theme: "dark" },
  { id: "play", num: "05", label: "Play", title: "A moment to play", theme: "dark" },
  { id: "final", num: "—", label: "Final note", title: "More than wine", theme: "light" },
];

/** Primary navigation (top bar + index overlay). */
export const PRIMARY_NAV = [
  { id: "place", num: "01", label: "Place" },
  { id: "perspective", num: "02", label: "Perspective" },
  { id: "craft", num: "03", label: "Craft" },
  { id: "after-dark", num: "04", label: "After dark" },
  { id: "play", num: "05", label: "Play" },
  { id: "final", num: "06", label: "Final note" },
];

export const HERO = {
  eyebrowLeft: "An editorial feature",
  eyebrowRight: "Northern Vietnam  /  Issue 01",
  line1: "More than",
  line2: "wine",
  line3: "Ha Den Grape Liquor",
  subtitle: "Northern Vietnam's Ha Den grape liquor",
  scroll: "Scroll to explore",
};

export const STORY = {
  kicker: { left: "01 / Place", right: "A sense of origin" },
  title: "A story shaped by place.",
  lead: "Lam Thao Cooperative, located in Phu Tho, is one rare case where Ha Den grape is successfully grown and harvested.",
  paragraphs: [
    "When it comes to grape vineyards, people don't usually think of Viet Nam, and they certainly never think of Phu Tho on the first try.",
    "Unlike Da Lat or Ninh Thuan, Phu Tho, being in northern Viet Nam, contends with winter frosts that can strip vines bare and wipe out a crop without costly protective canopies.",
    "Still, Lam Thao Cooperative manages four hectares of Ha Den grapes—and took a bolder step by turning part of its harvest into liquor. Lam Thao has achieved the milestone of actually putting a bottle on the shelf of northern Viet Nam.",
  ],
  stat: { value: "04", unit: "ha", label: "of Ha Den grapes" },
  mapCaption: "Illustrated regional map / 03 markers",
  photos: {
    canopy: {
      src: "story-canopy",
      widths: [800, 1600],
      sizes: "(max-width: 900px) 92vw, 560px",
      alt: "Rows of Ha Den vines under a protective white canopy, with a wicker basket held in the foreground.",
      caption: "Protective canopy over the Ha Den rows.",
    },
    basket: {
      alt: "A wicker basket holding freshly cut bunches of Ha Den grapes.",
      caption: "A basket of Ha Den grapes.",
    },
  },
};

export const PERSPECTIVE = {
  kicker: { left: "02 / Perspective", right: "Expectation / reality" },
  title: "Beyond the familiar pour.",
  before: {
    tag: "Before",
    title: "What you might expect",
    sub: "Traditional wine expectations",
    imageAlt:
      "Lam Thao grape liquor gift bag, two 750 ml bottles and a gift box photographed on a white background.",
    points: [
      "Dark glass, a cream front label accented with a grape motif, a dark foil neck, and a tight cork stopper.",
      "Reach for a stemmed glass and expect fermented wine, around 12 percent alcohol.",
      "Crisp acidity, and dry grape-skin tannins.",
    ],
  },
  after: {
    tag: "After",
    title: "What you discover",
    sub: "Actual liquor traits",
    traits: [
      {
        label: "25% ABV",
        text: "The liquid clocks in at 25 percent ABV, more than double the strength of ordinary table wine. It carries far more alcoholic weight than casual homemade fruit-infused liquor.",
      },
      {
        label: "Rice liquor + grape syrup",
        text: "Lam Thao relies on its core business: traditional glutinous-rice liquor, blended with a syrup made by steeping Ha Den grapes with sugar for several months.",
      },
      {
        label: "Sweet, syrupy flavor",
        text: "Regular buyers say its sweet, syrupy flavor softens the alcohol's kick.",
      },
      {
        label: "Closer to ru ngam",
        text: "Both the bartender and a reporter agreed it drank far closer to traditional Vietnamese steeped liquor (ru ngam) than wine.",
      },
    ],
  },
  captionLeft: "Traditional wine expectations",
  captionRight: "Ha Den liquor traits",
  bridge: "Pour it, and that promise collapses. The liquid clocks in at 25 percent ABV.",
  quote: "A different way to think about the grape.",
  quoteLabel: "The premise",
  quoteNote:
    "Instead of continuing to stand in the shadow of a wine product it cannot fully resemble, should Ha Den grape spirit move into a different market where its true characteristics can become its strength?",
};

export const CRAFT = {
  kicker: { left: "03 / The craft", right: "From harvest to glass" },
  title: "The details behind the pour.",
  lead: "The wine production of Lam Thao Cooperative has endured a particularly difficult 2026. The vineyard yielded only one harvest and the wine production suffered.",
  chart: {
    tag: "Visual data / 01",
    title: "At a glance",
    caption: "Price per kilogram of grapes",
    bars: [
      { label: "Fresh Ha Den grapes", value: "150,000₫", low: 150000, high: 150000, tone: "burgundy" },
      { label: "Third-grade fruit for liquor", value: "60,000–70,000₫", low: 60000, high: 70000, tone: "taupe" },
      { label: "Processing grapes, Ninh Thuan & Da Lat", value: "20,000–30,000₫", low: 20000, high: 30000, tone: "taupe" },
    ],
    max: 150000,
    note: "Even third-grade fruit set aside for liquor costs VND 60,000–70,000 per kilogram, roughly three times the southern benchmark.",
  },
  harvest: {
    tag: "Visual data / 02",
    title: "The harvest",
    typical: "The vineyard normally yields two harvests a year.",
    y2026: "In 2026, it brought just one, ending between late June and early July.",
    illustrative: "Arc positions are illustrative.",
    note: "2026 yielded only half of the annual liquor output, which is already only a few thousand liters per harvest.",
  },
  paragraphs: [
    "The cooperative originally planted grapes solely to sell fresh fruit, turning to alcohol only to salvage lower-grade bunches that could not be sold at market. Needless to say, this means that the supply of grapes for liquor production is inconsistent, a lethal shortcoming for any business. Fresh sales remain faster and more profitable, leaving limited supply for bottling, especially when the harvests meet difficulties, for example, this year's harvest.",
    "Producing true fermented grape wine requires heavy capital and specialized yeast control, so food-technology specialists from Hanoi University of Science and Technology advised starting simply. Instead, Lam Thao relies on its core business: traditional glutinous-rice liquor.",
  ],
  stagesTitle: "Four stages of craft",
  stagesNote: "Process overview",
  stages: [
    {
      num: "01",
      title: "Preparation & steaming",
      text: "Workers steam 50-kilogram batches of rice over a firewood-heated boiler.",
      src: "stage-preparation",
      widths: [640, 1100],
      alt: "A worker in the workshop lifting a metal tray from a bed of freshly steamed rice, with large steel pots behind her.",
      caption: "Steamed rice, fresh from the steamer.",
    },
    {
      num: "02",
      title: "Fermentation",
      text: "The grain is fermented for more than three weeks and distilled.",
      src: "stage-fermentation",
      widths: [640, 1100],
      alt: "Rows of blue fermentation drums on the workshop floor, several opened to show dark fermenting must.",
      caption: "Fermentation drums on the production floor.",
    },
    {
      num: "03",
      title: "Grape steeping",
      text: "Separately, they steep grapes with sugar for several months to make a syrup.",
      src: "stage-steeping",
      widths: [640, 1100],
      alt: "Close view into a blue drum filled with dark Ha Den grape mash steeping, with a handwritten label dated 1-7-2026.",
      caption: "Grapes steeping in a drum, dated 1-7-2026.",
    },
    {
      num: "04",
      title: "Blending & finishing",
      text: "The syrup is blended with the rice liquor, filtered, and adjusted to taste.",
      src: "stage-blending",
      widths: [640, 1100],
      alt: "A blue drum of dark, settled grape liquor after filtering, with a handwritten label dated 3-7-2026.",
      caption: "Filtered liquor, dated 3-7-2026.",
    },
  ],
  making: {
    label: "In the making",
    imageSrc: "making-workshop",
    imageWidths: [900, 1178],
    imageAlt:
      "Inside the Lam Thao Cooperative workshop: rows of blue drums, a worker and steam rising from the distillation equipment.",
    imageCaption: "Inside the workshop.",
    tag: "Workshop still",
    quote: "This is craft production, not industrial manufacturing.",
    attribution: "Owner, Lam Thao Cooperative",
    support:
      "With this method, Lam Thao can avoid the steep cost of high-end winemaking technology. Without major capital, the cooperative has chosen to stick to a small niche.",
  },
};

export const AFTER_DARK = {
  kicker: { left: "04 / After dark", right: "A new setting" },
  title: "A different life after dusk.",
  sub: "From its place of origin to the contemporary bar.",
  bandCaption: "Bar Station, Hanoi.",
  bandAlt:
    "A bartender at Bar Station, Hanoi, beside a bottle of Lam Thao grape liquor, a shot glass and a coral-red highball in green neon light.",
  behind: {
    kicker: "The modern pour",
    title: "Behind the bar.",
    paragraphs: [
      "Before the cork even left the neck, the mismatch between Lam Thao's packaging and its liquid was clear. Eyeballing the bottle's wine silhouette and 25% ABV declaration, the bartender noted it looked like wine, or a bottle of Monin syrup.",
      "Prying out a stubbornly tight cork, he poured a pale, translucent amber spirit rather than the deep ruby expected of red wine. On the palate, the tasting drew a positive first reaction: \u201CActually pretty good\u201D, delivering bright, sweet grape character before the distilled base hit with unmistakable warmth.",
      "Both the bartender and a reporter agreed it drank far closer to traditional Vietnamese steeped liquor (ru ngam) than wine. That gap explains why conventional wine lists remain out of reach: guests at Hanoi wine bars paying 300,000 to 500,000 VND per bottle expect dry structure, acidity, tannins, and moderate strength, not a sweet, high-proof fruit infusion disguised as wine.",
    ],
    quote:
      "\u201CIt looks like wine, but it isn't. This spirit is really only meant for making cocktails, it's very well suited for mixing into cocktails.\u201D",
    attribution: "Bartender, Bar Station, Hanoi",
    facts: [
      { label: "First reaction", value: "\u201CActually pretty good\u201D" },
      { label: "Closer to", value: "Ru ngam — traditional Vietnamese steeped liquor" },
      { label: "Hanoi wine bars charge", value: "300,000 to 500,000 VND per bottle" },
    ],
    videoLabel: "Bar Station, Hanoi",
    videoNote: "Ha Den grape liquor · 25% ABV — loop",
    videoPoster: "bar-video-poster",
    videoSrc: "video/ha-den-bar-loop.mp4",
    videoCaption: "Bar Station, Hanoi.",
  },
};

export const ANATOMY = {
  kicker: { left: "The serve", right: "Five ingredients" },
  title: "Anatomy of a cocktail.",
  lead: "Challenged to improvise a drink on the spot, the bartender treated the 25% grape spirit not as a standalone base, but as an aromatic modifier.",
  imageAlt:
    "A coral-red highball garnished with dried citrus and cherries, next to a coupe glass of ice on the bar counter.",
  imageCaption: "Frothy and bright coral-red — the finished highball.",
  footnote: "The drink was improvised on the spot; no fixed ratio is given.",
  ingredients: [
    {
      num: "01",
      name: "Ha Den grape spirit",
      text: "25% ABV — treated as an aromatic modifier, not a standalone base.",
    },
    { num: "02", name: "Gordon's Gin", text: "Anchored the highball for dry backbone." },
    { num: "03", name: "Fresh lime juice", text: "Pressed to cut the sweetness." },
    { num: "04", name: "Coloring ingredient", text: "A touch of color to brighten the muted amber hue." },
    { num: "05", name: "Schweppes soda water", text: "Topped the shaken mix." },
  ],
  note: "Frothy and bright coral-red, the finished highball looked, and tasted, unmistakably at home on a modern Hanoi drinks menu.",
};

export const ROAD = {
  kicker: { left: "The road to B2B", right: "Promise / caveats" },
  title: "Three ways to see it.",
  lead: "The Hanoi experiment succeeded as an early proof of concept: freed from wine expectations, Ha Den grape spirit holds up cleanly as a cocktail ingredient. However, watching a bartender adapt the bottle in real time also exposed three hurdles before Lam Thao Cooperative can scale into business-to-business (B2B) hospitality.",
  hurdles: [
    {
      num: "01",
      title: "Product role & color",
      icon: "circle" as const,
      points: [
        "At 25% ABV, the spirit functions as a fruit-infused modifier, closer to a bar syrup, rather than a 40% base spirit.",
        "Its pale amber tone required an extra coloring ingredient for cocktail appeal.",
      ],
    },
    {
      num: "02",
      title: "Bar-ready packaging",
      icon: "diamond" as const,
      points: [
        "Wine bottles with tight corks slow down service and confuse staff.",
        "Working bars require speed-friendly closures and accurate labeling.",
      ],
    },
    {
      num: "03",
      title: "Production consistency",
      icon: "flower" as const,
      points: [
        "Turning one promising bar trial into recurring orders demands batch-to-batch stability in sweetness, aroma, and alcohol strength across harvests.",
        "It also demands dependable seasonal supply from Phu Tho, legal compliance, and pricing that protects bar margins.",
      ],
    },
  ],
};

export const PLAY = {
  kicker: { left: "05 / Explore", right: "An interactive interlude" },
  title: "A moment to play.",
  lead: "Harvest Ha Den grapes, follow them through the boiler, steamer, still and aging drum, then mix a drink at the cocktail bar.",
  stageLabel: "Say Nho Em Winery — brewing & cocktail crafting",
  stageHint: "Drag an item where it belongs — or tap to select, then tap the target",
  disclaimer:
    "A fictional game. The recipes are made up for the game, not measured from the bar trial.",
};

export const FINAL = {
  label: "The final note",
  title: "More than wine.",
  paragraphs: [
    "Shedding an ill-fitting wine label does not diminish Lam Thao Cooperative's achievement in cultivating Ha Den grapes in the midlands of Phu Tho and turning them into a local craft beverage.",
    "The Hanoi experiment succeeded as an early proof of concept: freed from wine expectations, Ha Den grape spirit holds up cleanly as a cocktail ingredient. However, watching a bartender adapt the bottle in real time also exposed three hurdles — product role and color, bar-ready packaging, and production consistency — before Lam Thao Cooperative can scale into business-to-business (B2B) hospitality.",
    "While consistent, bar-ready production remains to be proven, the Hanoi test offers a clear takeaway for Vietnam's craft producers: a local spirit does not need to mimic imported categories to earn respect.",
  ],
  statement:
    "Sometimes, finding a place in modern drinking culture begins simply by letting a bottle be what it truly is.",
  bannerAlt: "Golden evening light on bunches of Ha Den grapes hanging on the vine.",
  bannerCaption: "Ha Den on the vine.",
};

export const FOOTER = {
  wordmark: "More than wine.",
  columns: [
    {
      title: "Story",
      lines: ["Ha Den Grape Liquor — an editorial feature", "Lam Thao Cooperative, Phu Tho, Viet Nam"],
    },
    {
      title: "Visuals",
      lines: ["Photography — supplied archive", "Map & diagrams — original illustrations"],
    },
    {
      title: "Publication",
      lines: ["Issue 01 — Northern Vietnam", "© 2026 More than wine"],
    },
  ],
  backToTop: "Back to top",
};
