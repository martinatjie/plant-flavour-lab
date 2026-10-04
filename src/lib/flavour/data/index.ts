import { MONKEYS } from "../constants";
import { enrichProcessEffect, scores, summarise } from "../helpers";
import type {
  FlavourAxis,
  PartCategory,
  PlantPartEntry,
  ProcessKey,
} from "../types";
import { BULBS } from "./bulbs";
import { FLOWERS } from "./flowers";
import { FRUITS } from "./fruits";
import { LEAVES } from "./leaves";
import { PEELS } from "./peels";
import { ROOTS } from "./roots";
import { SEEDS } from "./seeds";
import { STEMS } from "./stems";

const MONKEY_AXES_BY_ENTRY = MONKEYS.reduce(
  (acc, m) => {
    (acc[m.entryId] ??= []).push(m.axis);
    return acc;
  },
  {} as Record<string, FlavourAxis[]>,
);

const MONKEY_SCORE_OVERRIDES: Record<string, Partial<Record<FlavourAxis, number>>> = {
  "celery-leaf": { bitter: 5 },
  "carrot-root": { sweet: 5 },
  "orange-flesh": { sour: 5 },
  "celery-stalk": { salty: 5 },
  "tomato-flesh": { umami: 5 },
  "orange-pith": { astringent: 5 },
  "rocket-leaf": { pungent: 5 },
  "cucumber-flesh": { green: 5 },
};

function applyMonkeys(entry: PlantPartEntry): PlantPartEntry {
  const axes = MONKEY_AXES_BY_ENTRY[entry.id];
  const overrides = MONKEY_SCORE_OVERRIDES[entry.id];
  let next = entry;

  if (overrides) {
    const merged = scores({ ...entry.rawBaseline.scores, ...overrides, bitter: overrides.bitter ?? entry.rawBaseline.scores.bitter });
    next = {
      ...next,
      rawBaseline: { summary: summarise(merged), scores: merged },
    };
  }

  if (axes?.length) {
    const labels = axes
      .map((axis) => {
        const m = MONKEYS.find((x) => x.axis === axis)!;
        return `${m.label.toUpperCase()} MONKEY — 5/10`;
      })
      .join(" · ");
    next = {
      ...next,
      monkeyAxes: axes,
      monkeyNote: labels,
    };
  }

  const processes = Object.fromEntries(
    Object.entries(next.processes).map(([key, value]) => [
      key,
      value
        ? enrichProcessEffect(value, key as Exclude<ProcessKey, "raw">)
        : value,
    ]),
  ) as PlantPartEntry["processes"];

  return { ...next, processes };
}

export const ALL_ENTRIES: PlantPartEntry[] = [
  ...ROOTS,
  ...BULBS,
  ...STEMS,
  ...LEAVES,
  ...FLOWERS,
  ...FRUITS,
  ...PEELS,
  ...SEEDS,
]
  .map(applyMonkeys)
  .sort((a, b) => {
    const plant = a.plant.localeCompare(b.plant);
    if (plant !== 0) return plant;
    return a.part.localeCompare(b.part);
  });

export function entriesByCategory(category: PartCategory): PlantPartEntry[] {
  return ALL_ENTRIES.filter((e) => e.partCategory === category).sort((a, b) => {
    const plant = a.plant.localeCompare(b.plant);
    if (plant !== 0) return plant;
    return a.part.localeCompare(b.part);
  });
}

export function searchEntries(query: string): PlantPartEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return ALL_ENTRIES;
  return ALL_ENTRIES.filter(
    (e) =>
      e.plant.toLowerCase().includes(q) ||
      e.part.toLowerCase().includes(q) ||
      e.rawBaseline.summary.toLowerCase().includes(q) ||
      e.safetyNote?.toLowerCase().includes(q) ||
      e.monkeyNote?.toLowerCase().includes(q),
  );
}

export {
  ROOTS,
  BULBS,
  STEMS,
  LEAVES,
  FLOWERS,
  FRUITS,
  PEELS,
  SEEDS,
};
