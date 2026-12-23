/**
 * Editorial content for Brewspaper — a wine-focused publication.
 *
 * - FEATURE is the existing, reporting-based Ha Den story ("More than wine").
 *   Its full long-form experience lives in the feature page components; this
 *   entry only holds the metadata used by cards, search and navigation.
 * - ARTICLES are sample editorial stories written for this frontend
 *   demonstration. They are general editorial discussion, not reporting: no
 *   real people are quoted and no statistics or survey results are claimed.
 *   Every entry carries `sample: true` and is labelled "Editorial sample".
 *   Photographs are real, locally stored files under public/images/articles/
 *   (sources, licences and creators are documented in docs/image-sources.md).
 *   General further-reading references are listed on each article (see also
 *   docs/editorial-references.md).
 */

import type { CategoryId } from "./categories";

export type Photo = {
  /** file name inside public/images/articles/ */
  file: string;
  alt: string;
  caption: string;
  /** attribution line, e.g. "Photo: Name / CC BY 2.0, via Wikimedia Commons" */
  credit: string;
  width: number;
  height: number;
};

export type Source = { label: string; url: string };

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "figure"; photo: Photo };

export type Author = { name: string; role: string; initials: string };

export type Article = {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: CategoryId;
  author: Author;
  /** ISO date, e.g. "2026-12-15" */
  date: string;
  /** real photograph used as the hero / card cover (sample articles) */
  coverPhoto?: Photo;
  tags: string[];
  readMins: number;
  /** true for sample editorial stories written for this demonstration */
  sample: boolean;
  isFeature?: boolean;
  blocks: ArticleBlock[];
  sources?: Source[];
};

/* Editorial team (see About Us). Internal keys keep the original assignment. */
const MAI: Author = { name: "Nguyễn Thu Linh", role: "Editorial team", initials: "NTL" };
const LINH: Author = { name: "Vũ Quỳnh Chi", role: "Editorial team", initials: "VQC" };
const DUC: Author = { name: "Nguyễn Ngọc Quyên", role: "Editorial team", initials: "NNQ" };
const AN: Author = { name: "Lương Khánh Ngọc", role: "Editorial team", initials: "LKN" };

/* ———————————————————————— The featured Ha Den story ———————————————————————— */

export const FEATURE: Article = {
  slug: "more-than-wine",
  title: "More than wine",
  subtitle: "Ha Den Grape Liquor",
  excerpt:
    "Four hectares of Ha Den grapes in Phu Tho, a 25% ABV grape liquor, and a Hanoi bar test that asks whether the bottle should stop trying to be wine.",
  category: "drinks-mixology",
  author: { name: "Brewspaper Editorial Desk", role: "Reporting & editorial desk", initials: "BP" },
  date: "2026-12-18",
  tags: ["Ha Den", "Lam Thao Cooperative", "Phu Tho", "grape liquor", "craft", "Hanoi"],
  readMins: 16,
  sample: false,
  isFeature: true,
  blocks: [],
};

/* ———————————————————————— Sample editorial stories ———————————————————————— */

