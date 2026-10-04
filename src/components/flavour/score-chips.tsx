import { scoreBand } from "@/lib/flavour/helpers";
import type { FlavourScores, TasteChanges } from "@/lib/flavour/types";
import { FLAVOUR_AXES, MONKEY_BY_AXIS } from "@/lib/flavour/constants";
import { tasteChangeChips } from "@/lib/flavour/helpers";

export function ScoreChips({
  scores,
  monkeyAxes,
}: {
  scores: FlavourScores;
  monkeyAxes?: string[];
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {FLAVOUR_AXES.map((axis) => {
        const value = scores[axis.key];
        if (value < 1) return null;
        const band = scoreBand(value);
        const monkeyHit = monkeyAxes?.includes(axis.key);
        return (
          <span
            key={axis.key}
            className={`score-chip score-${band}${monkeyHit ? " ring-1 ring-[var(--lab-citrus)]" : ""}`}
            title={
              monkeyHit
                ? `${MONKEY_BY_AXIS[axis.key].note} Comparative monkey for ${axis.label}.`
                : axis.label
            }
          >
            {axis.label} {value}/10{monkeyHit ? " ★" : ""}
          </span>
        );
      })}
    </div>
  );
}

export function TasteChangeChips({ changes }: { changes: TasteChanges }) {
  const chips = tasteChangeChips(changes);
  if (chips.length === 0) return null;
  return (
    <div className="mt-1.5 flex flex-wrap gap-1">
      {chips.map((chip) => (
        <span
          key={chip.axis}
          className={`taste-chip ${chip.up ? "taste-up" : "taste-down"}`}
        >
          {chip.up ? "↑" : "↓"} {chip.label}
        </span>
      ))}
    </div>
  );
}

export function ColourLegend() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="text-muted-foreground mr-1">Intensity:</span>
      {[
        ["score-1", "Very low 0–1"],
        ["score-2", "Low 2–3"],
        ["score-3", "Moderate 4–5"],
        ["score-4", "High 6–7"],
        ["score-5", "Very high 8–10"],
      ].map(([cls, label]) => (
        <span key={cls} className={`score-chip ${cls}`}>
          {label}
        </span>
      ))}
    </div>
  );
}

export function ProcessLegend() {
  return (
    <div className="flex flex-wrap gap-2 text-xs">
      {[
        ["cell-base", "Raw baseline"],
        ["cell-up", "Increases / concentrates"],
        ["cell-down", "Decreases / softens"],
        ["cell-extract", "Extracts into medium"],
        ["cell-shift", "Character shifts"],
        ["cell-na", "Not particularly relevant"],
      ].map(([cls, label]) => (
        <span key={cls} className={`${cls} rounded px-2 py-1 border border-border/60`}>
          {label}
        </span>
      ))}
      <span className="taste-chip taste-up">↑ sweeter / saltier / …</span>
      <span className="taste-chip taste-down">↓ less bitter / less pungent / …</span>
    </div>
  );
}

export function MonkeyLegend() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {FLAVOUR_AXES.map((axis) => {
        const m = MONKEY_BY_AXIS[axis.key];
        return (
          <div
            key={axis.key}
            className="rounded-md border border-border/70 bg-background/70 px-2.5 py-2 text-xs leading-snug"
          >
            <span className="font-semibold text-foreground">{m.label} monkey</span>
            <span className="text-muted-foreground">
              {" "}
              — {m.plant} {m.part} = {m.score}/10
            </span>
          </div>
        );
      })}
    </div>
  );
}
