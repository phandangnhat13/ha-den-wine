/**
 * Wine-focused sections of the publication. Labels are used as filter values
 * in /categories?cat=<label>.
 */

export type CategoryId =
  | "viticulture"
  | "winemaking"
  | "wine-culture"
  | "travel-regions"
  | "drinks-mixology"
  | "design-heritage"
  | "industry-sustainability";

export type Category = {
  id: CategoryId;
  label: string;
  blurb: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "viticulture",
    label: "Viticulture",
    blurb: "Vineyards, harvests and the patient craft of growing grapes.",
  },
  {
    id: "winemaking",
    label: "Winemaking",
    blurb: "Cellars, fermentation, ageing and the road from grape to glass.",
  },
  {
    id: "wine-culture",
    label: "Wine Culture",
    blurb: "Tasting, serving and the rituals and ideas that surround wine.",
  },
  {
    id: "travel-regions",
    label: "Travel & Regions",
    blurb: "The places where wine is grown — and how to visit them well.",
  },
  {
    id: "drinks-mixology",
    label: "Drinks & Mixology",
    blurb: "Wine beyond the glass: grape spirits, cocktails and bar craft.",
  },
  {
    id: "design-heritage",
    label: "Design & Heritage",
    blurb: "Labels, bottles, closures and the objects that carry a wine to the table.",
  },
  {
    id: "industry-sustainability",
    label: "Industry & Sustainability",
    blurb: "Climate, water, farming and the future of wine production.",
  },
];

export const categoryById = (id: CategoryId): Category =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export const categoryByLabel = (label: string): Category | undefined =>
  CATEGORIES.find((c) => c.label.toLowerCase() === label.toLowerCase());

export const categoryLabel = (id: CategoryId): string => categoryById(id).label;