const PHOTO = {
  harvestCover: {
    file: "wine-harvest-tractor-village.jpg",
    alt: "A tractor pulling a trailer of grape harvest through a winemaking village street, with workers standing beside it.",
    caption: "A grape harvest arriving in the village of Rhodt, Germany.",
    credit: "Photo: Hermann Luyken / CC0, via Wikimedia Commons",
    width: 1600,
    height: 1067,
  },
  harvestBasket: {
    file: "wine-harvest-basket-grapes.jpg",
    alt: "A wicker basket filled with freshly picked blue-black wine grapes resting on stony ground.",
    caption: "A basket of freshly picked grapes.",
    credit: "Photo: Fabio Ingrosso / CC BY 2.0, via Wikimedia Commons",
    width: 1500,
    height: 1000,
  },
  harvestMachine: {
    file: "wine-harvest-mechanical-harvester.jpg",
    alt: "A mechanical grape harvester working beside a tractor carrying harvest bins in a vineyard.",
    caption: "Mechanical harvesting in a Chardonnay vineyard, vintage 2012.",
    credit: "Photo: Mark Smith / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1060,
  },
  cellarCover: {
    file: "wine-cellar-oak-barrels-alley.jpg",
    alt: "Rows of oak barrels stacked along a cellar passage lit by small ceiling lights.",
    caption: "Oak barrels in a cellar at Domaine Lamarche, Vosne-Romanée.",
    credit: "Photo: Cruz Liljegren / CC BY 3.0, via Wikimedia Commons",
    width: 1600,
    height: 1067,
  },
  cellarBarrels: {
    file: "wine-cellar-stacked-barrels.jpg",
    alt: "Stacks of oak barrels with chalk markings on their heads in a winery cellar.",
    caption: "Stacked oak barrels bearing chalk marks at Bodegas Fariña.",
    credit: "Photo: Xemenendura / CC0, via Wikimedia Commons",
    width: 1600,
    height: 900,
  },
  tastingCover: {
    file: "wine-tasting-glasses-table.jpg",
    alt: "Wine glasses standing on a set dining table beside folded napkins.",
    caption: "Glasses set for service in a dining room.",
    credit: "Photo: Michael Browning / CC0 (Unsplash, via Wikimedia Commons)",
    width: 1600,
    height: 1067,
  },
  tastingGroup: {
    file: "wine-tasting-barrel-group.jpg",
    alt: "A group of people gathered round a barrel as one of them draws wine from it for a tasting.",
    caption: "A group tasting wine straight from the barrel.",
    credit: "Photo: JJ / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1200,
  },
  regionsCover: {
    file: "wine-region-tuscany-chianti.jpg",
    alt: "Rolling vineyard hills in Chianti, Tuscany, with a red-roofed estate and harvest activity in the distance.",
    caption: "Vineyards in the hills of Chianti, Tuscany.",
    credit: "Photo: dog4aday / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1067,
  },
  regionsNapa: {
    file: "wine-region-napa-valley-autumn.jpg",
    alt: "Rows of autumn-coloured vines stretching toward a mountain in Napa Valley.",
    caption: "Autumn colours in the vineyards of Napa Valley.",
    credit: "Photo: John Morgan / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1098,
  },
  bottleCover: {
    file: "wine-bottle-racks-wall.jpg",
    alt: "A glass-fronted wall of racks holding rows of wine bottles in a temperature-controlled cellar.",
    caption: "Wine bottles resting in a glass-fronted rack.",
    credit: "Photo: Daniel Eidsmoe / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1499,
  },
  bottleCorks: {
    file: "wine-bottle-corks-closeup.jpg",
    alt: "A close-up pile of natural wine corks stamped with winery names.",
    caption: "Natural corks, stamped with a winery's mark.",
    credit: "Photo: Sarah Stierch / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1200,
  },
  bottleTops: {
    file: "wine-bottle-tops-closures.jpg",
    alt: "The tops and foil capsules of two wine bottles lying on a wooden shelf.",
    caption: "Bottle tops and capsules, where the glass, the foil and the seal meet.",
    credit: "Photo: cogdogblog / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1067,
  },
  processCover: {
    file: "winery-stainless-fermentation-hall.jpg",
    alt: "A bright winery hall lined with stainless-steel fermentation tanks and a row of oak barrels on the back wall.",
    caption: "Stainless-steel fermentation vessels in a winery hall.",
    credit: "Photo: Jongleur100 / Public domain, via Wikimedia Commons",
    width: 1600,
    height: 1200,
  },
  processPress: {
    file: "winery-traditional-basket-press.jpg",
    alt: "A traditional wooden basket press displayed against a brick wall, with a large wicker basket beside it.",
    caption: "A traditional basket press at Miguel Torres, Curicó, Chile.",
    credit: "Photo: Paul Lowry / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1071,
  },
  processThermo: {
    file: "winery-fermentation-tank-thermometer.jpg",
    alt: "A round thermometer mounted on the dimpled stainless-steel surface of a fermentation tank.",
    caption: "A thermometer on a stainless-steel tank at Viña Undurraga, Chile.",
    credit: "Photo: Aeveraal / CC BY 4.0, via Wikimedia Commons",
    width: 1600,
    height: 1200,
  },
  cocktailCover: {
    file: "wine-cocktail-aperol-spritz.jpg",
    alt: "Two orange Aperol spritz cocktails in wine glasses, each garnished with a slice of orange.",
    caption: "Aperol spritz, the wine-based aperitif that has become a modern bar staple.",
    credit: "Photo: Sarah Stierch (Missvain) / CC BY 4.0, via Wikimedia Commons",
    width: 1600,
    height: 1200,
  },
  cocktailFrose: {
    file: "wine-cocktail-frose-lavender.jpg",
    alt: "Glasses of pale pink frozen rosé garnished with lavender sprigs on a white serving tray.",
    caption: "Frosé — frozen rosé finished with lavender — at a summer table.",
    credit: "Photo: ProFlowers / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1068,
  },
  sustainCover: {
    file: "sustainable-vineyard-cover-crop-napa.jpg",
    alt: "Bright green vine rows with flowering ground cover between them under a blue sky in Napa Valley.",
    caption: "A Cabernet Sauvignon vineyard with green ground cover between the rows.",
    credit: "Photo: Sarah Stierch (Missvain) / CC BY 4.0, via Wikimedia Commons",
    width: 1600,
    height: 1200,
  },
  sustainDrip: {
    file: "vineyard-drip-irrigation-filters.jpg",
    alt: "A row of red drip-irrigation filter units connected by white pipes at the edge of a vineyard.",
    caption: "Drip-irrigation filter units at a vineyard.",
    credit: "Photo: J. M. Villarreal / USDA NRCS, CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1198,
  },
  sustainLake: {
    file: "vineyard-reservoir-atlas-peak.jpg",
    alt: "A blue reservoir lying beside neatly planted vineyard rows and green fields on rolling hills.",
    caption: "A reservoir beside the vineyards of Atlas Peak, Napa Valley.",
    credit: "Photo: Deb Harkness / CC BY 2.0, via Wikimedia Commons",
    width: 1600,
    height: 1200,
  },
} satisfies Record<string, Photo>;

