/**
 * All editorial content for "More than wine — Ha Den Grape Liquor".
 *
 * Every fact, figure and quotation below is taken from "Nội dung báo.pdf".
 * No numbers, events or statements have been invented. Proper names keep their
 * Vietnamese diacritics (Hạ Đen, Lâm Thao, Phú Thọ, Đà Lạt, Ninh Thuận).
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
  lead: "Lâm Thao Cooperative, located in Phú Thọ, is one rare case where Hạ Đen grape is successfully grown and harvested.",
  paragraphs: [
    "When it comes to grape vineyards, people don't usually think of Việt Nam, and they certainly never think of Phú Thọ on the first try.",
    "Unlike Đà Lạt or Ninh Thuận, Phú Thọ, being in northern Việt Nam, contends with winter frosts that can strip vines bare and wipe out a crop without costly protective canopies.",
    "Still, Lâm Thao Cooperative manages four hectares of Hạ Đen grapes — and took a bolder step by turning part of its harvest into liquor. Lâm Thao has achieved the milestone of actually putting a bottle on the shelf of northern Việt Nam.",
  ],
  stat: { value: "04", unit: "ha", label: "of Hạ Đen grapes managed by Lâm Thao Cooperative" },
  mapCaption: "Illustrated regional map / 03 markers",
  mapNote:
    "Đà Lạt and Ninh Thuận are the names that come to mind for Vietnamese grapes. Phú Thọ is the outlier — and the one highlighted here.",
  photos: {
    canopy: {
      src: "story-canopy",
      widths: [800, 1600],
      sizes: "(max-width: 900px) 92vw, 560px",
      alt: "Rows of Hạ Đen vines under a protective white canopy, with a wicker basket held in the foreground.",
      caption: "Protective canopy over the Hạ Đen rows.",
    },
    basket: {
      alt: "A wicker basket holding freshly cut bunches of Hạ Đen grapes.",
      caption: "A basket of freshly cut Hạ Đen grapes.",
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
      "Lâm Thao grape liquor gift bag, two 750 ml bottles and a gift box photographed on a white background.",
    points: [
      "Dark glass, a cream front label accented with a grape motif, a dark foil neck and a tight cork stopper.",
      "A stemmed glass and fermented wine, around 12% alcohol.",
      "Crisp acidity and dry grape-skin tannins.",
    ],
  },
  after: {
    tag: "After",
    title: "What you discover",
    sub: "Actual liquor traits",
    traits: [
      {
        label: "25% ABV",
        text: "More than double the strength of ordinary table wine — far heavier than casual homemade fruit-infused liquor.",
      },
      {
        label: "Rice liquor + grape syrup",
        text: "Traditional glutinous-rice liquor, blended with a syrup of Hạ Đen grapes steeped with sugar for months.",
      },
      {
        label: "Sweet, syrupy, grape-forward",
        text: "Sweet, syrupy grape flavour softens the alcohol's kick; the distilled base arrives with unmistakable warmth.",
      },
      {
        label: "Closer to rượu ngâm",
        text: "It drinks far closer to traditional Vietnamese steeped liquor than to wine: more alcoholic weight than casual homemade fruit infusions, without the fermentation chemistry of wine.",
      },
    ],
  },
  captionLeft: "Traditional wine expectations",
  captionRight: "Hạ Đen liquor traits",
  bridge: "Pour it, and that promise collapses. The liquid clocks in at 25 percent ABV.",
  quote: "A different way to think about the grape.",
  quoteLabel: "The premise",
  quoteNote:
    "Instead of continuing to stand in the shadow of a wine product it cannot fully resemble, should Hạ Đen grape spirit move into a different market where its true characteristics can become its strength?",
};

export const CRAFT = {
  kicker: { left: "03 / The craft", right: "From harvest to glass" },
  title: "The details behind the pour.",
  lead: "The wine production of Lâm Thao Cooperative has endured a particularly difficult 2026. The vineyard yielded only one harvest and the wine production suffered.",
  chart: {
    tag: "Visual data / 01",
    title: "At a glance",
    caption: "Price per kilogram of grapes",
    bars: [
      { label: "Hạ Đen, fresh fruit", value: "150,000₫", low: 150000, high: 150000, tone: "burgundy" },
      { label: "Hạ Đen, third-grade for liquor", value: "60,000–70,000₫", low: 60000, high: 70000, tone: "taupe" },
      { label: "Ninh Thuận & Đà Lạt, processing grapes", value: "20,000–30,000₫", low: 20000, high: 30000, tone: "taupe" },
    ],
    max: 150000,
    note: "Third-grade Hạ Đen fruit set aside for liquor still costs roughly three times the southern benchmark.",
  },
  harvest: {
    tag: "Visual data / 02",
    title: "The harvest",
    typical: "Typical year — two harvests: a larger summer crop and a smaller winter one.",
    y2026: "2026 — one harvest, ending between late June and early July.",
    note: "2026 yielded only half of the annual liquor output — already only a few thousand litres per harvest.",
  },
  paragraphs: [
    "The cooperative originally planted grapes solely to sell fresh fruit, turning to alcohol only to salvage lower-grade bunches that could not be sold at market. Fresh sales remain faster and more profitable, leaving limited supply for bottling.",
    "Producing true fermented grape wine requires heavy capital and specialised yeast control, so food-technology specialists from Hanoi University of Science and Technology advised starting simply. Instead, Lâm Thao relies on its core business: traditional glutinous-rice liquor.",
  ],
  stagesTitle: "Four stages of craft",
  stagesNote: "Process overview",
  stages: [
    {
      num: "01",
      title: "Preparation & steaming",
      text: "Workers steam 50-kilogram batches of glutinous rice over a firewood-heated boiler.",
      media: "illustration" as const,
      caption: "Illustration",
    },
    {
      num: "02",
      title: "Fermentation",
      text: "The grain ferments for more than three weeks, then is distilled into the rice-liquor base.",
      media: "photo" as const,
      src: "stage-fermentation",
      widths: [640, 1100],
      alt: "Rows of blue fermentation drums on the workshop floor, several opened to show dark fermenting must.",
      caption: "Sealed drums on the production floor.",
    },
    {
      num: "03",
      title: "Grape steeping",
      text: "Hạ Đen grapes are steeped with sugar for several months to make a syrup.",
      media: "photo" as const,
      src: "stage-steeping",
      widths: [640, 1100],
      alt: "Close view into a blue drum filled with dark Hạ Đen grape mash steeping, with a handwritten label dated 1-7-2026.",
      caption: "Grapes steeping in a drum, dated 1-7-2026.",
    },
    {
      num: "04",
      title: "Blending & finishing",
      text: "The grape syrup is blended with the rice liquor, filtered, and adjusted to taste.",
      media: "photo" as const,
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
      "Inside the Lâm Thao Cooperative workshop: rows of blue drums, a worker and steam rising from the distillation equipment.",
    imageCaption: "The workshop floor: steam over the still, rows of drums waiting.",
    tag: "Workshop still",
    quote: "This is craft production, not industrial manufacturing.",
    attribution: "Owner, Lâm Thao Cooperative",
    support:
      "With this method, Lâm Thao can avoid the steep cost of high-end winemaking technology — and, without major capital, the cooperative has chosen to stick to a small niche.",
  },
};

export const AFTER_DARK = {
  kicker: { left: "04 / After dark", right: "A new setting" },
  title: "A different life after dusk.",
  sub: "From its place of origin to the contemporary bar.",
  bandCaption: "Bar Station, Hanoi — the bottle on the counter.",
  bandAlt:
    "A bartender at Bar Station, Hanoi, beside a bottle of Lâm Thao grape liquor, a shot glass and a coral-red highball in green neon light.",
  behind: {
    kicker: "The modern pour",
    title: "Behind the bar.",
    paragraphs: [
      "Before the cork even left the neck, the mismatch was clear. Eyeballing the bottle's wine silhouette and 25% ABV declaration, the bartender noted it looked like wine — or a bottle of Monin syrup.",
      "Pried open, the bottle poured a pale, translucent amber spirit rather than the deep ruby expected of red wine. On the palate, the first reaction was positive — \u201CActually pretty good\u201D — bright, sweet grape character before the distilled base arrived with unmistakable warmth.",
      "Bartender and reporter agreed: it drank far closer to traditional Vietnamese steeped liquor (rượu ngâm) than wine. Hanoi wine bars charge VND 300,000 to 500,000 a bottle, and guests expect dry structure, acidity, tannins and moderate strength — not a sweet, high-proof fruit infusion disguised as wine.",
    ],
    quote:
      "\u201CIt looks like wine, but it isn't. This spirit is really only meant for making cocktails, it's very well suited for mixing into cocktails.\u201D",
    attribution: "Bartender, Bar Station, Hanoi",
    facts: [
      { label: "First tasting note", value: "\u201CActually pretty good\u201D" },
      { label: "Drinks closer to", value: "Rượu ngâm — traditional Vietnamese steeped liquor" },
      { label: "Hanoi wine-list price", value: "VND 300,000–500,000 per bottle" },
    ],
    videoLabel: "Bar Station, Hanoi",
    videoNote: "Ha Den grape liquor · 25% ABV — loop",
    videoPoster: "bar-video-poster",
    videoSrc: "video/ha-den-bar-loop.mp4",
    videoCaption: "The bottle, a shot and the highball at Bar Station, Hanoi.",
  },
};

export const ANATOMY = {
  kicker: { left: "The serve", right: "Five ingredients" },
  title: "Anatomy of a cocktail.",
  lead: "Challenged to improvise a drink on the spot, the bartender treated the 25% grape spirit not as a standalone base, but as an aromatic modifier.",
  imageAlt:
    "A coral-red highball garnished with dried citrus and cherries, next to a coupe glass of ice on the bar counter.",
  imageCaption: "Frothy and bright coral-red — the finished highball.",
  footnote: "Improvised on the spot; no fixed ratio is given.",
  ingredients: [
    {
      num: "01",
      name: "Hạ Đen grape spirit",
      text: "25% ABV — treated as an aromatic modifier, not a standalone base.",
    },
    { num: "02", name: "Gordon's Gin", text: "Anchors the highball with a dry backbone." },
    { num: "03", name: "Fresh lime juice", text: "Pressed to cut the sweetness." },
    { num: "04", name: "Colouring ingredient", text: "A touch of colour to brighten the muted amber hue." },
    { num: "05", name: "Schweppes soda water", text: "Tops the shaken mix." },
  ],
  note: "Frothy and bright coral-red, the finished highball looked — and tasted — unmistakably at home on a modern Hanoi drinks menu.",
};

export const ROAD = {
  kicker: { left: "The road to B2B", right: "Promise / caveats" },
  title: "Three ways to see it.",
  lead: "The Hanoi experiment succeeded as an early proof of concept: freed from wine expectations, Hạ Đen grape spirit holds up cleanly as a cocktail ingredient. Turning one promising bar trial into recurring orders exposed three hurdles.",
  hurdles: [
    {
      num: "01",
      title: "Product role & colour",
      icon: "circle" as const,
      points: [
        "At 25% ABV, the spirit functions as a fruit-infused modifier, closer to a bar syrup than a 40% base spirit.",
        "Its pale amber tone required an extra colouring ingredient for cocktail appeal.",
      ],
    },
    {
      num: "02",
      title: "Bar-ready packaging",
      icon: "diamond" as const,
      points: [
        "Wine bottles with tight corks slow down service and confuse staff.",
        "Working bars require speed-friendly closures and accurate labelling.",
      ],
    },
    {
      num: "03",
      title: "Production consistency",
      icon: "flower" as const,
      points: [
        "Recurring orders demand batch-to-batch stability in sweetness, aroma and alcohol strength across harvests.",
        "Dependable seasonal supply from Phú Thọ, legal compliance and pricing that protects bar margins.",
      ],
    },
  ],
};

export const PLAY = {
  kicker: { left: "05 / Explore", right: "An interactive interlude" },
  title: "A moment to play.",
  lead: "Hold to pour, release at the 25 mark. A small nod to the number on the label — 25% ABV.",
  stageLabel: "Pour to the 25 mark",
  stageHint: "Hold to pour · release to stop",
  buttonIdle: "Hold to pour",
  buttonPouring: "Pouring…",
  buttonAgain: "Pour again",
  messages: {
    idle: "Press and hold. Let go when the amber line meets 25.",
    success: "Right on 25.",
    successSub: "That is the number on the label: 25% ABV.",
    low: "A little shy.",
    lowSub: "Hold a moment longer and release at the 25 mark.",
    high: "Over the mark.",
    highSub: "Easy does it — release right at 25.",
  },
};

export const FINAL = {
  label: "The final note",
  title: "More than wine.",
  paragraphs: [
    "Shedding an ill-fitting wine label does not diminish Lâm Thao Cooperative's achievement in cultivating Hạ Đen grapes in the midlands of Phú Thọ and turning them into a local craft beverage.",
    "The Hanoi trial succeeded as an early proof of concept: freed from wine expectations, Hạ Đen grape spirit holds up cleanly as a cocktail ingredient. But consistent, bar-ready production remains to be proven — dependable supply, batch-to-batch stability and packaging must be solved before the cooperative can scale into B2B hospitality.",
    "While that work continues, the test offers a clear takeaway for Vietnam's craft producers: a local spirit does not need to mimic imported categories to earn respect.",
  ],
  statement:
    "Sometimes, finding a place in modern drinking culture begins simply by letting a bottle be what it truly is.",
  bannerAlt: "Golden evening light on bunches of Hạ Đen grapes hanging on the vine.",
  bannerCaption: "Hạ Đen on the vine.",
};

export const FOOTER = {
  wordmark: "More than wine.",
  columns: [
    {
      title: "Story",
      lines: ["Ha Den Grape Liquor — an editorial feature", "Lâm Thao Cooperative, Phú Thọ, Việt Nam"],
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
