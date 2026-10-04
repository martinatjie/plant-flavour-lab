import type { FlavourAxis, PartCategory, ProcessKey, Safety } from "./types";

export const BRAND = "Plant Flavour Lab";

export type MonkeyDef = {
  axis: FlavourAxis;
  label: string;
  plant: string;
  part: string;
  score: 5;
  entryId: string;
  note: string;
};

/** Comparative sensory monkeys — each axis anchored at 5/10, not lab measurements. */
export const MONKEYS: MonkeyDef[] = [
  {
    axis: "bitter",
    label: "Bitter",
    plant: "Celery",
    part: "leaf (raw)",
    score: 5,
    entryId: "celery-leaf",
    note: "Raw celery leaf = 5/10 bitterness.",
  },
  {
    axis: "sweet",
    label: "Sweet",
    plant: "Carrot",
    part: "root (raw)",
    score: 5,
    entryId: "carrot-root",
    note: "Raw carrot root = 5/10 sweetness.",
  },
  {
    axis: "sour",
    label: "Sour",
    plant: "Orange",
    part: "flesh (raw)",
    score: 5,
    entryId: "orange-flesh",
    note: "Raw orange flesh = 5/10 sourness.",
  },
  {
    axis: "salty",
    label: "Salty / mineral",
    plant: "Celery",
    part: "stalk (raw)",
    score: 5,
    entryId: "celery-stalk",
    note: "Raw celery stalk = 5/10 salty–mineral.",
  },
  {
    axis: "umami",
    label: "Umami",
    plant: "Tomato",
    part: "flesh (raw)",
    score: 5,
    entryId: "tomato-flesh",
    note: "Raw ripe tomato flesh = 5/10 umami.",
  },
  {
    axis: "astringent",
    label: "Astringent",
    plant: "Orange",
    part: "white pith (raw)",
    score: 5,
    entryId: "orange-pith",
    note: "Raw orange pith = 5/10 astringency.",
  },
  {
    axis: "pungent",
    label: "Pungent / heat",
    plant: "Rocket / arugula",
    part: "leaf (raw)",
    score: 5,
    entryId: "rocket-leaf",
    note: "Raw rocket leaf = 5/10 pungency.",
  },
  {
    axis: "green",
    label: "Green / herbal",
    plant: "Cucumber",
    part: "flesh (raw)",
    score: 5,
    entryId: "cucumber-flesh",
    note: "Raw cucumber flesh = 5/10 green–herbal.",
  },
];

export const MONKEY_BY_AXIS: Record<FlavourAxis, MonkeyDef> = MONKEYS.reduce(
  (acc, m) => {
    acc[m.axis] = m;
    return acc;
  },
  {} as Record<FlavourAxis, MonkeyDef>,
);

/** @deprecated use MONKEYS — kept for any leftover imports */
export const MONKEY = MONKEY_BY_AXIS.bitter;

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
    blurb: "Bitterness, chlorophyll notes, and essential oils — home of several taste monkeys.",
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
  { key: "bitter" as const, label: "Bitter", up: "more bitter", down: "less bitter" },
  { key: "sweet" as const, label: "Sweet", up: "sweeter", down: "less sweet" },
  { key: "sour" as const, label: "Sour", up: "sourer", down: "less sour" },
  { key: "salty" as const, label: "Salty / mineral", up: "saltier", down: "less salty" },
  { key: "umami" as const, label: "Umami", up: "more umami", down: "less umami" },
  { key: "astringent" as const, label: "Astringent", up: "more astringent", down: "less astringent" },
  { key: "pungent" as const, label: "Pungent / heat", up: "more pungent", down: "less pungent" },
  { key: "green" as const, label: "Green / herbal", up: "greener", down: "less green" },
];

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