/* General further-reading references (real organisations; see docs/editorial-references.md) */
const REF = {
  oiv: { label: "International Organisation of Vine and Wine (OIV)", url: "https://www.oiv.int/" },
  ucdavis: { label: "UC Davis Department of Viticulture & Enology", url: "https://wineserver.ucdavis.edu/" },
  britannica: { label: "Encyclopaedia Britannica — Wine", url: "https://www.britannica.com/topic/wine" },
  bordeaux: { label: "Bordeaux Wines (Conseil Interprofessionnel du Vin de Bordeaux)", url: "https://www.bordeaux.com/" },
  chianti: { label: "Consorzio Vino Chianti Classico", url: "https://www.chianticlassico.com/en/" },
  rioja: { label: "Rioja Wine (Consejo Regulador DOCa Rioja)", url: "https://www.riojawine.com/en" },
  napa: { label: "Napa Valley Vintners", url: "https://www.napavintners.com/" },
  ttb: { label: "U.S. Alcohol and Tobacco Tax and Trade Bureau (TTB) — wine labelling", url: "https://www.ttb.gov/" },
  wineInstitute: { label: "Wine Institute", url: "https://www.wineinstitute.org/" },
  cswa: { label: "California Sustainable Winegrowing Alliance", url: "https://www.sustainablewinegrowing.org/" },
  fao: { label: "FAO — Land & Water", url: "https://www.fao.org/land-water/en/" },
} satisfies Record<string, Source>;

type RawArticle = Omit<Article, "readMins">;

