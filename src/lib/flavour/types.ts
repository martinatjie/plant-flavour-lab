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

export type FlavourScores = {
  bitter: number;
  sweet: number;
  sour: number;
  salty: number;
  umami: number;
  astringent: number;
  pungent: number;
  green: number;
};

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
