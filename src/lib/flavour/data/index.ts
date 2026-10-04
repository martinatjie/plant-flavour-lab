import type { PartCategory, PlantPartEntry } from "../types";
import { BULBS } from "./bulbs";
import { FLOWERS } from "./flowers";
import { FRUITS } from "./fruits";
import { LEAVES } from "./leaves";
import { PEELS } from "./peels";
import { ROOTS } from "./roots";
import { SEEDS } from "./seeds";
import { STEMS } from "./stems";

export const ALL_ENTRIES: PlantPartEntry[] = [
  ...ROOTS,
  ...BULBS,
  ...STEMS,
  ...LEAVES,
  ...FLOWERS,
  ...FRUITS,
  ...PEELS,
  ...SEEDS,
].sort((a, b) => {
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