const RAW: RawArticle[] = [
  {
    slug: "the-art-of-the-grape-harvest",
    title: "The Art of the Grape Harvest",
    subtitle: "Timing, hands and weather: what it takes to bring a vineyard's year in from the vines.",
    excerpt:
      "Harvest is a year's work decided in days — how growers read ripeness, choose between hand and machine, and live with the weather.",
    category: "viticulture",
    author: AN,
    date: "2026-12-22",
    coverPhoto: PHOTO.harvestCover,
    tags: ["grape harvest", "viticulture", "ripeness", "harvesting methods"],
    sample: true,
    sources: [REF.oiv, REF.ucdavis, REF.britannica],
    blocks: [
      {
        type: "p",
        text: "For most of the year a vineyard is a study in patience. Then, within a few weeks, everything depends on timing. Harvest is the point at which a season of weather, soil and care is turned into fruit — and the decisions made in those days will follow the wine into the cellar.",
      },
      {
        type: "p",
        text: "There is no single right day to pick. Growers watch the grapes themselves — colour, taste, seed ripeness — as closely as they watch the calendar.",
      },
      { type: "h2", text: "Reading ripeness" },
      {
        type: "p",
        text: "As grapes ripen, sugar levels rise and acidity falls. Growers sample berries across their blocks and track these changes, tasting as they go. Picking early tends to preserve freshness and acidity; waiting longer can bring fuller flavours and higher sugar, with the risk that rain, heat or birds get there first.",
      },
      {
        type: "p",
        text: "The goal is balance, not a number on a meter. Two vineyards a short drive apart can be ready on different days, and often are.",
      },
      {
        type: "quote",
        text: "Harvest is the one moment when a year of growing becomes a decision.",
      },
      { type: "h2", text: "Hands or machine" },
      {
        type: "p",
        text: "Hand picking is slow and selective: pickers can leave unripe or damaged bunches on the vine, and it remains essential on steep slopes and for delicate fruit. Mechanical harvesters work quickly — often at night, when the fruit is cooler — and suit many larger vineyards with flat or gently rolling rows.",
      },
      {
        type: "figure",
        photo: PHOTO.harvestMachine,
      },
      {
        type: "p",
        text: "Neither method is automatically better. The right choice depends on the site, the grape, the weather and the kind of wine the grower has in mind.",
      },
      { type: "h2", text: "The weather's veto" },
      {
        type: "p",
        text: "Harvest conditions shape the wine as much as the growing season does. Rain just before picking can swell the berries and dilute flavour; prolonged damp invites rot; a heat spike can push sugar ahead of flavour. Growers respond by picking earlier, sorting more carefully and rescheduling at short notice.",
      },
      {
        type: "figure",
        photo: PHOTO.harvestBasket,
      },
      {
        type: "p",
        text: "In the end, a harvest is a series of small judgments made under pressure — and a reminder that wine is made in the vineyard long before it reaches the cellar.",
      },
    ],
  },
  {
    slug: "inside-the-wine-cellar",
    title: "Inside the Wine Cellar",
    subtitle: "Fermentation, ageing and the quiet conditions that turn grape juice into wine.",
    excerpt:
      "Yeast does the first work; time and wood do the rest. A look inside the cellar, where temperature, barrels and patience shape the wine.",
    category: "winemaking",
    author: DUC,
    date: "2026-12-19",
    coverPhoto: PHOTO.cellarCover,
    tags: ["wine cellar", "fermentation", "ageing", "oak barrels"],
    sample: true,
    sources: [REF.britannica, REF.ucdavis, REF.oiv],
    blocks: [
      {
        type: "p",
        text: "Once grapes are crushed or pressed, the quiet part of winemaking begins. A cellar is not a warehouse; it is a controlled environment where temperature, humidity, wood and time are allowed to do their work.",
      },
      { type: "h2", text: "Fermentation: where wine begins" },
      {
        type: "p",
        text: "Yeast consumes the sugar in grape juice and turns it into alcohol and carbon dioxide — the process we call fermentation. Red wines usually ferment in contact with their skins, which give colour and tannin; most whites are separated from the skins first.",
      },
      {
        type: "p",
        text: "Temperature is one of the winemaker's main controls. Cooler ferments tend to preserve fresh aromas, while warmer ones can extract more colour and body. The choice of yeast, too, leaves its mark.",
      },
      {
        type: "quote",
        text: "A cellar is a room built around patience: most of the work it does is simply time.",
      },
      { type: "h2", text: "Ageing and the role of oak" },
      {
        type: "p",
        text: "After fermentation, wine may rest in stainless steel, concrete or oak. Stainless steel keeps a wine fresh and fruit-forward. Oak — most often in small barriques of around 225 litres — lets a wine exchange a little oxygen with the air over months and adds flavours of its own: vanilla, spice, toast or smoke, depending on the wood and how it was seasoned and toasted.",
      },
      {
        type: "p",
        text: "New barrels give more flavour than old ones, so many wines are aged in a mix of the two. The aim is support, not disguise.",
      },
      {
        type: "figure",
        photo: PHOTO.cellarBarrels,
      },
      { type: "h2", text: "The conditions of a cellar" },
      {
        type: "p",
        text: "Cellars are designed for steadiness: cool, dark and humid, with stable temperature and little vibration. Bottles kept for years lie on their side so the cork stays in contact with the wine; barrels are kept topped up so that air does less harm.",
      },
      {
        type: "p",
        text: "None of this makes wine by itself. But the cellar sets the pace — and gives the grower's work the time it needs to become wine.",
      },
    ],
  },
  {
    slug: "learning-to-taste-wine",
    title: "Learning to Taste Wine",
    subtitle: "Colour, aroma, body, acidity and finish — a beginner's guide to paying attention.",
    excerpt:
      "Tasting is a skill, not a secret. A practical, unpretentious way to slow down and notice what is actually in the glass.",
    category: "wine-culture",
    author: MAI,
    date: "2026-12-16",
    coverPhoto: PHOTO.tastingCover,
    tags: ["wine tasting", "aroma", "acidity", "tannin", "beginners"],
    sample: true,
    sources: [REF.britannica, REF.oiv, REF.wineInstitute],
    blocks: [
      {
        type: "p",
        text: "Most wine tasting is not about scoring or detecting hidden flavours. It is about paying attention for a minute or two — to what the wine looks like, smells like, tastes like and leaves behind.",
      },
      { type: "h2", text: "Start with the eyes" },
      {
        type: "p",
        text: "Look at the wine against a pale background. Colour can hint at grape, age and style: reds range from purple-ruby when young to garnet and brick as they mature, while whites move from pale green-gold to deeper amber. Swirl the glass gently and watch the wine run down the sides; thicker streaks can suggest more body or alcohol.",
      },
      { type: "h2", text: "Then the nose" },
      {
        type: "p",
        text: "Smell is where most of the pleasure hides. Bring the glass close and sniff — there is no need to plunge your nose in. Try to name what you notice: fruit, flowers, herbs, earth, spice, smoke or wood. A young wine may smell simple and bright; a mature one more layered.",
      },
      {
        type: "quote",
        text: "Taste is only attention with a little practice.",
      },
      { type: "h2", text: "Next the palate" },
      {
        type: "p",
        text: "Take a sip and let the wine move across the tongue. Notice the first impression, the middle of the wine and how it feels. Body is the sense of weight; acidity makes the mouth water and brings freshness; tannin in reds can feel drying or grippy. Sweetness, alcohol and flavour intensity all add to the picture.",
      },
      {
        type: "figure",
        photo: PHOTO.tastingGroup,
      },
      {
        type: "p",
        text: "Finally, the finish: how long does the impression stay after you swallow? A long, balanced finish is a mark of quality in any style. So is balance — no single element, whether acid, alcohol or tannin, should stick out.",
      },
      {
        type: "p",
        text: "Try comparing two glasses side by side and keep short notes. The vocabulary arrives quickly once the habit does — and the best tasting note is simply one that helps you remember what you liked.",
      },
    ],
  },
  {
    slug: "worlds-great-wine-regions",
    title: "The World's Great Wine Regions",
    subtitle: "Bordeaux, Tuscany, Rioja and Napa Valley — four places where geography and climate write the style.",
    excerpt:
      "Where wine is grown matters as much as how. A tour of four famous regions and the landscapes behind them.",
    category: "travel-regions",
    author: LINH,
    date: "2026-12-13",
    coverPhoto: PHOTO.regionsCover,
    tags: ["Bordeaux", "Tuscany", "Rioja", "Napa Valley", "wine regions", "terroir"],
    sample: true,
    sources: [REF.bordeaux, REF.chianti, REF.rioja, REF.napa],
    blocks: [
      {
        type: "p",
        text: "Every famous wine region is an answer to a question posed by its landscape: how much sun, how much rain, which soils, which slope. Bordeaux, Tuscany, Rioja and Napa Valley sit in very different corners of the world, yet each built its reputation on the fit between a place and its grapes.",
      },
      {
        type: "quote",
        text: "Every wine region is a landscape with an opinion.",
      },
      { type: "h2", text: "Bordeaux: blends by the estuary" },
      {
        type: "p",
        text: "In south-western France, Bordeaux is shaped by the Gironde estuary and its rivers. The region is known for blended reds — typically Cabernet Sauvignon and Merlot, with Cabernet Franc and Petit Verdot among the supporting grapes — and for white wines from Sauvignon Blanc and Sémillon. The distinctions between the Left Bank and the Right Bank are a reminder of how a few kilometres and a change of soil can alter a wine.",
      },
      { type: "h2", text: "Tuscany: hills and Sangiovese" },
      {
        type: "p",
        text: "Tuscany's vineyards sit among rolling hills under a Mediterranean light. The region's signature grape is Sangiovese, the foundation of Chianti and Chianti Classico, with styles that range from bright and red-fruited to firmer and more savoury. Altitude helps vineyards here keep their freshness through warm summers.",
      },
      {
        type: "figure",
        photo: PHOTO.regionsCover,
      },
      { type: "h2", text: "Rioja: the Atlantic side of Spain" },
      {
        type: "p",
        text: "In northern Spain, Rioja lies between the Atlantic and the Mediterranean. Its red wines are commonly built around Tempranillo, often with Garnacha and other grapes, and extended ageing in oak — reflected in the familiar Reserva and Gran Reserva labels — is part of local tradition.",
      },
      { type: "h2", text: "Napa Valley: a newer name with an old idea" },
      {
        type: "p",
        text: "Napa Valley in California rose to fame in the second half of the twentieth century, showing that the so-called New World could make world-class Cabernet Sauvignon. A long, narrow valley, morning fog and a patchwork of soils give growers a wide range of sites to work with.",
      },
      {
        type: "figure",
        photo: PHOTO.regionsNapa,
      },
      {
        type: "p",
        text: "Different regions, one common thread: wine styles begin with a place. The best wine travel simply tastes a landscape — whatever its latitude — one glass at a time.",
      },
    ],
  },
  {
    slug: "story-behind-the-bottle",
    title: "The Story Behind the Bottle",
    subtitle: "Labels, glass, corks and capsules: how packaging carries a wine to the table — and tells you what to expect.",
    excerpt:
      "Before a bottle is opened it has to introduce itself: a label, a shape, a closure and a capsule all speak before the first sip.",
    category: "design-heritage",
    author: AN,
    date: "2026-12-10",
    coverPhoto: PHOTO.bottleCover,
    tags: ["wine label", "bottle", "cork", "capsule", "packaging", "branding"],
    sample: true,
    sources: [REF.ttb, REF.oiv, REF.wineInstitute],
    blocks: [
      {
        type: "p",
        text: "Before a bottle is opened it has to introduce itself. A label, a shape, a closure and a capsule all speak before the first sip — and together they carry more history than most drinkers stop to notice.",
      },
      {
        type: "quote",
        text: "A label is a promise made before the first sip.",
      },
      { type: "h2", text: "The label as a first impression" },
      {
        type: "p",
        text: "A label has a practical job — telling you the producer, the region, the grape, the vintage and the alcohol level — and a persuasive one: catching your eye on a crowded shelf. The best labels balance both, with typography, illustration and paper stock chosen as carefully as anything in the cellar.",
      },
      {
        type: "p",
        text: "Rules differ from market to market, but most require certain details on the label, while producers often add their own signals of origin, growing method or food pairing.",
      },
      { type: "h2", text: "Bottle shapes and closures" },
      {
        type: "p",
        text: "Bottle shapes have deep roots: the high-shouldered Bordeaux bottle, the sloped-shouldered Burgundy bottle and the tall, narrow flute associated with Riesling and Alsace all come from their regions — and still hint at where a wine comes from or how it is meant to be enjoyed.",
      },
      {
        type: "figure",
        photo: PHOTO.bottleTops,
      },
      {
        type: "p",
        text: "Tradition favours natural cork, which allows a wine to age for years with a very small exchange of oxygen. Screwcaps seal tightly and reliably and are popular for wines meant to be drunk young; synthetic corks, glass stoppers and crown caps also have their place. Every closure is a trade-off between price, convenience and ageing.",
      },
      { type: "h2", text: "Designing the whole experience" },
      {
        type: "p",
        text: "Packaging is also a question of weight, shape and material. Lighter bottles and recyclable alternatives are becoming part of the design brief, alongside a look that stands out without excess.",
      },
      {
        type: "figure",
        photo: PHOTO.bottleCorks,
      },
      {
        type: "p",
        text: "A bottle is more than a container. It is the point where design, tradition and the wine itself meet — which is why the story behind the bottle is worth reading before you pull the cork.",
      },
    ],
  },
  {
    slug: "from-grape-to-glass",
    title: "From Grape to Glass",
    subtitle: "Harvest, pressing, fermentation, ageing and bottling — the essential steps of a winemaker's year.",
    excerpt:
      "How does a bunch of grapes become a bottle of wine? A walk through the process, from sorting table to bottling line.",
    category: "winemaking",
    author: DUC,
    date: "2026-12-07",
    coverPhoto: PHOTO.processCover,
    tags: ["winemaking", "pressing", "fermentation", "filtration", "bottling"],
    sample: true,
    sources: [REF.ucdavis, REF.oiv, REF.britannica],
    blocks: [
      {
        type: "p",
        text: "Wine is often described as a simple thing — grapes, yeast and time. The truth is a long sequence of choices, each one nudging the wine in a particular direction. Here is how the journey usually runs.",
      },
      { type: "h2", text: "Choosing and sorting the grapes" },
      {
        type: "p",
        text: "It begins with the fruit. Growers time the harvest and pick — by hand or machine — at the point they judge best for the wine they have in mind. At the winery, grapes are sorted to remove damaged bunches, leaves and other matter before processing.",
      },
      { type: "h2", text: "Crushing, pressing and maceration" },
      {
        type: "p",
        text: "For reds, grapes are usually destemmed and crushed, then left to soak with their skins and seeds in a process called maceration, which draws out colour and tannin. For most whites, the fruit is pressed soon after arrival so that the juice is separated from the skins.",
      },
      {
        type: "figure",
        photo: PHOTO.processPress,
      },
      { type: "h2", text: "Fermentation" },
      {
        type: "p",
        text: "Yeast turns sugar into alcohol and carbon dioxide. Whether wild or cultivated, the choice of yeast and the temperature of the fermentation shape the wine's aromas, alcohol and texture. The winemaker may stir or pump the tank, cool it down, or stop the process early to leave some natural sweetness.",
      },
      {
        type: "figure",
        photo: PHOTO.processThermo,
      },
      {
        type: "quote",
        text: "Winemaking is a long sequence of small decisions about time.",
      },
      { type: "h2", text: "Ageing, finishing and bottling" },
      {
        type: "p",
        text: "The wine may rest in steel to keep its freshness or in oak for structure and flavour. Before bottling come blending and finishing — adjusting acidity, fining or filtering for clarity and stability — and then the bottle itself: filled, sealed and labelled.",
      },
      {
        type: "figure",
        photo: PHOTO.processCover,
      },
      {
        type: "p",
        text: "Every step is a choice, and every choice leaves a trace in the glass. Winemaking, in the end, is a long series of small decisions about time.",
      },
    ],
  },
  {
    slug: "beyond-the-wine-glass",
    title: "Beyond the Wine Glass",
    subtitle: "Wine cocktails and grape spirits: when wine leaves the glass and joins the bar.",
    excerpt:
      "Spritz, sangria, kir and grape spirits — the long history and lively present of wine as a mixed drink.",
    category: "drinks-mixology",
    author: MAI,
    date: "2026-12-04",
    coverPhoto: PHOTO.cocktailCover,
    tags: ["wine cocktails", "grape spirits", "mixology", "spritz", "sangria"],
    sample: true,
    sources: [REF.oiv, REF.wineInstitute, REF.britannica],
    blocks: [
      {
        type: "p",
        text: "For most of us, wine arrives in a glass and is finished on its own. Yet for as long as wine has been made it has also been mixed — with water, fruit, herbs, spirits and soda — and that tradition is more alive than ever at the modern bar.",
      },
      { type: "h2", text: "Wine as an ingredient" },
      {
        type: "p",
        text: "Wine brings acidity, fruit and colour to a drink. Sparkling wine gives lift to a spritz; dry white wine stretches a wine spritzer; red wine mingles with fruit and a little brandy in sangria. Fortified wines, whose fermentation is stopped by adding grape spirit, form the backbone of vermouth and many aperitifs.",
      },
      {
        type: "figure",
        photo: PHOTO.cocktailFrose,
      },
      {
        type: "quote",
        text: "The best wine cocktails do not hide the wine; they frame it.",
      },
      { type: "h2", text: "Grape spirits" },
      {
        type: "p",
        text: "Beyond wine lies a wider family of grape-based drinks: brandy and cognac distilled from wine, grappa made from pomace, pisco and armagnac — and, as our cover feature More than wine follows, a Vietnamese grape liquor built on a traditional rice spirit.",
      },
      { type: "h2", text: "The modern bar" },
      {
        type: "p",
        text: "Today's bartenders treat wine and grape spirits with the same care as any other ingredient: balancing sweetness and acidity, watching dilution, and letting the grape character show. The return of the low-alcohol spritz has shown how naturally wine fits a lighter style of drinking.",
      },
      {
        type: "p",
        text: "The best wine cocktails do not hide the wine; they frame it. Whether it is a spritz at dusk or a house aperitif, the glass is only one way to appreciate a grape.",
      },
    ],
  },
  {
    slug: "future-of-sustainable-winemaking",
    title: "The Future of Sustainable Winemaking",
    subtitle: "Water, soil, energy and climate: how vineyards are adapting to a changing world.",
    excerpt:
      "Grapes are a crop of place — and place is changing. Inside the shift toward more sustainable vineyards and wineries.",
    category: "industry-sustainability",
    author: LINH,
    date: "2026-11-29",
    coverPhoto: PHOTO.sustainCover,
    tags: ["sustainability", "climate", "water management", "organic vineyard", "drip irrigation"],
    sample: true,
    sources: [REF.oiv, REF.cswa, REF.fao],
    blocks: [
      {
        type: "p",
        text: "Wine is deeply local: the style of a region reflects its climate and soil. That is also why winegrowers often notice a changing climate sooner than most. A hotter summer, a drier spring or an unexpected frost is not an abstraction — it is a threat to a year's work.",
      },
      { type: "h2", text: "Growing with less" },
      {
        type: "p",
        text: "In the vineyard, sustainability starts with healthier soil and vines: cover crops between rows, reduced tillage, composting and encouraging biodiversity. More careful use of water — drip irrigation where it is needed, and choosing rootstocks and varieties suited to the site — can help vines cope with drier seasons.",
      },
      {
        type: "figure",
        photo: PHOTO.sustainLake,
      },
      {
        type: "quote",
        text: "The most sustainable wine is the one a region can still make in fifty years.",
      },
      { type: "h2", text: "Water, energy and waste" },
      {
        type: "p",
        text: "In the cellar, wineries are looking at their biggest inputs: water for cleaning, the refrigeration and energy behind it, and the glass bottle itself, whose weight and transport account for a large share of a wine's footprint. Lighter bottles, renewable electricity and more careful water use are among the common responses.",
      },
      {
        type: "figure",
        photo: PHOTO.sustainDrip,
      },
      { type: "h2", text: "Climate challenges and adaptation" },
      {
        type: "p",
        text: "Warmer seasons can change ripeness and alcohol levels and move harvest dates earlier. Growers are experimenting with cooler, higher-altitude sites, different canopy management and adapted grape varieties — while trying to keep the character that made their region known.",
      },
      {
        type: "figure",
        photo: PHOTO.sustainCover,
      },
      {
        type: "p",
        text: "None of this is simple, and no single practice is a universal answer. But the direction is clear: the vineyards that endure will be those that work with their environment rather than against it.",
      },
    ],
  },
];

