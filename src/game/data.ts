/**
 * Content for the "Say Nho Em Winery" brewing & cocktail game that lives in
 * the "A moment to play" chapter.
 *
 * Adapted from the standalone HTML game supplied by the editorial team:
 * same three scenes, same steps, same five recipes and tasting notes.
 * Wording was aligned with the feature (Hạ Đen grape liquor, 25% ABV) and the
 * emoji-heavy presentation was replaced by the site's SVG art.
 *
 * Everything here is game fiction — it is not reporting from the bar trial.
 */

export type IngId =
  | "wine"
  | "bitters"
  | "egg"
  | "ginger"
  | "lime"
  | "honey"
  | "brown_sugar"
  | "soda"
  | "lemongrass"
  | "cinnamon"
  | "fruit"
  | "ice";

export const ING_NAMES: Record<IngId, string> = {
  wine: "Lâm Thao Hạ Đen Grape Liquor",
  bitters: "Bitters",
  egg: "Egg White",
  ginger: "Ginger Beer",
  lime: "Lemon / Calamansi",
  honey: "Simple / Honey Syrup",
  brown_sugar: "Brown Sugar Syrup",
  soda: "Soda Water",
  lemongrass: "Lemongrass / Pandan / Mint",
  cinnamon: "Cinnamon Stick",
  fruit: "Fresh Fruit Slices",
  ice: "Ice",
};

/** Short labels shown on the bar-shelf tooltips and in the recipe slots. */
export const ING_SHORT: Record<IngId, string> = {
  wine: "Hạ Đen liquor",
  bitters: "Bitters",
  egg: "Egg white",
  ginger: "Ginger beer",
  lime: "Lemon / calamansi",
  honey: "Honey syrup",
  brown_sugar: "Brown sugar",
  soda: "Soda water",
  lemongrass: "Herbs",
  cinnamon: "Cinnamon",
  fruit: "Fresh fruit",
  ice: "Ice",
};

/** Liquid colours layered in the glass as ingredients are added. */
export const ING_COLORS: Record<IngId, string> = {
  wine: "#7c3a44",
  bitters: "#3f2418",
  egg: "#efe6d2",
  ginger: "#d9a65a",
  lime: "#b5cf8a",
  honey: "#d99a45",
  brown_sugar: "#8a5226",
  soda: "#cfe3e4",
  lemongrass: "#6fa07c",
  cinnamon: "#9c5a2a",
  fruit: "#b5574b",
  ice: "#dfeae9",
};

export const ING_HINTS: Record<IngId, string> = {
  wine: "It seems to be missing its very heart — the local Hạ Đen grape liquor.",
  egg: "A silky, foamy top might soften the edge of the spirit.",
  lime: "Perhaps this glass would brighten up with a touch of tartness.",
  honey: "Do you think it could use a whisper of gentle sweetness?",
  brown_sugar: "A deeper, caramelised sweetness might tie the flavours together.",
  bitters: "A subtle note of bitterness could give this drink more depth.",
  ginger: "Something sparkling with a gentle, spicy kick would lift this glass.",
  soda: "It feels a little heavy — a crisp, bubbly finish might lighten it up.",
  lemongrass: "A fragrant herbal breeze is still missing from the aroma.",
  cinnamon: "A hint of warm, cosy spice could make this taste more complete.",
  fruit: "A fresh burst of orchard or citrus fruit might bring it to life.",
  ice: "It would feel far more refreshing served properly chilled.",
};

export const ING_SHELF: IngId[] = [
  "wine",
  "bitters",
  "egg",
  "ginger",
  "lime",
  "honey",
  "brown_sugar",
  "soda",
  "lemongrass",
  "cinnamon",
  "fruit",
  "ice",
];

export type Recipe = {
  id: string;
  tab: string;
  name: string;
  tone: string;
  style: string;
  hint: string;
  required: IngId[];
  ingredients: string[];
  method: string;
  note: string;
};

