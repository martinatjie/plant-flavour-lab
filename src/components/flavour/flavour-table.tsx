"use client";

import { PROCESS_COLUMNS, SAFETY_LABELS } from "@/lib/flavour/constants";
import { directionClass, resolveTasteChanges } from "@/lib/flavour/helpers";
import type { PersonalNote, PlantPartEntry, ProcessKey } from "@/lib/flavour/types";
import { ScoreChips, TasteChangeChips } from "./score-chips";
import { Badge } from "@/components/ui/badge";

function SafetyBadge({ entry }: { entry: PlantPartEntry }) {
  const meta = SAFETY_LABELS[entry.safety];
  const variant =
    meta.tone === "danger"
      ? "destructive"
      : meta.tone === "warn"
        ? "secondary"
        : "outline";
  return (
    <div className="space-y-1">
      <Badge variant={variant} className="whitespace-normal text-left">
        {meta.label}
      </Badge>
      {entry.uncommon ? (
        <div className="text-[0.68rem] text-muted-foreground">Uncommon flavouring use</div>
      ) : null}
      {entry.safetyNote ? (
        <p className="text-[0.7rem] leading-snug text-muted-foreground">{entry.safetyNote}</p>
      ) : null}
    </div>
  );
}

function ProcessCell({
  entry,
  processKey,
}: {
  entry: PlantPartEntry;
  processKey: ProcessKey;
}) {
  if (processKey === "raw") {
    return (
      <div className={`min-w-[14rem] max-w-[18rem] cell-base -m-[0.65rem] p-[0.65rem]`}>
        <p className="font-medium leading-snug mb-1.5">{entry.rawBaseline.summary}</p>
        <ScoreChips
          scores={entry.rawBaseline.scores}
          monkeyAxes={entry.monkeyAxes}
        />
        {entry.monkeyNote ? (
          <p className="mt-2 text-[0.7rem] font-semibold text-[var(--lab-citrus)]">
            {entry.monkeyNote}
          </p>
        ) : null}
      </div>
    );
  }

  const effect = entry.processes[processKey];
  if (!effect) {
    return <span className="text-muted-foreground">—</span>;
  }

  const cls = directionClass(effect.direction);
  const tasteChanges = resolveTasteChanges(effect, processKey);
  return (
    <div className={`${cls} -m-[0.65rem] p-[0.65rem] min-w-[13rem] max-w-[17rem]`}>
      {!effect.relevant ? (
        <p className="text-muted-foreground leading-snug">{effect.why}</p>
      ) : (
        <>
          <p className="font-medium leading-snug">{effect.experience}</p>
          <TasteChangeChips changes={tasteChanges} />
          <p className="mt-1 text-[0.72rem] leading-snug text-foreground/80">
            <span className="font-semibold">Why: </span>
            {effect.why}
          </p>
          {effect.chemicals ? (
            <p className="mt-1 text-[0.7rem] leading-snug text-muted-foreground">
              <span className="font-semibold text-foreground/70">Chemical: </span>
              {effect.chemicals}
            </p>
          ) : null}
          <p className="mt-1.5 text-[0.65rem] uppercase tracking-wide text-muted-foreground">
            Confidence: {effect.confidence}
          </p>
        </>
      )}
    </div>
  );
}

export function FlavourTable({
  entries,
  notes,
  onOpenNote,
}: {
  entries: PlantPartEntry[];
  notes: Record<string, PersonalNote>;
  onOpenNote: (entry: PlantPartEntry) => void;
}) {
  if (entries.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card/70 px-4 py-10 text-center text-muted-foreground">
        No plants match this filter. Try another search term or section.
      </div>
    );
  }

  return (
    <div className="flavour-table-wrap rounded-lg shadow-sm">
      <table className="flavour-table">
        <thead>
          <tr>
            <th className="sticky-col sticky-col-1">Plant</th>
            <th className="sticky-col sticky-col-2">Part</th>
            <th className="sticky-col sticky-col-3">Safety</th>
            {PROCESS_COLUMNS.map((col) => (
              <th key={col.key} title={col.label}>
                {col.short}
              </th>
            ))}
            <th className="sticky-col-note">Your notes</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => {
            const note = notes[entry.id];
            return (
              <tr key={entry.id}>
                <td className="sticky-col sticky-col-1">
                  <div className="font-heading text-base font-semibold leading-tight">
                    {entry.plant}
                  </div>
                  <div className="mt-1 text-[0.68rem] uppercase tracking-wide text-muted-foreground">
                    SA: {entry.saAvailability}
                  </div>
                  <button
                    type="button"
                    data-testid={`add-note-${entry.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      onOpenNote(entry);
                    }}
                    className="mt-2 rounded border border-[var(--lab-moss)]/40 bg-[var(--secondary)] px-2 py-1 text-[0.68rem] font-semibold text-[var(--lab-moss)] transition hover:bg-[var(--lab-moss)] hover:text-white"
                  >
                    {note?.observation ? "Edit note" : "Add note"}
                  </button>
                </td>
                <td className="sticky-col sticky-col-2">
                  <div className="font-medium leading-snug">{entry.part}</div>
                </td>
                <td className="sticky-col sticky-col-3">
                  <SafetyBadge entry={entry} />
                </td>
                {PROCESS_COLUMNS.map((col) => (
                  <td key={col.key}>
                    <ProcessCell entry={entry} processKey={col.key} />
                  </td>
                ))}
                <td className="sticky-col-note">
                  <button
                    type="button"
                    onClick={() => onOpenNote(entry)}
                    className="w-full rounded-md border border-border bg-background/80 px-2 py-2 text-left text-xs transition hover:border-[var(--lab-moss)] hover:bg-[var(--secondary)]"
                  >
                    {note?.observation ? (
                      <span className="line-clamp-4 leading-snug">{note.observation}</span>
                    ) : (
                      <span className="text-muted-foreground">Add tasting note…</span>
                    )}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