/* ———————————————————————— Helpers ———————————————————————— */

const wordsIn = (blocks: ArticleBlock[]): number =>
  blocks.reduce((n, b) => n + (b.type === "figure" ? 0 : b.text.split(/\s+/).filter(Boolean).length), 0);

const readingMinutes = (blocks: ArticleBlock[]): number => Math.max(3, Math.round(wordsIn(blocks) / 170));

/** Sample stories (without the feature), with reading time computed. */
export const ARTICLES: Article[] = RAW.map((a) => ({ ...a, readMins: readingMinutes(a.blocks) }));

/** Every story on the site, the feature first. */
export const ALL_ARTICLES: Article[] = [FEATURE, ...ARTICLES];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2026-12-15" -> "December 15, 2026" (no timezone surprises). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function sortByDateDesc(list: Article[]): Article[] {
  return [...list].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getArticle(slug: string): Article | undefined {
  return ALL_ARTICLES.find((a) => a.slug === slug);
}

/** Newest stories for the homepage (feature excluded, it has its own slot). */
export function latestStories(count: number): Article[] {
  return sortByDateDesc(ARTICLES).slice(0, count);
}

export function articlesByCategoryId(id: string, includeFeature = true): Article[] {
  const list = includeFeature ? ALL_ARTICLES : ARTICLES;
  return sortByDateDesc(list).filter((a) => a.category === id);
}