export const RECIPES: Recipe[] = [
  {
    id: "crimson_sour",
    tab: "Crimson Sour",
    name: "Lâm Thao Crimson Sour",
    tone: "Tart · Sweet · Subtle bitter",
    style: "Softens the distilled spirit edge while lifting the Hạ Đen grape aroma.",
    hint: "“Lightly tart, gently sweet, with a lingering hint of bitterness that softens the warmth. Some like it silky on top.”",
    required: ["wine", "lime", "honey", "bitters"],
    ingredients: [
      "45 ml Lâm Thao Hạ Đen grape liquor (25% ABV)",
      "20 ml fresh lemon juice (or calamansi for a local twist)",
      "15 ml simple syrup (or diluted honey syrup)",
      "15 ml egg white (optional, for silky foam)",
      "2 dashes Angostura bitters",
    ],
    method:
      "Add everything to a shaker. Dry-shake (no ice) for 10 s if using egg white, then shake hard with ice for 10–12 s. Strain into a chilled coupe and express an orange peel over the top.",
    note: "Well-suited as a signature house pour for wine bars and cocktail lounges exploring local Vietnamese produce.",
  },
  {
    id: "grape_mule",
    tab: "Grape Mule",
    name: "Northern Grape Mule",
    tone: "Crisp · Gently spicy · Fizzy",
    style: "A bright riff on the Moscow Mule with lively carbonation.",
    hint: "“Bright, crisp and sparkling with a gentle spicy warmth that dances on the tongue — best enjoyed ice-cold.”",
    required: ["wine", "lime", "ginger", "ice"],
    ingredients: [
      "45 ml Lâm Thao Hạ Đen grape liquor",
      "15 ml fresh lime juice",
      "90–100 ml chilled ginger beer",
      "Full glass of ice cubes",
    ],
    method:
      "Pour liquor and lime juice into a tall glass or copper mug filled with ice. Top gently with ginger beer, give 1–2 soft stirs, and garnish with a ginger slice and mint sprig.",
    note: "Approachable and refreshing for weekend evenings or guests trying craft Hạ Đen liquor for the first time.",
  },
  {
    id: "garden_highball",
    tab: "Garden Highball",
    name: "Phú Thọ Garden Highball",
    tone: "Light · Herbal · Refreshing",
    style: "A delicate, aromatic highball celebrating northern tropical botanicals.",
    hint: "“Airy, refreshing and delicately herbal, like a breezy evening stroll through a tropical garden.”",
    required: ["wine", "lemongrass", "lime", "soda"],
    ingredients: [
      "40 ml Lâm Thao Hạ Đen grape liquor",
      "15 ml lemongrass–pandan syrup (1:1 ratio)",
      "10 ml fresh calamansi juice",
      "100 ml chilled unsweetened soda water",
    ],
    method:
      "Build liquor, syrup and calamansi juice over ice in a highball glass. Top slowly with cold soda water to preserve fizz; garnish with a bruised lemongrass stalk and pandan knot.",
    note: "Easy to batch and scale on B2B bar menus while spotlighting northern regional ingredients.",
  },
  {
    id: "sangria",
    tab: "Sangria Việt",
    name: "Hạ Đen Sangria Việt",
    tone: "Fruity · Softly spiced · Easy",
    style: "A lighter, welcoming take on European red fruit sangria.",
    hint: "“Juicy, approachable and softly spiced — made for chilling slowly and sharing around the table.”",
    required: ["wine", "fruit", "cinnamon", "soda"],
    ingredients: [
      "150 ml Lâm Thao Hạ Đen grape liquor (pitcher, ~4–5 pours)",
      "50 ml fresh orange juice & 30 ml lemon juice",
      "1/2 red apple, 1/2 orange, halved fresh Hạ Đen grapes",
      "1 small cinnamon stick",
      "250 ml chilled soda water or sparkling apple cider",
    ],
    method:
      "Combine fruit slices, cinnamon, liquor and citrus juices in a pitcher. Chill for at least 2–3 hours so flavours meld; top with ice and cold soda right before serving.",
    note: "Ideal for light gatherings, tasting workshops or shared group carafes.",
  },
  {
    id: "old_fashioned",
    tab: "Old Fashioned",
    name: "Smoked Grape Old Fashioned",
    tone: "Rich · Warm · Classic",
    style: "Deep and contemplative, honouring the warmth of the distilled rice spirit.",
    hint: "“Deep, velvety and quietly smoky, where dark sweetness meets a firm, classic warmth over slow-melting ice.”",
    required: ["wine", "brown_sugar", "bitters", "cinnamon", "ice"],
    ingredients: [
      "50 ml Lâm Thao Hạ Đen grape liquor",
      "5 ml dark brown sugar syrup",
      "2 dashes chocolate or aromatic bitters",
      "1 large rock ice cube",
      "1 dry cinnamon stick (for smoking)",
    ],
    method:
      "Stir liquor, brown sugar syrup and bitters over ice for about 20 s until deeply chilled. Strain over a large ice rock, lightly smoke with a toasted cinnamon stick, and finish with an orange peel twist.",
    note: "Crafted for seasoned drinkers and dimly lit cocktail lounges.",
  },
];

/** Order used when scoring a pour (most specific recipe first). */
export const CHECK_ORDER = ["old_fashioned", "crimson_sour", "garden_highball", "sangria", "grape_mule"];

export type GameStep =
  | "harvest"
  | "move_basket"
  | "ws_sort_grapes"
  | "ws_drop_grapes"
  | "wood"
  | "blow"
  | "yeast"
  | "distill_mash"
  | "distilling"
  | "pour_spirit"
  | "aging"
  | "ready_jar"
  | "bar";

export const STEP_HINTS: Record<GameStep, string> = {
  harvest: "Drag all three Hạ Đen grape clusters from the trellis into the basket — or tap a cluster, then tap the basket.",
  move_basket: "The basket is full. Drag it to the Workshop Door on the right.",
  ws_sort_grapes: "Sort the fruit before steeping: discard 3 bruised grapes and remove 2 stems.",
  ws_drop_grapes: "Drag the sorted grape basket into the Aging Drum on the right.",
  wood: "Drag the firewood from the tray into the Boiler on the left.",
  blow: "Stoke the fire on the Boiler to steam the rice steamer.",
  yeast: "Drag the yeast starter into the Rice Steamer to mix with the cooked rice.",
  distill_mash: "Drag the fermented rice mash into the Copper Still to distill the spirit.",
  distilling: "Distillation is running — hold on for a moment.",
  pour_spirit: "Drag the pure rice spirit into the Aging Drum to seal it.",
  aging: "Fast-forwarding three to six months of steeping…",
  ready_jar: "Steeping complete. Tap the Aging Drum to open it.",
  bar: "Drag ingredients into the glass — or tap one, then tap the glass. Check Recipes for tasting notes and clues.",
};

export const SORT_ITEMS: { id: number; kind: "bad" | "stem" | "good"; label: string }[] = [
  { id: 0, kind: "bad", label: "Bruised" },
  { id: 1, kind: "good", label: "Fresh" },
  { id: 2, kind: "stem", label: "Stem" },
  { id: 3, kind: "stem", label: "Dry stem" },
  { id: 4, kind: "bad", label: "Overripe" },
  { id: 5, kind: "bad", label: "Spoiled" },
];
