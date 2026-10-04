import { scoreBand } from "@/lib/flavour/helpers";
import type { FlavourScores } from "@/lib/flavour/types";
import { FLAVOUR_AXES } from "@/lib/flavour/constants";

export function ScoreChips({ scores }: { scores: FlavourScores }) {
  return (
    <div className="flex flex-wrap gap-1">
      {FLAVOUR_AXES.map((axis) => {
        const value = scores[axis.key];
        if (value < 1) return null;
        const band = scoreBand(value);
        return (
          <span
            key={axis.key}
            className={`score-chip score-${band}`}
            title={"monkey" in axis && axis.monkey ? "Monkey axis reference scale" : axis.label}
          >
            {axis.label} {value}/10
          </span>
        );
      })}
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
    </div>
  );
}
