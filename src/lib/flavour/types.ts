export type PartCategory =
  | "roots-tubers"
  | "bulbs-rhizomes"
  | "stems-stalks"
  | "leaves-herbs"
  | "flowers"
  | "fruits-flesh"
  | "peels-pith"
  | "seeds-nuts";

export type Safety =
  | "safe-raw"
  | "safe-cooked"
  | "small-quantities"
  | "uncommon-flavouring"
  | "not-recommended"
  | "toxic";

export type Confidence = "high" | "medium" | "low" | "experimental";

export type SaAvailability = "common" | "seasonal" | "grow" | "specialty";

export type ProcessKey =
  | "raw"
  | "crushed"
  | "dried"
  | "frozen"
  | "lowTemp"
  | "boiled"
  | "steamed"
  | "roasted"
  | "fried"
  | "soakedWater"
  | "steepedTea"
  | "milkInfusion"
  | "oilInfusion"
  | "alcoholExtraction"
  | "fermented"
  | "sugarSalt";

export type FlavourAxis =
  | "bitter"
  | "sweet"
  | "sour"
  | "salty"
  | "umami"
  | "astringent"
  | "pungent"
  | "green";

export type FlavourScores = Record<FlavourAxis, number>;

/** Relative taste shift vs the raw baseline: -2 strong down … +2 strong up */
export type TasteDelta = -2 | -1 | 1 | 2;

export type TasteChanges = Partial<Record<FlavourAxis, TasteDelta>>;

export type ProcessDirection =
  | "baseline"
  | "increase"
  | "decrease"
  | "shift"
  | "extract"
  | "concentrate"
  | "irrelevant";

export type ProcessEffect = {
  experience: string;
  why: string;
  chemicals?: string;
  direction: ProcessDirection;
  confidence: Confidence;
  relevant: boolean;
  /** Explicit taste shifts; if omitted, inferred from the experience text when possible */
  tasteChanges?: TasteChanges;
};

export type PlantPartEntry = {
  id: string;
  plant: string;
  part: string;
  partCategory: PartCategory;
  safety: Safety;
  safetyNote?: string;
  uncommon?: boolean;
  saAvailability: SaAvailability;
  monkeyNote?: string;
  /** Axes for which this raw part is the comparative monkey (= 5/10) */
  monkeyAxes?: FlavourAxis[];
  rawBaseline: {
    summary: string;
    scores: FlavourScores;
  };
  processes: Partial<Record<Exclude<ProcessKey, "raw">, ProcessEffect>>;
  sources?: string[];
};

export type PersonalNote = {
  entryId: string;
  scores?: Partial<FlavourScores>;
  observation?: string;
  updatedAt: string;
};