export function relatedArticles(current: Article, count = 3): Article[] {
  const same = sortByDateDesc(ALL_ARTICLES.filter((a) => a.slug !== current.slug && a.category === current.category));
  const rest = sortByDateDesc(ALL_ARTICLES.filter((a) => a.slug !== current.slug && a.category !== current.category));
  return [...same, ...rest].slice(0, count);
}

/** Neighbours among the sample stories, newest first. */
export function neighbours(slug: string): { prev: Article | null; next: Article | null } {
  const list = sortByDateDesc(ARTICLES);
  const i = list.findIndex((a) => a.slug === slug);
  if (i === -1) return { prev: null, next: null };
  return { prev: list[i - 1] ?? null, next: list[i + 1] ?? null };
}

const normalize = (s: string): string =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");

/**
 * Simple client-side search across titles, subtitles, excerpts, categories,
 * tags and body text. Returns matches with the strongest fields first.
 */
export function searchArticles(query: string, pool: Article[] = ALL_ARTICLES): Article[] {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  const scored: { a: Article; score: number }[] = [];
  for (const a of pool) {
    const title = normalize(a.title);
    const sub = normalize(a.subtitle);
    const cat = normalize(a.category.replace(/-/g, " "));
    const tags = normalize(a.tags.join(" "));
    const excerpt = normalize(a.excerpt);
    const body = normalize(a.blocks.map((b) => (b.type === "figure" ? "" : b.text)).join(" "));
    let score = 0;
    let hits = 0;
    for (const t of tokens) {
      let s = 0;
      if (title.includes(t)) s += 6;
      if (sub.includes(t)) s += 3;
      if (cat.includes(t)) s += 3;
      if (tags.includes(t)) s += 2;
      if (excerpt.includes(t)) s += 1.5;
      if (body.includes(t)) s += 0.5;
      if (s > 0) hits += 1;
      score += s;
    }
    if (hits === tokens.length && score > 0) scored.push({ a, score });
  }
  return scored.sort((x, y) => y.score - x.score || (x.a.date < y.a.date ? 1 : -1)).map((x) => x.a);
}
