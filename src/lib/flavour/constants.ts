import type { PartCategory, ProcessKey, Safety } from "./types";

export const BRAND = "Plant Flavour Lab";

export const MONKEY = {
  plant: "Celery",
  part: "leaf (raw)",
  axis: "bitter" as const,
  score: 5,
  note: "Raw celery leaf = 5/10 bitterness. All bitterness scores in this lab are comparative to that monkey, not laboratory measurements.",
};

export const PART_SECTIONS: {
  id: PartCategory;
  title: string;
  blurb: string;
}[] = [
  {
    id: "roots-tubers",
    title: "Roots & Tubers",
    blurb: "Storage organs rich in sugars, starch, and earthy phenolics.",
  },
  {
    id: "bulbs-rhizomes",
    title: "Bulbs, Rhizomes & Corms",
    blurb: "Sulfur alliums, gingerols, and other underground flavour factories.",
  },
  {
    id: "stems-stalks",
    title: "Stems & Stalks",
    blurb: "Crisp petioles and young shoots where water, sugars, and green volatiles meet.",
  },
  {
    id: "leaves-herbs",
    title: "Leaves & Herbs",
    blurb: "The monkey lives here — bitterness, chlorophyll notes, and essential oils.",
  },
  {
    id: "flowers",
    title: "Flowers",
    blurb: "Often delicate, aromatic, and useful for flavouring even when uncommon as food.",
  },
  {
    id: "fruits-flesh",
    title: "Fruits & Flesh",
    blurb: "Sugars, acids, and ripe aromatics — the everyday experimental pantry.",
  },
  {
    id: "peels-pith",
    title: "Peels, Pith & Rinds",
    blurb: "Concentrated oils and bitter limonoids; excellent for infusions and candying.",
  },
  {
    id: "seeds-nuts",
    title: "Seeds & Nuts",
    blurb: "Oils, pungent mustard chemistry, and roasted Maillard potential.",
  },
];

export const PROCESS_COLUMNS: {
  key: ProcessKey;
  label: string;
  short: string;
}[] = [
  { key: "raw", label: "Raw baseline", short: "Raw" },
  { key: "crushed", label: "Crushed / macerated", short: "Crushed" },
  { key: "dried", label: "Dried", short: "Dried" },
  { key: "frozen", label: "Frozen / thawed", short: "Frozen" },
  { key: "lowTemp", label: "Low-temperature heat", short: "Low heat" },
  { key: "boiled", label: "Boiled in water", short: "Boiled" },
  { key: "steamed", label: "Steamed / blanched", short: "Steamed" },
  { key: "roasted", label: "Roasted / toasted", short: "Roasted" },
  { key: "fried", label: "Fried / sautéed", short: "Fried" },
  { key: "soakedWater", label: "Left in water", short: "Soaked" },
  { key: "steepedTea", label: "Steeped as tea", short: "Tea" },
  { key: "milkInfusion", label: "Steeped with milk", short: "Milk" },
  { key: "oilInfusion", label: "Oil infusion", short: "Oil" },
  { key: "alcoholExtraction", label: "Alcohol extraction", short: "Alcohol" },
  { key: "fermented", label: "Fermented / pickled", short: "Fermented" },
  { key: "sugarSalt", label: "Sugar / salt cure", short: "Cure" },
];

export const FLAVOUR_AXES = [
  { key: "bitter", label: "Bitter", monkey: true },
  { key: "sweet", label: "Sweet" },
  { key: "sour", label: "Sour" },
  { key: "salty", label: "Salty / mineral" },
  { key: "umami", label: "Umami" },
  { key: "astringent", label: "Astringent" },
  { key: "pungent", label: "Pungent / heat" },
  { key: "green", label: "Green / herbal" },
] as const;

export const SAFETY_LABELS: Record<
  Safety,
  { label: string; tone: "ok" | "warn" | "danger" | "info" }
> = {
  "safe-raw": { label: "Safe raw", tone: "ok" },
  "safe-cooked": { label: "Safe when cooked/processed", tone: "warn" },
  "small-quantities": { label: "Small / traditional quantities", tone: "warn" },
  "uncommon-flavouring": { label: "Edible but uncommon", tone: "info" },
  "not-recommended": { label: "Not recommended", tone: "danger" },
  toxic: { label: "Toxic — do not eat", tone: "danger" },
};

export const SCORE_COLOURS = [
  { max: 1, label: "Very low", swatch: "var(--score-1)" },
  { max: 3, label: "Low", swatch: "var(--score-2)" },
  { max: 5, label: "Moderate", swatch: "var(--score-3)" },
  { max: 7, label: "High", swatch: "var(--score-4)" },
  { max: 10, label: "Very high", swatch: "var(--score-5)" },
];
