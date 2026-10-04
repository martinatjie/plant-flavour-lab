import type {
  Confidence,
  FlavourAxis,
  FlavourScores,
  PartCategory,
  PlantPartEntry,
  ProcessEffect,
  ProcessKey,
  SaAvailability,
  Safety,
} from "../types";
import { effect, na, scores, summarise } from "../helpers";

type ProcMap = Partial<Record<Exclude<ProcessKey, "raw">, ProcessEffect>>;

export function makeEntry(opts: {
  id: string;
  plant: string;
  part: string;
  partCategory: PartCategory;
  safety: Safety;
  safetyNote?: string;
  uncommon?: boolean;
  saAvailability: SaAvailability;
  monkeyNote?: string;
  monkeyAxes?: FlavourAxis[];
  raw: Partial<FlavourScores> & Pick<FlavourScores, "bitter">;
  processes: ProcMap;
  sources?: string[];
}): PlantPartEntry {
  const rawScores = scores(opts.raw);
  return {
    id: opts.id,
    plant: opts.plant,
    part: opts.part,
    partCategory: opts.partCategory,
    safety: opts.safety,
    safetyNote: opts.safetyNote,
    uncommon: opts.uncommon,
    saAvailability: opts.saAvailability,
    monkeyNote: opts.monkeyNote,
    monkeyAxes: opts.monkeyAxes,
    rawBaseline: { summary: summarise(rawScores), scores: rawScores },
    processes: opts.processes,
    sources: opts.sources,
  };
}

/** Fill missing process keys with experimental placeholders so creative columns stay usable. */
export function fillCreative(base: ProcMap, plantHint: string): ProcMap {
  const keys: Exclude<ProcessKey, "raw">[] = [
    "crushed",
    "dried",
    "frozen",
    "lowTemp",
    "boiled",
    "steamed",
    "roasted",
    "fried",
    "soakedWater",
    "steepedTea",
    "milkInfusion",
    "oilInfusion",
    "alcoholExtraction",
    "fermented",
    "sugarSalt",
  ];
  const out: ProcMap = { ...base };
  for (const key of keys) {
    if (!out[key]) {
      out[key] = effect(
        `Experimental for ${plantHint}: expect a ${key}-driven shift from the raw baseline.`,
        "Plant-specific evidence is thin here — treat as a home trial and log your tasting notes.",
        { direction: "shift", confidence: "experimental" },
      );
    }
  }
  return out;
}

export const e = effect;
export const n = na;
export const conf = (c: Confidence) => c;
